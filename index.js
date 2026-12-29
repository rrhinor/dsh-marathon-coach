/**
 * dsh-marathon-coach — host half of the Marathon coach workspace.
 *
 * Provides:
 *  - a persistent storage domain `marathon_coach` (workouts / health /
 *    plan_sessions / races tables plus the plan meta global slot);
 *  - model-facing coach tools (marathon_coach_workouts / _health / _plan /
 *    _races / _dashboard);
 *  - a read-only JSON API for the Web dashboard (GET under
 *    /api/marathon-coach) plus one POST apply endpoint shared by UI actions;
 *  - a system-prompt section documenting the coaching workflow.
 */
import { randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

export const inject = ["storageDomain", "tools", "webServer", "systemPrompt"];

/* ─────────────────────────── record validators ─────────────────────────── */

const fail = (message) => {
  throw new Error(message);
};
const isObj = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
const num = (v) => (v === null || v === undefined ? null : typeof v === "number" && Number.isFinite(v) ? v : fail(`expected a number, got ${JSON.stringify(v)}`));
const int = (v) => (v === null || v === undefined ? null : typeof v === "number" && Number.isInteger(v) ? v : fail(`expected an integer, got ${JSON.stringify(v)}`));
const str = (v) => (v === null || v === undefined ? null : typeof v === "string" ? v : fail(`expected a string, got ${JSON.stringify(v)}`));
const strReq = (v) => (typeof v === "string" && v.length > 0 ? v : fail(`expected a non-empty string, got ${JSON.stringify(v)}`));
const dateStr = (v) => (typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : fail(`expected a YYYY-MM-DD date, got ${JSON.stringify(v)}`));
const idStr = (v) => (v === null || v === undefined || typeof v === "string" || typeof v === "number" ? (v === null || v === undefined ? null : String(v)) : fail(`expected a string id, got ${JSON.stringify(v)}`));

function validator(fields) {
  return {
    parse(raw) {
      if (!isObj(raw)) fail("record must be an object");
      const out = {};
      for (const [name, coerce] of Object.entries(fields)) out[name] = coerce(raw[name]);
      return out;
    },
  };
}

const workoutSchema = validator({
  id: strReq,
  date: dateStr,
  type: strReq,
  title: str,
  distanceKm: num,
  durationSec: num,
  avgPaceSecPerKm: num,
  avgHr: num,
  maxHr: num,
  rpe: int,
  weather: str,
  notes: str,
  source: strReq,
  garminActivityId: idStr,
  raceId: str,
  createdAt: str,
  updatedAt: str,
});

const healthSchema = validator({
  date: dateStr,
  sleepHours: num,
  sleepScore: num,
  hrv: num,
  restingHr: num,
  stress: num,
  bodyBattery: num,
  spo2: num,
  steps: int,
  weightKg: num,
  hydrationMl: int,
  notes: str,
  updatedAt: str,
});

const planSessionSchema = validator({
  id: strReq,
  date: dateStr,
  week: int,
  period: str,
  type: strReq,
  title: str,
  targetPaceSecPerKm: num,
  targetPaceMaxSecPerKm: num,
  targetHrZoneMin: int,
  targetHrZoneMax: int,
  targetDistanceKm: num,
  targetDurationSec: num,
  description: str,
  status: strReq,
  workoutId: str,
  notes: str,
});

const splitSchema = validator({
  km: num,
  splitSec: num,
  paceSecPerKm: num,
});

const raceSchema = validator({
  id: strReq,
  name: strReq,
  date: dateStr,
  distance: strReq,
  distanceKm: num,
  targetTimeSec: num,
  actualTimeSec: num,
  splits: (v) => (Array.isArray(v) ? v.map((s) => splitSchema.parse(s)) : []),
  notes: str,
  workoutIds: (v) => (Array.isArray(v) ? v.map((x) => (typeof x === "string" ? x : fail("workoutIds must be strings"))) : []),
  createdAt: str,
  updatedAt: str,
});

const periodSchema = validator({
  name: strReq,
  startDate: str,
  endDate: str,
  focus: str,
});

const planMetaSchema = validator({
  name: strReq,
  goalRaceId: str,
  startDate: str,
  endDate: str,
  createdAt: str,
  updatedAt: str,
  periods: (v) => (Array.isArray(v) ? v.map((p) => periodSchema.parse(p)) : []),
});

const coachDomainSpec = {
  name: "marathon_coach",
  version: 1,
  layout: "single",
  invalidRecords: "backup-and-skip",
  global: {
    schema: planMetaSchema,
    initial: {
      name: "我的训练计划",
      goalRaceId: null,
      startDate: "",
      endDate: "",
      createdAt: "",
      updatedAt: "",
      periods: [],
    },
  },
  tables: {
    workouts: { valueSchema: workoutSchema },
    health: { valueSchema: healthSchema },
    plan_sessions: { valueSchema: planSessionSchema },
    races: { valueSchema: raceSchema },
  },
};

/* ───────────────────── storage naming self-check ──────────────────────── */
// DSH storage rule: unit names and table names must match /^[a-z][a-z0-9_]*$/
// (safe as a file name and as an unescaped SQL identifier segment).
// Checked at load time so a bad name fails fast with a clear message
// instead of crashing the host with an opaque StorageError.
const STORAGE_NAME_RE = /^[a-z][a-z0-9_]*$/;

function assertStorageNames(spec) {
  const bad = [];
  if (!STORAGE_NAME_RE.test(spec.name)) bad.push(`unit name '${spec.name}'`);
  for (const table of Object.keys(spec.tables)) {
    if (!STORAGE_NAME_RE.test(table)) bad.push(`table name '${table}' in unit '${spec.name}'`);
  }
  if (bad.length) {
    throw new Error(`marathon-coach: storage names must match /^[a-z][a-z0-9_]*$/: ${bad.join(", ")}`);
  }
}
/* ─────────────────────────────── helpers ───────────────────────────────── */

const pad = (n) => String(n).padStart(2, "0");
const dateOf = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const todayStr = () => dateOf(new Date());
const parseDate = (s) => {
  const [y, m, d] = String(s).split("-").map(Number);
  return new Date(y, m - 1, d);
};
const addDays = (s, n) => {
  const d = parseDate(s);
  d.setDate(d.getDate() + n);
  return dateOf(d);
};
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

/** Optional last-sync time written by a Garmin sync script beside the package (../garmin-data/last_sync.json). */
function readLastSync() {
  try {
    const file = fileURLToPath(new URL("../garmin-data/last_sync.json", import.meta.url));
    const parsed = JSON.parse(readFileSync(file, "utf8"));
    if (typeof parsed?.syncedAt === "string" && parsed.syncedAt) return parsed.syncedAt;
  } catch {
    /* optional metadata file: fall back to the latest stored record timestamp */
  }
  return null;
}

/** Latest data update time (ISO string) across stored workouts and health records. */
function latestUpdatedAt(workouts, healthRows) {
  let latest = null;
  for (const r of [...workouts, ...healthRows]) {
    if (typeof r?.updatedAt === "string" && r.updatedAt && (!latest || r.updatedAt > latest)) latest = r.updatedAt;
  }
  return latest;
}

function formatLocalDateTime(value) {
  if (typeof value !== "string" || !value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  const pad2 = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())} ${pad2(date.getHours())}:${pad2(date.getMinutes())}:${pad2(date.getSeconds())}`;
}

/** Lenient numeric coercion for service input (agent/UI payloads). */
const asNum = (v) => {
  if (v === null || v === undefined || v === "") return null;
  const n = typeof v === "number" ? v : Number(v);
  return Number.isFinite(n) ? n : null;
};
const asInt = (v) => {
  const n = asNum(v);
  return n === null ? null : Math.round(n);
};

/* ─────────────────────────────── store ─────────────────────────────────── */

class CoachStore {
  constructor(domain) {
    this.domain = domain;
  }
  table(name) {
    return this.domain.table(name);
  }

  /* workouts */
  listWorkouts() {
    return [...this.table("workouts").entries()]
      .map(([, v]) => v)
      .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : b.updatedAt.localeCompare(a.updatedAt)));
  }
  async upsertWorkout(input) {
    const src = input ?? {};
    let base;
    if (src.garminActivityId !== null && src.garminActivityId !== undefined) {
      const key = String(src.garminActivityId);
      base = this.listWorkouts().find((w) => w.garminActivityId !== null && String(w.garminActivityId) === key);
    }
    if (!base && typeof src.id === "string" && src.id) base = this.table("workouts").get(src.id);
    base = base ?? {};
    const now = new Date().toISOString();
    const date = src.date ?? base.date ?? todayStr();
    const record = {
      id: (typeof src.id === "string" && src.id ? src.id : base.id) ?? `w-${randomUUID().slice(0, 13)}`,
      date: String(date).slice(0, 10),
      type: src.type ?? base.type ?? "run",
      title: src.title ?? base.title ?? null,
      distanceKm: asNum(src.distanceKm ?? base.distanceKm),
      durationSec: asNum(src.durationSec ?? base.durationSec),
      avgPaceSecPerKm: asNum(src.avgPaceSecPerKm ?? base.avgPaceSecPerKm),
      avgHr: asNum(src.avgHr ?? base.avgHr),
      maxHr: asNum(src.maxHr ?? base.maxHr),
      rpe: asInt(src.rpe ?? base.rpe),
      weather: src.weather ?? base.weather ?? null,
      notes: src.notes ?? base.notes ?? null,
      source: src.source ?? base.source ?? "manual",
      garminActivityId: src.garminActivityId ?? base.garminActivityId ?? null,
      raceId: src.raceId ?? base.raceId ?? null,
      createdAt: base.createdAt ?? now,
      updatedAt: now,
    };
    workoutSchema.parse(record);
    await this.table("workouts").put(record.id, record);
    return record;
  }
  async deleteWorkout(id) {
    if (!id) throw new Error("id is required");
    const ok = await this.table("workouts").delete(String(id));
    if (!ok) throw new Error(`workout '${id}' not found`);
    return { deleted: id };
  }
  queryWorkouts({ from, to, type, limit } = {}) {
    let items = this.listWorkouts();
    if (from) items = items.filter((w) => w.date >= from);
    if (to) items = items.filter((w) => w.date <= to);
    if (type) items = items.filter((w) => w.type === type);
    if (limit) items = items.slice(0, limit);
    return { count: items.length, items };
  }

  /* health */
  listHealth() {
    return [...this.table("health").entries()].map(([, v]) => v).sort((a, b) => (a.date < b.date ? -1 : 1));
  }
  async upsertHealth(input) {
    const src = input ?? {};
    const date = String(src.date ?? todayStr()).slice(0, 10);
    const base = this.table("health").get(date) ?? {};
    const record = {
      date,
      sleepHours: asNum(src.sleepHours ?? base.sleepHours),
      sleepScore: asNum(src.sleepScore ?? base.sleepScore),
      hrv: asNum(src.hrv ?? base.hrv),
      restingHr: asNum(src.restingHr ?? base.restingHr),
      stress: asNum(src.stress ?? base.stress),
      bodyBattery: asNum(src.bodyBattery ?? base.bodyBattery),
      spo2: asNum(src.spo2 ?? base.spo2),
      steps: asInt(src.steps ?? base.steps),
      weightKg: asNum(src.weightKg ?? base.weightKg),
      hydrationMl: asInt(src.hydrationMl ?? base.hydrationMl),
      notes: src.notes ?? base.notes ?? null,
      updatedAt: new Date().toISOString(),
    };
    healthSchema.parse(record);
    await this.table("health").put(date, record);
    return record;
  }
  queryHealth({ from, to, days } = {}) {
    let items = this.listHealth();
    if (from) items = items.filter((r) => r.date >= from);
    if (to) items = items.filter((r) => r.date <= to);
    if (days) {
      const cutoff = addDays(todayStr(), -days + 1);
      items = items.filter((r) => r.date >= cutoff);
    }
    return { count: items.length, items };
  }

  /* plan */
  async setPlanMeta(input) {
    const src = input ?? {};
    const cur = this.domain.global.get();
    const now = new Date().toISOString();
    const meta = {
      name: src.name ?? cur.name ?? "我的训练计划",
      goalRaceId: src.goalRaceId ?? cur.goalRaceId ?? null,
      startDate: src.startDate ?? cur.startDate ?? "",
      endDate: src.endDate ?? cur.endDate ?? "",
      createdAt: cur.createdAt || now,
      updatedAt: now,
      periods: Array.isArray(src.periods)
        ? src.periods.map((p) => {
            const q = isObj(p) ? p : {};
            return { name: q.name ?? "训练期", startDate: q.startDate ?? "", endDate: q.endDate ?? "", focus: q.focus ?? null };
          })
        : cur.periods ?? [],
    };
    await this.domain.global.set(meta);
    return meta;
  }
  listSessions() {
    return [...this.table("plan_sessions").entries()].map(([, v]) => v).sort((a, b) => (a.date < b.date ? -1 : 1));
  }
  async upsertSessions(list) {
    const records = [];
    for (const item of Array.isArray(list) ? list : [list]) {
      const src = isObj(item) ? item : {};
      const date = String(src.date ?? todayStr()).slice(0, 10);
      const record = {
        id: typeof src.id === "string" && src.id ? src.id : `ps-${date}`,
        date,
        week: asInt(src.week ?? 1) ?? 1,
        period: src.period ?? null,
        type: src.type ?? "run",
        title: src.title ?? null,
        targetPaceSecPerKm: asNum(src.targetPaceSecPerKm),
        targetPaceMaxSecPerKm: asNum(src.targetPaceMaxSecPerKm),
        targetHrZoneMin: asInt(src.targetHrZoneMin),
        targetHrZoneMax: asInt(src.targetHrZoneMax),
        targetDistanceKm: asNum(src.targetDistanceKm),
        targetDurationSec: asNum(src.targetDurationSec),
        description: src.description ?? null,
        status: src.workoutId ? "completed" : src.status ?? "planned",
        workoutId: src.workoutId ?? null,
        notes: src.notes ?? null,
      };
      planSessionSchema.parse(record);
      await this.table("plan_sessions").put(record.id, record);
      records.push(record);
    }
    return records;
  }
  async deleteSession(id) {
    if (!id) throw new Error("id is required");
    const ok = await this.table("plan_sessions").delete(String(id));
    if (!ok) throw new Error(`plan session '${id}' not found`);
    return { deleted: id };
  }
  getPlan() {
    return { meta: this.domain.global.get(), sessions: this.listSessions() };
  }

  /* races */
  listRaces() {
    return [...this.table("races").entries()].map(([, v]) => v).sort((a, b) => (a.date < b.date ? -1 : 1));
  }
  async upsertRace(input) {
    const src = input ?? {};
    let base;
    if (typeof src.id === "string" && src.id) base = this.table("races").get(src.id);
    base = base ?? {};
    const now = new Date().toISOString();
    const record = {
      id: (typeof src.id === "string" && src.id ? src.id : base.id) ?? `race-${randomUUID().slice(0, 13)}`,
      name: src.name ?? base.name ?? "比赛",
      date: String(src.date ?? base.date ?? todayStr()).slice(0, 10),
      distance: src.distance ?? base.distance ?? "half",
      distanceKm: asNum(src.distanceKm ?? base.distanceKm),
      targetTimeSec: asNum(src.targetTimeSec ?? base.targetTimeSec),
      actualTimeSec: asNum(src.actualTimeSec ?? base.actualTimeSec),
      splits: Array.isArray(src.splits)
        ? src.splits.map((s) => {
            const q = isObj(s) ? s : {};
            return { km: asNum(q.km), splitSec: asNum(q.splitSec), paceSecPerKm: asNum(q.paceSecPerKm) };
          })
        : base.splits ?? [],
      notes: src.notes ?? base.notes ?? null,
      workoutIds: Array.isArray(src.workoutIds) ? src.workoutIds.filter((x) => typeof x === "string") : base.workoutIds ?? [],
      createdAt: base.createdAt ?? now,
      updatedAt: now,
    };
    raceSchema.parse(record);
    await this.table("races").put(record.id, record);
    return record;
  }
  async deleteRace(id) {
    if (!id) throw new Error("id is required");
    const ok = await this.table("races").delete(String(id));
    if (!ok) throw new Error(`race '${id}' not found`);
    return { deleted: id };
  }

  /* dashboard */
  overview(days = 30) {
    const today = todayStr();
    const from = addDays(today, -days + 1);
    const workouts = this.listWorkouts();
    const healthRows = this.listHealth();
    const plan = this.getPlan();
    const races = this.listRaces();
    const recent = workouts.filter((w) => w.date >= from && w.date <= today);
    const totals = recent.reduce(
      (acc, w) => ({
        km: acc.km + (w.distanceKm ?? 0),
        minutes: acc.minutes + Math.round((w.durationSec ?? 0) / 60),
        count: acc.count + 1,
      }),
      { km: 0, minutes: 0, count: 0 },
    );
    /* weekly buckets starting on Monday */
    const weekly = new Map();
    for (const w of workouts) {
      const d = parseDate(w.date);
      const monday = addDays(w.date, -((d.getDay() + 6) % 7));
      const bucket = weekly.get(monday) ?? { weekStart: monday, km: 0, minutes: 0, count: 0 };
      bucket.km += w.distanceKm ?? 0;
      bucket.minutes += Math.round((w.durationSec ?? 0) / 60);
      bucket.count += 1;
      weekly.set(monday, bucket);
    }
    const trends = healthRows
      .filter((r) => r.date >= from && r.date <= today)
      .map((r) => ({ date: r.date, hrv: r.hrv, restingHr: r.restingHr, sleepScore: r.sleepScore, stress: r.stress, bodyBattery: r.bodyBattery, spo2: r.spo2 }));
    const readiness = computeReadiness(healthRows);
    const readinessHistory = [];
    for (let i = 0; i < healthRows.length; i++) {
      const row = healthRows[i];
      if (row.date < from || row.date > today) continue;
      const day = computeReadinessAt(healthRows, i);
      if (day && day.score !== null) readinessHistory.push({ date: row.date, score: day.score, label: day.label });
    }
    const sessionsPast = plan.sessions.filter((s) => s.date <= today);
    const completed = sessionsPast.filter((s) => s.status === "completed" || s.workoutId).length;
    const missed = sessionsPast.filter((s) => s.status !== "completed" && !s.workoutId && s.status !== "skipped" && s.date < today).length;
    const skipped = sessionsPast.filter((s) => s.status === "skipped").length;
    const planCompliance = {
      total: sessionsPast.length,
      completed,
      missed,
      skipped,
      percent: sessionsPast.length ? Math.round((completed / sessionsPast.length) * 100) : null,
    };
    const upcomingRace = races.find((r) => r.date >= today) ?? null;
    return {
      generatedAt: new Date().toISOString(),
      lastSync: readLastSync() ?? formatLocalDateTime(latestUpdatedAt(workouts, healthRows)),
      today,
      days,
      totals,
      weekly: [...weekly.values()].sort((a, b) => (a.weekStart < b.weekStart ? -1 : 1)),
      trends,
      readiness,
      readinessHistory,
      planCompliance,
      upcomingRace,
      latestHealth: healthRows[healthRows.length - 1] ?? null,
      recentWorkouts: workouts.slice(0, 10),
      counts: { workouts: workouts.length, health: healthRows.length, planSessions: plan.sessions.length, races: races.length },
    };
  }
}

function computeReadiness(rows) {
  return computeReadinessAt(rows, rows.length - 1);
}

/** Readiness score for one health row, baselined against the trailing 7 recorded days. */
function computeReadinessAt(rows, endIndex = rows.length - 1) {
  const latest = rows[endIndex];
  if (!latest) return null;
  const base = rows.slice(Math.max(0, endIndex - 6), endIndex + 1);
  const mean = (key) => {
    const xs = base.map((r) => r[key]).filter((v) => typeof v === "number");
    return xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null;
  };
  const parts = [];
  const add = (label, value, weight) => {
    if (value !== null && value !== undefined && Number.isFinite(value)) {
      parts.push({ label, value: clamp(Math.round(value), 0, 100), weight });
    }
  };
  if (typeof latest.sleepScore === "number") add("睡眠评分", latest.sleepScore, 0.25);
  const hrv = latest.hrv;
  const hrvMean = mean("hrv");
  if (typeof hrv === "number" && hrvMean !== null) add("HRV", clamp(50 + (hrv - hrvMean) * 6, 0, 100), 0.2);
  const rhr = latest.restingHr;
  const rhrMean = mean("restingHr");
  if (typeof rhr === "number" && rhrMean !== null) add("静息心率", clamp(50 + (rhrMean - rhr) * 15, 0, 100), 0.2);
  if (typeof latest.bodyBattery === "number") add("身体电量", latest.bodyBattery, 0.2);
  if (typeof latest.stress === "number") add("低压力", clamp(100 - latest.stress, 0, 100), 0.15);
  const totalWeight = parts.reduce((s, p) => s + p.weight, 0);
  const score = totalWeight ? Math.round(parts.reduce((s, p) => s + p.value * p.weight, 0) / totalWeight) : null;
  const label =
    score === null ? "数据不足" :
    score >= 80 ? "状态极佳,可上强度" :
    score >= 65 ? "状态良好,可正常训练" :
    score >= 50 ? "状态一般,建议轻松跑" :
    score >= 35 ? "恢复不足,降低强度" : "过度疲劳,建议休息";
  const advice =
    score === null ? "连续记录几天的健康数据后,恢复得分会自动出现。"
    : score >= 80 ? "今天适合按计划完成质量课或长距离。"
    : score >= 65 ? "可以按计划训练;质量课强度不必拉满。"
    : score >= 50 ? "把强度课换成轻松跑,或与明天调换。"
    : score >= 35 ? "今天只做恢复性轻松跑或休息,把强度课顺延。"
    : "优先补觉、补水、放松;今天彻底休息,强度课顺延。";
  return { score, label, advice, date: latest.date, drivers: parts };
}

/* ──────────────────────────── model-facing tools ───────────────────────── */

const renderJson = (args, value) => [{ type: "text", text: typeof value === "string" ? value : JSON.stringify(value, null, 2) }];
const out = { schema: { type: "object", additionalProperties: true }, render: renderJson };

const workoutFields = {
  id: { type: "string", description: "训练记录 id;提供已有 id 时更新该记录" },
  date: { type: "string", description: "训练日期 YYYY-MM-DD(本地时区)" },
  type: { type: "string", description: "运动类型:run / strength / ride / swim / other" },
  title: { type: "string", description: "标题,如「轻松跑 8km」「6×1km 间歇」" },
  distanceKm: { type: "number", description: "距离(公里)" },
  durationSec: { type: "number", description: "时长(秒)" },
  avgPaceSecPerKm: { type: "number", description: "平均配速(秒/公里)" },
  avgHr: { type: "number", description: "平均心率(bpm)" },
  maxHr: { type: "number", description: "最大心率(bpm)" },
  rpe: { type: "integer", minimum: 1, maximum: 10, description: "主观体感 RPE(1–10)" },
  weather: { type: "string", description: "天气备注,如「晴 26°C 微风」" },
  notes: { type: "string", description: "备注" },
  source: { type: "string", description: "数据来源:garmin 或 manual" },
  garminActivityId: { type: ["string", "number"], description: "Garmin 活动 ID;重复导入同 ID 会更新原记录" },
  raceId: { type: "string", description: "关联比赛的 id(赛前备赛记录)" },
};

const healthFields = {
  date: { type: "string", description: "日期 YYYY-MM-DD(主键,同一天自动合并更新)" },
  sleepHours: { type: "number", description: "睡眠时长(小时)" },
  sleepScore: { type: "number", description: "睡眠评分(0–100)" },
  hrv: { type: "number", description: "HRV 心率变异性(ms)" },
  restingHr: { type: "number", description: "静息心率(bpm)" },
  stress: { type: "number", description: "压力(0–100)" },
  bodyBattery: { type: "number", description: "身体电量(0–100,取早晨起点值)" },
  spo2: { type: "number", description: "血氧饱和度(%)" },
  steps: { type: "integer", description: "步数" },
  weightKg: { type: "number", description: "体重(公斤)" },
  hydrationMl: { type: "integer", description: "饮水(毫升)" },
  notes: { type: "string", description: "备注" },
};

const sessionFields = {
  id: { type: "string", description: "课表 id;默认 ps-<日期>,同一天覆盖更新" },
  date: { type: "string", description: "日期 YYYY-MM-DD" },
  week: { type: "integer", description: "周次(1 起)" },
  period: { type: "string", description: "所属周期名,如 基础期/强度期/巅峰期/减量期" },
  type: { type: "string", description: "训练类型:run / strength / rest / cross" },
  title: { type: "string", description: "课表标题,如「节奏跑 10km」" },
  targetPaceSecPerKm: { type: "number", description: "目标配速下限(秒/公里)" },
  targetPaceMaxSecPerKm: { type: "number", description: "目标配速上限(秒/公里)" },
  targetHrZoneMin: { type: "integer", description: "目标心率区间下限(1–5)" },
  targetHrZoneMax: { type: "integer", description: "目标心率区间上限(1–5)" },
  targetDistanceKm: { type: "number", description: "目标距离(公里)" },
  targetDurationSec: { type: "number", description: "目标时长(秒)" },
  description: { type: "string", description: "执行要点" },
  status: { type: "string", enum: ["planned", "completed", "missed", "skipped"], description: "完成状态;提供 workoutId 时自动变为 completed" },
  workoutId: { type: "string", description: "关联的实际训练记录 id" },
  notes: { type: "string", description: "备注" },
};

const raceFields = {
  id: { type: "string", description: "比赛 id;提供已有 id 时更新" },
  name: { type: "string", description: "赛事名,如「2026 上海马拉松」" },
  date: { type: "string", description: "比赛日期 YYYY-MM-DD" },
  distance: { type: "string", description: "距离:half(半马)/full(全马)/10k/5k/other" },
  distanceKm: { type: "number", description: "距离(公里)" },
  targetTimeSec: { type: "number", description: "目标成绩(秒)" },
  actualTimeSec: { type: "number", description: "实际成绩(秒)" },
  splits: {
    type: "array",
    description: "分段配速",
    items: { type: "object", properties: { km: { type: "number" }, splitSec: { type: "number", description: "该分段用时(秒)" }, paceSecPerKm: { type: "number", description: "该分段配速(秒/公里)" } } },
  },
  notes: { type: "string", description: "备注" },
  workoutIds: { type: "array", items: { type: "string" }, description: "关联的备赛训练记录 id" },
};

function buildTool(name, description, properties, required, execute) {
  return {
    name,
    description,
    parameters: { type: "object", properties, required, additionalProperties: true },
    output: out,
    execute,
  };
}

const tools = [
  buildTool(
    "marathon_coach_workouts",
    "训练记录(核心):记录、查询或删除跑步/训练记录,直接对接 Garmin 运动数据。字段:日期、运动类型、距离、时长、平均配速、平均/最大心率、主观体感 RPE(1–10)、天气备注、关联比赛 raceId。action=upsert 用 workout 字段提交数据;带 garminActivityId 的重复导入会更新原记录而不是重复建卡。query 支持 from/to/type/limit 过滤。",
    {
      action: { type: "string", enum: ["upsert", "query", "delete"], description: "操作:upsert 记录/更新训练;query 查询;delete 删除" },
      workout: { type: "object", additionalProperties: true, properties: workoutFields, description: "训练记录内容(action=upsert 时使用)" },
      id: { type: "string", description: "要删除或更新的训练记录 id" },
      from: { type: "string", description: "查询起始日期 YYYY-MM-DD(含)" },
      to: { type: "string", description: "查询结束日期 YYYY-MM-DD(含)" },
      type: { type: "string", description: "按运动类型过滤" },
      limit: { type: "integer", minimum: 1, maximum: 500, default: 100, description: "返回条数上限" },
    },
    ["action"],
    async (args, exec) => {
      const store = await storePromise;
      switch (args.action) {
        case "upsert": return { record: await store.upsertWorkout(args.workout ?? {}) };
        case "delete": return await store.deleteWorkout(args.id);
        case "query": return store.queryWorkouts({ from: args.from, to: args.to, type: args.type, limit: args.limit ?? 100 });
        default: throw new Error(`unknown action ${args.action}`);
      }
    },
  ),
  buildTool(
    "marathon_coach_health",
    "每日健康与恢复指标(恢复仪表盘):记录或查询每天的健康数据,回答「今天能不能上强度」。字段:日期(主键)、睡眠时长/睡眠评分、HRV、静息心率、压力、身体电量、血氧、步数、体重、饮水。action=upsert 时同一日期自动合并更新,可只提交部分字段。",
    {
      action: { type: "string", enum: ["upsert", "query"], description: "操作:upsert 记录/更新某天健康数据;query 查询" },
      health: { type: "object", additionalProperties: true, properties: healthFields, description: "健康数据(action=upsert 时使用)" },
      from: { type: "string", description: "查询起始日期 YYYY-MM-DD(含)" },
      to: { type: "string", description: "查询结束日期 YYYY-MM-DD(含)" },
      days: { type: "integer", minimum: 1, maximum: 365, description: "查询最近 N 天" },
    },
    ["action"],
    async (args) => {
      const store = await storePromise;
      switch (args.action) {
        case "upsert": return { record: await store.upsertHealth(args.health ?? {}) };
        case "query": return store.queryHealth({ from: args.from, to: args.to, days: args.days });
        default: throw new Error(`unknown action ${args.action}`);
      }
    },
  ),
  buildTool(
    "marathon_coach_plan",
    "周期化训练计划(参考 Clayton Young 设计的周期课表):action=set 设置计划周期(基础期/强度期/巅峰期/减量期,meta.periods 数组)与目标比赛;action=upsert_sessions 批量写入每日课表(日期、周次、周期、训练类型、目标配速区间、目标心率区间、目标距离),同一天课表覆盖更新;完成状态通过 workoutId 关联实际训练记录自动标记为 completed,漏练标 missed。",
    {
      action: { type: "string", enum: ["set", "upsert_sessions", "delete_session", "query"], description: "操作" },
      meta: {
        type: "object",
        additionalProperties: true,
        properties: {
          name: { type: "string", description: "计划名称" },
          goalRaceId: { type: "string", description: "目标比赛 id" },
          startDate: { type: "string", description: "计划开始日期 YYYY-MM-DD" },
          endDate: { type: "string", description: "计划结束日期(通常为比赛日)" },
          periods: {
            type: "array",
            description: "训练周期列表",
            items: { type: "object", properties: { name: { type: "string" }, startDate: { type: "string" }, endDate: { type: "string" }, focus: { type: "string", description: "周期重点" } } },
          },
        },
        description: "计划元数据(action=set 时使用)",
      },
      sessions: { type: "array", items: { type: "object", additionalProperties: true, properties: sessionFields }, description: "课表数组(action=upsert_sessions 时使用,可一次提交多条)" },
      id: { type: "string", description: "要删除的课表 id(action=delete_session 时使用)" },
    },
    ["action"],
    async (args) => {
      const store = await storePromise;
      switch (args.action) {
        case "set": return { meta: await store.setPlanMeta(args.meta ?? {}) };
        case "upsert_sessions": return { sessions: await store.upsertSessions(args.sessions ?? []) };
        case "delete_session": return await store.deleteSession(args.id);
        case "query": return store.getPlan();
        default: throw new Error(`unknown action ${args.action}`);
      }
    },
  ),
  buildTool(
    "marathon_coach_races",
    "比赛管理:记录、查询或删除赛事档案(赛事名、日期、距离半马/全马、目标成绩、实际成绩、分段配速、关联的备赛训练记录 workoutIds)。赛后复盘时把实际成绩 actualTimeSec 与每公里 splits 写回。",
    {
      action: { type: "string", enum: ["upsert", "query", "delete"], description: "操作" },
      race: { type: "object", additionalProperties: true, properties: raceFields, description: "比赛内容(action=upsert 时使用)" },
      id: { type: "string", description: "要删除的比赛 id" },
    },
    ["action"],
    async (args) => {
      const store = await storePromise;
      switch (args.action) {
        case "upsert": return { record: await store.upsertRace(args.race ?? {}) };
        case "delete": return await store.deleteRace(args.id);
        case "query": return { count: store.listRaces().length, items: store.listRaces() };
        default: throw new Error(`unknown action ${args.action}`);
      }
    },
  ),
  buildTool(
    "marathon_coach_dashboard",
    "读取教练数据看板汇总:恢复得分(0–100)与驱动因素、健康趋势(HRV/静息心率/睡眠评分/压力/身体电量)、每周跑量与训练次数、训练计划完成率、最近 10 条训练、即将到来的比赛。用于「今天能不能上强度」的判断与周度小结。",
    { days: { type: "integer", minimum: 1, maximum: 365, default: 30, description: "汇总最近 N 天" } },
    [],
    async (args) => {
      const store = await storePromise;
      return store.overview(args.days ?? 30);
    },
  ),
];

/* ───────────────────────────── prompt section ──────────────────────────── */

const COACH_SECTION = [
  "# Marathon coach workspace(马拉松教练数据工作台)",
  "This profile hosts a marathon-coaching workspace. The Web UI has a 马拉松教练 panel visualizing the same data.",
  "- marathon_coach_workouts — training log: date, type, distance, duration, avg pace, avg/max HR, RPE, weather, linked race. Upsert with source='garmin' and garminActivityId to sync Garmin activities without duplicates.",
  "- marathon_coach_health — daily recovery metrics keyed by date (sleep, sleep score, HRV, resting HR, stress, body battery, SpO2, steps, weight, hydration); partial upserts merge per day.",
  "- marathon_coach_plan — Clayton Young style periodized plan: set meta (base/build/peak/taper periods, goal race), upsert daily sessions with target pace/HR zones and distance; sessions linked to a workoutId become completed.",
  "- marathon_coach_races — races with target/actual times and per-km splits, linked to buildup workouts.",
  "- marathon_coach_dashboard — computed overview: readiness score and drivers, health trends, weekly volume, plan compliance, upcoming race.",
  "Garmin data arrives through mcp__garmin__* tools when a Garmin MCP server is configured separately. If those tools are unavailable, say so and use the marathon_coach_* tools for manual entry or import instead of claiming a sync happened. When asked to sync: pull activities (search_activities/get_activity) into workouts, and daily sleep/HRV/stress/body-battery/SpO2/steps/weight/hydration/resting-HR into health. Base training decisions on readiness: low score means reduce intensity, never push through poor recovery.",
  "When the user asks to see training data, a dashboard, or 'how is my training going': point them to the native Web dashboard in the DSH left sidebar under 马拉松教练, and summarize the key findings. Its fixed layout is: KPI cards → daily volume + upcoming uncompleted sessions → sleep/HRV + resting HR/stress/battery → training mix + readiness score trend → weekly volume (last 6 full weeks + current week) → training plan (future 14/30/90 days switch). Do not restructure it. If the current environment separately provides a dashboard generator script or HTML export, follow that environment's own instructions.",
].join("\n");

/* ─────────────────────────────── JSON API ──────────────────────────────── */

const API_PREFIX = "/api/marathon-coach";
const jsonResponse = (payload, status = 200) =>
  new Response(JSON.stringify(payload), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

/** One write operation shared by the POST route and any future caller. */
async function applyOp(store, op, data) {
  switch (op) {
    case "workouts.upsert": return await store.upsertWorkout(data);
    case "workouts.delete": return await store.deleteWorkout(data.id);
    case "health.upsert": return await store.upsertHealth(data);
    case "plan.set": return await store.setPlanMeta(data);
    case "plan.sessions": return await store.upsertSessions(data.sessions ?? []);
    case "plan.deleteSession": return await store.deleteSession(data.id);
    case "races.upsert": return await store.upsertRace(data);
    case "races.delete": return await store.deleteRace(data.id);
    default: {
      const error = new Error(`unknown op ${JSON.stringify(op)}`);
      error.code = "bad-op";
      throw error;
    }
  }
}

const apiRoute = {
  kind: "prefix",
  path: API_PREFIX,
  auth: "anonymous",
  resource: async (request) => {
    try {
      const url = new URL(request.url);
      const sub = url.pathname.slice(API_PREFIX.length) || "/";
      const store = await storePromise;
      if (sub === "/" || sub === "/overview") {
        const raw = parseInt(url.searchParams.get("days") ?? "30", 10);
        const days = clamp(Number.isFinite(raw) ? raw : 30, 1, 365);
        return jsonResponse(store.overview(days));
      }
      if (sub === "/workouts") return jsonResponse({ items: store.listWorkouts() });
      if (sub === "/health") {
        const raw = parseInt(url.searchParams.get("days") ?? "90", 10);
        const days = clamp(Number.isFinite(raw) ? raw : 90, 1, 365);
        return jsonResponse(store.queryHealth({ days }));
      }
      if (sub === "/plan") return jsonResponse(store.getPlan());
      if (sub === "/races") return jsonResponse({ items: store.listRaces() });
      return new Response("not found", { status: 404 });
    } catch (error) {
      return jsonResponse({ error: String(error?.message ?? error) }, 500);
    }
  },
};

/* Resource routes answer GET/HEAD only, so the write channel is a plain
   node-style route: POST /api/marathon-coach/apply { op, data }. */
const applyRoute = {
  kind: "exact",
  path: `${API_PREFIX}/apply`,
  auth: "anonymous",
  handler: async (req, res) => {
    try {
      if (req.method !== "POST") {
        res.writeHead(405, { allow: "POST" });
        res.end("method not allowed");
        return;
      }
      let body = "";
      req.setEncoding("utf8");
      for await (const chunk of req) body += chunk;
      const parsed = JSON.parse(body || "{}");
      const op = typeof parsed?.op === "string" ? parsed.op : "";
      const data = parsed?.data ?? {};
      const store = await storePromise;
      const result = await applyOp(store, op, data);
      res.writeHead(200, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" });
      res.end(JSON.stringify(result));
    } catch (error) {
      const status = error?.code === "bad-op" ? 400 : 500;
      res.writeHead(status, { "content-type": "application/json; charset=utf-8" });
      res.end(JSON.stringify({ error: String(error?.message ?? error) }));
    }
  },
};

/* ──────────────────────────────── apply ────────────────────────────────── */

let storePromise;

export function apply(ctx) {
  let domain;
  const lifecycle = { disposed: false };
  assertStorageNames(coachDomainSpec);
  storePromise = ctx.storageDomain
    .open(coachDomainSpec)
    .then((opened) => {
      if (lifecycle.disposed) {
        return opened.close().then(() => {
          throw new Error("marathon-coach: plugin disposed before the storage domain opened");
        });
      }
      domain = opened;
      return new CoachStore(domain);
    })
    .catch((error) => {
      ctx.logger.error(`marathon-coach: failed to open storage domain: ${String(error?.message ?? error)}`);
      throw error;
    });

  ctx.effect(() => {
    lifecycle.disposed = false;
    return async () => {
      lifecycle.disposed = true;
      if (domain) await domain.close();
    };
  });

  ctx.effect(() => {
    const disposers = tools.map((t) => ctx.tools.register(t));
    const offRoute = ctx.webServer.register(apiRoute);
    const offApply = ctx.webServer.register(applyRoute);
    const offSection = ctx.systemPrompt.section({ name: "marathon-coach", order: 120, text: COACH_SECTION });
    return () => {
      for (const dispose of disposers) dispose();
      offRoute();
      offApply();
      offSection();
    };
  });
}
