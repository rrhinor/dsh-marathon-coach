window.__ModuleLoader__.load({
  id: "dsh-marathon-coach",
  factory(require) {
    const React = require("react");
    const h = React.createElement;
    const { useState, useEffect, useMemo, useContext, createContext } = React;

    /* ────────────────────────── locale dictionaries ────────────────────────── */

    const dict = {
      zh: {
        panel: "马拉松教练",
        title: "马拉松教练",
        subtitle: "训练 · 恢复 · 计划 · 比赛",
        refresh: "刷新",
        tabOverview: "数据看板",
        tabWorkouts: "训练记录",
        tabPlan: "训练计划",
        tabRaces: "比赛",
        range14: "14 天",
        range30: "30 天",
        range90: "90 天",
        demoBanner: "当前展示的是示例数据 —— 与马拉松教练对话让它同步 Garmin 真实数据,看板会自动切换为真实数据。",
        readiness: "恢复得分",
        readinessHint: "今天能不能上强度",
        volume: "近 N 天跑量",
        workoutsCount: "训练次数",
        compliance: "计划完成率",
        nextRace: "临近比赛",
        healthTrend: "健康与恢复趋势",
        weeklyVolume: "每周训练量",
        recentWorkouts: "最近训练",
        trainingHeatmap: "训练负荷热力图",
        paceTrend: "配速趋势(跑步)",
        allWorkouts: "全部训练记录",
        noData: "暂无数据",
        loading: "加载中…",
        loadFailed: "数据加载失败",
        retry: "重试",
        planName: "训练计划",
        goalRace: "目标比赛",
        countdown: "倒计时",
        daysWord: "天",
        weekLabel: "第 {n} 周",
        completed: "已完成",
        missed: "漏练",
        skipped: "跳过",
        planned: "待训练",
        targetPace: "目标配速",
        targetHr: "目标心率",
        targetDistance: "目标距离",
        targetDuration: "目标时长",
        linkedWorkout: "关联训练",
        sessionNotes: "要点",
        date: "日期",
        type: "类型",
        distance: "距离",
        duration: "用时",
        pace: "配速",
        heartRate: "心率",
        rpe: "RPE",
        weather: "天气",
        source: "来源",
        notes: "备注",
        racesTitle: "比赛档案",
        targetTime: "目标成绩",
        actualTime: "实际成绩",
        avgPace: "平均配速",
        splits: "分段配速",
        bestSplit: "最快分段",
        worstSplit: "最慢分段",
        perKm: "每公里",
        km: "km",
        min: "分钟",
        todayWord: "今天",
        rest: "休息",
        driver: "驱动因素",
        driversHint: "恢复得分由以下指标加权得出",
        upcoming: "即将到来",
        noUpcomingRace: "暂无临近比赛",
        planEmpty: "还没有训练计划 —— 让教练帮你生成一个周期化课表。",
        workoutsEmpty: "还没有训练记录 —— 让教练同步 Garmin 或手动记录。",
        typeRun: "跑步",
        typeStrength: "力量",
        typeRide: "骑行",
        typeSwim: "游泳",
        typeOther: "其他",
        typeRest: "休息",
        typeCross: "交叉训练",
        shortRun: "跑",
        shortStrength: "力",
        shortRest: "休",
        shortCross: "交",
        shortOther: "其",
        wd0: "日", wd1: "一", wd2: "二", wd3: "三", wd4: "四", wd5: "五", wd6: "六",
        base: "基础期",
        build: "强度期",
        peak: "巅峰期",
        taper: "减量期",
        metricHrv: "HRV",
        metricRestingHr: "静息心率",
        metricSleep: "睡眠评分",
        metricStress: "压力",
        metricBattery: "身体电量",
        detail: "详情",
        close: "关闭",
        hrZone: "心率区间",
        zone: "区",
        target: "目标",
        vsAvg: "较均配速",
        faster: "更快",
        slower: "更慢",
        perWeek: "周跑量",
        count: "次数",
        dashTitle: "🏃 训练数据看板",
        dashMeta: "Garmin 实时数据 · 本地仓库 {days} 天健康 · {workouts} 次训练",
        rangeWindow: "窗口 {from} → {to}",
        syncBadge: "✓ 数据已同步",
        syncUnknown: "未同步 · 点击刷新",
        demoData: "示例数据",
        clickRefresh: "点击刷新看板数据",
        kpiReadinessToday: "恢复得分 · 今日",
        kpiRangeVolume: "{n} 天跑量",
        kpiMinutes: "{n} 分钟运动时长",
        kpiRunCount: "跑步次数",
        kpiLastNDays: "近 {n} 天",
        kpiAvgPace: "平均配速",
        kpiPaceSub: "/km(跑步)",
        kpiBatteryToday: "今日身体电量",
        kpiStress: "压力 {n}",
        chartDailyVolume: "每日训练量",
        chartDailyVolumeSub: "km / 分钟",
        chartUpcoming: "接下来还未跑的课表",
        upcomingSub: "未来 {n} 天 · {c} 节课未完成",
        upcomingEmpty: "未来 {n} 天暂无未完成课表",
        chartSleepHrv: "恢复指标 · 睡眠评分 & HRV",
        chartRhr: "静息心率 / 压力 / 身体电量",
        chartComposition: "训练构成",
        chartCompositionSub: "按时长(分钟)",
        chartReadinessTrend: "恢复评分趋势",
        readinessTrendSub: "历史每日恢复得分 · 随所选窗口切换",
        chartWeeklyVolume: "周跑量",
        weeklySub: "近 6 周平均 {avg} km · 本周高亮(进行中)",
        weeklyNow: "本周",
        weeklyAvgShort: "6周均",
        chartPlan: "训练课表",
        planSub: "未来 {n} 天 · {c} 节课",
        planGoalSuffix: " · 目标比赛:{name} {date}({d} 天后)",
        totalDuration: "总时长",
        wdLong0: "周日",
        wdLong1: "周一",
        wdLong2: "周二",
        wdLong3: "周三",
        wdLong4: "周四",
        wdLong5: "周五",
        wdLong6: "周六",
      },
      en: {
        panel: "Marathon coach",
        title: "Marathon coach",
        subtitle: "Training · Recovery · Plan · Races",
        refresh: "Refresh",
        tabOverview: "Dashboard",
        tabWorkouts: "Workouts",
        tabPlan: "Training plan",
        tabRaces: "Races",
        range14: "14 days",
        range30: "30 days",
        range90: "90 days",
        demoBanner: "Showing demo data — chat with the Marathon coach to sync your real Garmin data and this dashboard switches to it automatically.",
        readiness: "Recovery score",
        readinessHint: "Can you go hard today?",
        volume: "Distance (last N days)",
        workoutsCount: "Workouts",
        compliance: "Plan compliance",
        nextRace: "Next race",
        healthTrend: "Health & recovery trends",
        weeklyVolume: "Weekly volume",
        recentWorkouts: "Recent workouts",
        trainingHeatmap: "Training load heatmap",
        paceTrend: "Pace trend (runs)",
        allWorkouts: "All workouts",
        noData: "No data yet",
        loading: "Loading…",
        loadFailed: "Failed to load data",
        retry: "Retry",
        planName: "Training plan",
        goalRace: "Goal race",
        countdown: "Countdown",
        daysWord: "days",
        weekLabel: "Week {n}",
        completed: "Completed",
        missed: "Missed",
        skipped: "Skipped",
        planned: "Planned",
        targetPace: "Target pace",
        targetHr: "Target HR",
        targetDistance: "Target distance",
        targetDuration: "Target duration",
        linkedWorkout: "Linked workout",
        sessionNotes: "Notes",
        date: "Date",
        type: "Type",
        distance: "Distance",
        duration: "Time",
        pace: "Pace",
        heartRate: "Heart rate",
        rpe: "RPE",
        weather: "Weather",
        source: "Source",
        notes: "Notes",
        racesTitle: "Races",
        targetTime: "Target",
        actualTime: "Actual",
        avgPace: "Avg pace",
        splits: "Splits",
        bestSplit: "Best split",
        worstSplit: "Slowest split",
        perKm: "per km",
        km: "km",
        min: "min",
        todayWord: "Today",
        rest: "Rest",
        driver: "Drivers",
        driversHint: "Weighted from the following metrics",
        upcoming: "Upcoming",
        noUpcomingRace: "No upcoming race",
        planEmpty: "No plan yet — ask the coach to build a periodized schedule.",
        workoutsEmpty: "No workouts yet — ask the coach to sync Garmin or log manually.",
        typeRun: "Run",
        typeStrength: "Strength",
        typeRide: "Ride",
        typeSwim: "Swim",
        typeOther: "Other",
        typeRest: "Rest",
        typeCross: "Cross",
        shortRun: "Run",
        shortStrength: "Str",
        shortRest: "Rest",
        shortCross: "X",
        shortOther: "Oth",
        wd0: "S", wd1: "M", wd2: "T", wd3: "W", wd4: "T", wd5: "F", wd6: "S",
        base: "Base",
        build: "Build",
        peak: "Peak",
        taper: "Taper",
        metricHrv: "HRV",
        metricRestingHr: "Resting HR",
        metricSleep: "Sleep score",
        metricStress: "Stress",
        metricBattery: "Battery",
        detail: "Details",
        close: "Close",
        hrZone: "HR zone",
        zone: "Z",
        target: "Target",
        vsAvg: "vs avg pace",
        faster: "faster",
        slower: "slower",
        perWeek: "Weekly km",
        count: "Count",
        dashTitle: "🏃 Training Dashboard",
        dashMeta: "Garmin live data · local store · {days} health days · {workouts} workouts",
        rangeWindow: "Window {from} → {to}",
        syncBadge: "✓ Synced",
        syncUnknown: "Not synced · click to refresh",
        demoData: "Demo data",
        clickRefresh: "Refresh dashboard data",
        kpiReadinessToday: "Readiness · Today",
        kpiRangeVolume: "{n}-day distance",
        kpiMinutes: "{n} min active time",
        kpiRunCount: "Runs",
        kpiLastNDays: "Last {n} days",
        kpiAvgPace: "Avg pace",
        kpiPaceSub: "/km (runs)",
        kpiBatteryToday: "Battery today",
        kpiStress: "Stress {n}",
        chartDailyVolume: "Daily training volume",
        chartDailyVolumeSub: "km / minutes",
        chartUpcoming: "Upcoming sessions",
        upcomingSub: "Next {n} days · {c} sessions remaining",
        upcomingEmpty: "No remaining sessions in the next {n} days",
        chartSleepHrv: "Recovery · Sleep score & HRV",
        chartRhr: "Resting HR / Stress / Battery",
        chartComposition: "Training mix",
        chartCompositionSub: "by duration (min)",
        chartReadinessTrend: "Readiness score trend",
        readinessTrendSub: "Daily readiness history · follows selected window",
        chartWeeklyVolume: "Weekly distance",
        weeklySub: "6-week avg {avg} km · current week highlighted",
        weeklyNow: "This week",
        weeklyAvgShort: "6w avg",
        chartPlan: "Training plan",
        planSub: "Next {n} days · {c} sessions",
        planGoalSuffix: " · Goal race: {name} {date} ({d} days away)",
        totalDuration: "Total",
        wdLong0: "Sun",
        wdLong1: "Mon",
        wdLong2: "Tue",
        wdLong3: "Wed",
        wdLong4: "Thu",
        wdLong5: "Fri",
        wdLong6: "Sat",
      },
    };

    let t = (key) => (dict.en[key] ?? key);

    /* ──────────────────────────────── helpers ──────────────────────────────── */

    const pad = (n) => String(n).padStart(2, "0");
    const dateOf = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
    const parseDate = (s) => {
      const [y, m, d] = String(s).split("-").map(Number);
      return new Date(y, m - 1, d);
    };
    const addDays = (s, n) => {
      const d = parseDate(s);
      d.setDate(d.getDate() + n);
      return dateOf(d);
    };
    const todayStr = () => dateOf(new Date());
    const diffDays = (a, b) => Math.round((parseDate(a) - parseDate(b)) / 86400000);
    const weekStartOf = (s) => addDays(s, -((parseDate(s).getDay() + 6) % 7));
    const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
    const fmtPace = (s) => (s == null || !Number.isFinite(s)) ? "—" : `${Math.floor(s / 60)}:${pad(Math.round(s % 60))}`;
    const fmtDur = (s) => {
      if (s == null || !Number.isFinite(s)) return "—";
      s = Math.round(s);
      return s >= 3600
        ? `${Math.floor(s / 3600)}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`
        : `${Math.floor(s / 60)}:${pad(s % 60)}`;
    };
    const fmtKm = (v) => (v == null || !Number.isFinite(v)) ? "—" : `${Number(v.toFixed(1))} km`;
    const fmtKmShort = (v) => (v == null || !Number.isFinite(v)) ? "" : `${Number(v.toFixed(0))}k`;
    const shortDate = (d) => `${Number(d.slice(5, 7))}/${Number(d.slice(8, 10))}`;
    const shortLabel = (d) => shortDate(d);

    const C = {
      blue: "#3b82f6",
      green: "#22c55e",
      amber: "#f59e0b",
      red: "#ef4444",
      violet: "#8b5cf6",
      cyan: "#06b6d4",
      slate: "#64748b",
    };

    const TYPE_LABEL = (type) => {
      const map = {
        run: "typeRun",
        strength: "typeStrength",
        ride: "typeRide",
        swim: "typeSwim",
        rest: "typeRest",
        cross: "typeCross",
      };
      return t(map[type] ?? "typeOther");
    };
    const TYPE_COLOR = (type) => {
      const map = { run: C.blue, strength: C.violet, ride: C.cyan, swim: "#0ea5e9", rest: C.slate, cross: C.amber };
      return map[type] ?? C.slate;
    };
    const TYPE_SHORT = (type) => {
      const map = { run: "shortRun", strength: "shortStrength", rest: "shortRest", cross: "shortCross" };
      return t(map[type] ?? "shortOther");
    };
    const periodColor = (name) => {
      if (!name) return C.slate;
      if (name.includes("基础")) return C.blue;
      if (name.includes("强度")) return C.amber;
      if (name.includes("巅峰")) return C.violet;
      if (name.includes("减量")) return C.green;
      return C.slate;
    };

    /* ─────────────────────────────── chart pieces ───────────────────────────── */

    const axisLabel = { fontSize: 10, fill: "var(--dsw-alias-label-secondary)" };
    const gridStroke = { stroke: "var(--dsw-alias-border-l1)", strokeWidth: 1 };
    const hoverStroke = { stroke: "var(--dsw-alias-label-secondary)", strokeWidth: 1, strokeDasharray: "3 3" };

    function Tooltip({ index, data, metrics, fmt, pct, extra }) {
      const d = data[index];
      if (!d) return null;
      return h("div", { className: "mc-tooltip", style: { left: `${clamp(pct, 14, 86)}%`, top: 0 } },
        h("div", { className: "mc-tooltip-date" }, d.x),
        metrics.map((m) => {
          const v = d[m.key];
          return h("div", { key: m.key, className: "mc-tooltip-row" },
            h("span", { className: "mc-dot", style: { background: m.color } }),
            h("span", null, typeof m.label === "function" ? m.label() : m.label),
            h("b", null, typeof v === "number" ? (fmt ? fmt(v, m) : Math.round(v)) : "—"),
          );
        }),
        extra ? h("div", { className: "mc-tooltip-row" }, h("b", null, extra)) : null,
      );
    }

    function LineChart({ data, metrics, height = 230, fmt, yDomain }) {
      const [hover, setHover] = useState(null);
      const W = 720;
      const P = { l: 40, r: 12, t: 12, b: 22 };
      const H = height;
      const ys = [];
      for (const m of metrics) for (const d of data) {
        const v = d[m.key];
        if (typeof v === "number" && Number.isFinite(v)) ys.push(v);
      }
      if (ys.length < 2) return h("div", { className: "mc-empty" }, t("noData"));
      let yMin = yDomain ? yDomain[0] : Math.min(...ys);
      let yMax = yDomain ? yDomain[1] : Math.max(...ys);
      if (yMax - yMin < 1e-6) { yMin -= 1; yMax += 1; }
      const x = (i) => P.l + (i / Math.max(1, data.length - 1)) * (W - P.l - P.r);
      const y = (v) => P.t + (1 - (v - yMin) / (yMax - yMin)) * (H - P.t - P.b);
      const pathD = (key) => {
        const segs = [];
        let cur = [];
        data.forEach((d, i) => {
          const v = d[key];
          if (typeof v === "number" && Number.isFinite(v)) cur.push([i, v]);
          else { if (cur.length) { segs.push(cur); cur = []; } }
        });
        if (cur.length) segs.push(cur);
        return segs.map((seg) => seg.map(([i, v], j) => `${j ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join("")).join(" ");
      };
      const gridVals = [0.25, 0.5, 0.75].map((f) => yMin + (yMax - yMin) * f);
      const tickEvery = Math.max(1, Math.ceil(data.length / 8));
      const labelEvery = Math.max(1, Math.ceil(data.length / 6));
      return h("div", { className: "mc-chart" },
        h("svg", {
          viewBox: `0 0 ${W} ${H}`,
          className: "mc-chart-svg",
          onMouseMove: (e) => {
            const r = e.currentTarget.getBoundingClientRect();
            const ratio = (e.clientX - r.left) / Math.max(1, r.width);
            setHover(clamp(Math.round(ratio * (data.length - 1)), 0, data.length - 1));
          },
          onMouseLeave: () => setHover(null),
        },
          gridVals.map((v, i) => h("g", { key: `g${i}` },
            h("line", { x1: P.l, x2: W - P.r, y1: y(v), y2: y(v), ...gridStroke }),
            h("text", { x: P.l - 6, y: y(v) + 3.5, textAnchor: "end", style: axisLabel }, fmt ? fmt(v) : Math.round(v)),
          )),
          metrics.map((m) => h("path", {
            key: m.key, d: pathD(m.key), fill: "none", stroke: m.color, strokeWidth: 2,
            strokeLinejoin: "round", strokeLinecap: "round",
          })),
          data.map((d, i) => (i % tickEvery === 0 && i % labelEvery === 0
            ? h("text", { key: `x${i}`, x: x(i), y: H - 6, textAnchor: "middle", style: axisLabel }, shortLabel(d.x))
            : null)),
          hover !== null ? h("g", null,
            h("line", { x1: x(hover), x2: x(hover), y1: P.t, y2: H - P.b, ...hoverStroke }),
            metrics.map((m) => {
              const v = data[hover][m.key];
              return typeof v === "number" && Number.isFinite(v)
                ? h("circle", { key: m.key, cx: x(hover), cy: y(v), r: 3.5, fill: m.color, stroke: "var(--dsw-alias-bg-layer-1)", strokeWidth: 1.5 })
                : null;
            }),
          ) : null,
        ),
        hover !== null
          ? h(Tooltip, { index: hover, data, metrics, fmt, pct: (hover / Math.max(1, data.length - 1)) * 100 })
          : null,
      );
    }

    function Bars({ items, height = 220, color, fmt, sub }) {
      const [hover, setHover] = useState(null);
      const W = 720;
      const P = { l: 40, r: 12, t: 12, b: 22 };
      const H = height;
      const vals = items.map((it) => it.value).filter((v) => typeof v === "number" && Number.isFinite(v));
      if (!vals.length) return h("div", { className: "mc-empty" }, t("noData"));
      const yMax = Math.max(...vals) * 1.12 || 1;
      const bw = (W - P.l - P.r) / items.length;
      const y = (v) => P.t + (1 - v / yMax) * (H - P.t - P.b);
      return h("div", { className: "mc-chart" },
        h("svg", {
          viewBox: `0 0 ${W} ${H}`, className: "mc-chart-svg",
          onMouseLeave: () => setHover(null),
        },
          [0.5].map((f) => h("g", { key: "g" },
            h("line", { x1: P.l, x2: W - P.r, y1: y(yMax * f), y2: y(yMax * f), ...gridStroke }),
            h("text", { x: P.l - 6, y: y(yMax * f) + 3.5, textAnchor: "end", style: axisLabel }, fmt ? fmt(yMax * f) : Math.round(yMax * f)),
          )),
          items.map((it, i) => {
            const v = it.value;
            const valid = typeof v === "number" && Number.isFinite(v);
            const barH = valid ? Math.max(2, y(0) - y(v)) : 0;
            return h("g", { key: i, onMouseEnter: () => setHover(i) },
              h("rect", {
                x: P.l + i * bw + bw * 0.18, y: y(valid ? v : 0), width: bw * 0.64, height: barH,
                rx: 3, fill: it.color ?? color ?? C.blue,
                opacity: hover === null || hover === i ? 1 : 0.35,
              }),
              i % Math.max(1, Math.ceil(items.length / 8)) === 0
                ? h("text", { x: P.l + i * bw + bw / 2, y: H - 6, textAnchor: "middle", style: axisLabel }, shortLabel(it.label))
                : null,
            );
          }),
        ),
        hover !== null && items[hover]
          ? h(Tooltip, { index: hover, data: items.map((it) => ({ x: it.label, v: it.value })), metrics: [{ key: "v", label: sub ?? "", color: color ?? C.blue }], fmt: (v) => fmt ? fmt(v) : Math.round(v), pct: (hover + 0.5) / items.length * 100 })
          : null,
      );
    }

    function Heatmap({ weeks, valueLabel }) {
      const [hover, setHover] = useState(null);
      const max = Math.max(1, ...weeks.flatMap((w) => w.days.map((d) => (typeof d.value === "number" ? d.value : 0))));
      const cell = 13, gap = 3, top = 16;
      const W = 60 + weeks.length * (cell + gap);
      const H = top + 7 * (cell + gap) + 14;
      const level = (v) => (typeof v === "number" && v > 0 ? clamp(v / max, 0, 1) : 0);
      const fill = (v) => {
        const a = level(v);
        return a === 0 ? "var(--dsw-alias-bg-layer-2)" : `rgba(59, 130, 246, ${(0.1 + 0.9 * a).toFixed(2)})`;
      };
      return h("div", { className: "mc-chart" },
        h("svg", { viewBox: `0 0 ${W} ${H}`, className: "mc-chart-svg", onMouseLeave: () => setHover(null) },
          Array.from({ length: 7 }, (_, row) => h("text", {
            key: `r${row}`, x: 4, y: top + row * (cell + gap) + cell - 3, style: axisLabel,
          }, row % 2 === 0 ? t(`wd${(row + 1) % 7}`) : "")),
          weeks.map((w, wi) => h("g", { key: w.weekStart },
            w.days.map((d, row) => h("rect", {
              key: d.date, x: 34 + wi * (cell + gap), y: top + row * (cell + gap),
              width: cell, height: cell, rx: 2.5, fill: fill(d.value),
              stroke: hover === d.date ? "var(--dsw-alias-label-primary)" : "none",
              onMouseEnter: () => setHover(d.date),
              onMouseLeave: () => setHover(null),
            })),
          )),
          weeks.map((w, wi) => (wi % 4 === 0
            ? h("text", { key: `w${wi}`, x: 34 + wi * (cell + gap), y: H - 4, style: axisLabel }, shortLabel(w.weekStart))
            : null)),
        ),
        hover ? h("div", { className: "mc-tooltip mc-tooltip-heat", style: { left: 12, bottom: 6, top: "auto", transform: "none" } },
          h("div", { className: "mc-tooltip-date" }, hover),
          h("div", { className: "mc-tooltip-row" }, h("b", null, valueLabel(hover))),
        ) : null,
      );
    }

    function polar(cx, cy, r, deg) {
      const rad = ((deg - 90) * Math.PI) / 180;
      return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
    }
    function arcPath(cx, cy, r, a0, a1) {
      const p0 = polar(cx, cy, r, a0);
      const p1 = polar(cx, cy, r, a1);
      const large = Math.abs(a1 - a0) > 180 ? 1 : 0;
      return `M ${p0.x.toFixed(2)} ${p0.y.toFixed(2)} A ${r} ${r} 0 ${large} 1 ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`;
    }

    function Gauge({ value, size = 180 }) {
      const pct = clamp(value ?? 0, 0, 100);
      const cx = size / 2, cy = size / 2 + 8, r = size / 2 - 26;
      const color = pct >= 65 ? "var(--dsw-alias-state-success-primary)" : pct >= 45 ? "var(--dsw-alias-state-warn-primary)" : "var(--dsw-alias-state-error-primary)";
      return h("svg", { viewBox: `0 0 ${size} ${size}`, style: { width: "100%", maxWidth: size, height: "auto", display: "block", margin: "0 auto" } },
        h("path", { d: arcPath(cx, cy, r, 180, 360), fill: "none", stroke: "var(--dsw-alias-bg-layer-2)", strokeWidth: 14, strokeLinecap: "round" }),
        h("path", {
          d: arcPath(cx, cy, r, 180, 360), fill: "none", stroke: color, strokeWidth: 14,
          strokeLinecap: "round", pathLength: 100,
          strokeDasharray: `${pct} ${100 - pct}`,
          style: { transition: "stroke-dasharray .4s ease" },
        }),
        h("text", { x: cx, y: cy - 12, textAnchor: "middle", style: { fontSize: 34, fontWeight: 700, fill: color } }, String(Math.round(pct))),
        h("text", { x: cx, y: cy + 10, textAnchor: "middle", style: { fontSize: 11, fill: "var(--dsw-alias-label-secondary)" } }, "/ 100"),
      );
    }

    function SplitBars({ splits, avg, fmt }) {
      const [hover, setHover] = useState(null);
      const W = 720, H = 170, P = { l: 40, r: 12, t: 14, b: 20 };
      const mid = P.t + (H - P.t - P.b) / 2;
      const devs = splits.map((s) => (typeof s.paceSecPerKm === "number" && avg ? s.paceSecPerKm - avg : 0));
      const maxDev = Math.max(1, ...devs.map((d) => Math.abs(d)));
      const bw = (W - P.l - P.r) / Math.max(1, splits.length);
      return h("div", { className: "mc-chart" },
        h("svg", { viewBox: `0 0 ${W} ${H}`, className: "mc-chart-svg", onMouseLeave: () => setHover(null) },
          h("line", { x1: P.l, x2: W - P.r, y1: mid, y2: mid, ...hoverStroke }),
          h("text", { x: P.l - 6, y: mid + 3.5, textAnchor: "end", style: axisLabel }, avg ? fmtPace(avg) : ""),
          splits.map((s, i) => {
            const dev = devs[i];
            const hgt = Math.max(3, (Math.abs(dev) / maxDev) * ((H - P.t - P.b) / 2 - 14));
            const slower = dev > 0;
            const yy = slower ? mid : mid - hgt;
            return h("g", { key: i, onMouseEnter: () => setHover(i) },
              h("rect", {
                x: P.l + i * bw + bw * 0.2, y: yy, width: bw * 0.6, height: hgt, rx: 2.5,
                fill: slower ? C.red : C.green,
                opacity: hover === null || hover === i ? 0.9 : 0.3,
              }),
              i % Math.max(1, Math.ceil(splits.length / 12)) === 0
                ? h("text", { x: P.l + i * bw + bw / 2, y: H - 4, textAnchor: "middle", style: axisLabel }, `#${s.km ?? i + 1}`)
                : null,
            );
          }),
        ),
        hover !== null && splits[hover]
          ? h("div", { className: "mc-tooltip", style: { left: `${clamp(((hover + 0.5) / splits.length) * 100, 14, 86)}%`, top: 0 } },
              h("div", { className: "mc-tooltip-date" }, `${t("perKm")} #${splits[hover].km ?? hover + 1}`),
              h("div", { className: "mc-tooltip-row" }, h("b", null, fmt ? fmt(splits[hover]) : fmtPace(splits[hover].paceSecPerKm))),
            )
          : null,
      );
    }

    /* ───────────────────────── standard dashboard pieces ───────────────────── */

    function ChartLegend({ items }) {
      return h("div", { className: "mc-dash-legend" },
        items.map((it) => h("span", { key: it.key ?? it.label, className: "mc-dash-legend-item" },
          it.color ? h("span", { className: "mc-dot", style: { background: it.color } }) : null,
          it.label,
        )),
      );
    }

    function DashKpi({ label, value, sub, color }) {
      return h("div", { className: "mc-dash-kpi" },
        h("div", { className: "k" }, label),
        h("div", { className: "v", style: color ? { color } : undefined }, value),
        sub ? h("div", { className: "s" }, sub) : null,
      );
    }

    /* Dual-axis line chart: each metric declares axis "left" | "right". */
    function TwinLineChart({ data, metrics, height = 230 }) {
      const [hover, setHover] = useState(null);
      const W = 720;
      const P = { l: 42, r: 42, t: 12, b: 22 };
      const H = height;
      const rows = useMemo(() => (data ?? []).map((d) => ({ x: d.date, ...d })), [data]);
      const n = rows.length;
      const sideMetrics = (side) => metrics.filter((m) => m.axis === side);
      const domainOf = (side) => {
        const ms = sideMetrics(side);
        const fixed = ms.find((m) => Array.isArray(m.domain))?.domain;
        const values = [];
        for (const m of ms) for (const r of rows) if (typeof r[m.key] === "number" && Number.isFinite(r[m.key])) values.push(r[m.key]);
        if (!values.length) return fixed ? fixed.slice() : [0, 1];
        if (fixed) {
          let lo = fixed[0], hi = fixed[1];
          for (const v of values) { if (v < lo) lo = v; if (v > hi) hi = v; }
          return [lo, hi];
        }
        let lo = Math.min(...values), hi = Math.max(...values);
        const pad = Math.max(1, (hi - lo) * 0.12);
        lo -= pad; hi += pad;
        if (hi - lo < 1e-6) { lo -= 1; hi += 1; }
        return [lo, hi];
      };
      if (!n || !metrics.length) return h("div", { className: "mc-empty" }, t("noData"));
      const lDom = domainOf("left");
      const rDom = domainOf("right");
      const hasRight = sideMetrics("right").length > 0;
      const plotW = W - P.l - P.r;
      const plotH = H - P.t - P.b;
      const x = (i) => (n === 1 ? P.l + plotW / 2 : P.l + (i / (n - 1)) * plotW);
      const y = (v, side) => {
        const [lo, hi] = side === "right" && hasRight ? rDom : lDom;
        return P.t + (1 - (v - lo) / Math.max(1e-9, hi - lo)) * plotH;
      };
      const pathOf = (m) => {
        const segs = [];
        let cur = [];
        rows.forEach((r, i) => {
          const v = r[m.key];
          if (typeof v === "number" && Number.isFinite(v)) cur.push([i, v]);
          else if (cur.length) { segs.push(cur); cur = []; }
        });
        if (cur.length) segs.push(cur);
        return segs.map((seg) => seg.map(([i, v], j) => `${j ? "L" : "M"}${x(i).toFixed(1)},${y(v, m.axis).toFixed(1)}`).join("")).join(" ");
      };
      const leftRef = sideMetrics("left")[0] ?? metrics[0];
      const rightRef = sideMetrics("right")[0];
      const tickFmt = (m) => (m && m.tickFmt ? m.tickFmt : (v) => Math.round(v));
      return h("div", { className: "mc-chart" },
        h("svg", {
          viewBox: `0 0 ${W} ${H}`, className: "mc-chart-svg",
          onMouseMove: (e) => {
            const r = e.currentTarget.getBoundingClientRect();
            const px = clamp((e.clientX - r.left) / Math.max(1, r.width), 0, 1) * W;
            const idx = n === 1 ? 0 : Math.round(((px - P.l) / plotW) * (n - 1));
            setHover(clamp(idx, 0, n - 1));
          },
          onMouseLeave: () => setHover(null),
        },
          [0.25, 0.5, 0.75].map((f, i) => h("g", { key: `g${i}` },
            h("line", { x1: P.l, x2: W - P.r, y1: P.t + f * plotH, y2: P.t + f * plotH, ...gridStroke }),
            h("text", { x: P.l - 6, y: P.t + f * plotH + 3.5, textAnchor: "end", style: axisLabel }, tickFmt(leftRef)(lDom[0] + (lDom[1] - lDom[0]) * (1 - f))),
            hasRight ? h("text", { x: W - P.r + 6, y: P.t + f * plotH + 3.5, textAnchor: "start", style: axisLabel }, tickFmt(rightRef)(rDom[0] + (rDom[1] - rDom[0]) * (1 - f))) : null,
          )),
          metrics.map((m) => h("path", {
            key: m.key, d: pathOf(m), fill: "none", stroke: m.color, strokeWidth: 2,
            strokeLinejoin: "round", strokeLinecap: "round",
          })),
          n <= 31 ? metrics.map((m) => rows.map((r, i) => (typeof r[m.key] === "number" && Number.isFinite(r[m.key])
            ? h("circle", { key: `${m.key}${i}`, cx: x(i), cy: y(r[m.key], m.axis), r: 2, fill: m.color })
            : null))) : null,
          rows.map((r, i) => (i % Math.max(1, Math.ceil(n / 6)) === 0
            ? h("text", { key: `x${i}`, x: x(i), y: H - 6, textAnchor: "middle", style: axisLabel }, shortLabel(r.date))
            : null)),
          hover !== null ? h("g", null,
            h("line", { x1: x(hover), x2: x(hover), y1: P.t, y2: H - P.b, ...hoverStroke }),
            metrics.map((m) => {
              const v = rows[hover][m.key];
              return typeof v === "number" && Number.isFinite(v)
                ? h("circle", { key: m.key, cx: x(hover), cy: y(v, m.axis), r: 3.5, fill: m.color, stroke: "var(--dsw-alias-bg-layer-1)", strokeWidth: 1.5 })
                : null;
            }),
          ) : null,
        ),
        hover !== null ? h(Tooltip, {
          index: hover, data: rows, metrics,
          fmt: (v, m) => (m.fmt ? m.fmt(v) : Math.round(v)),
          pct: n === 1 ? 50 : (hover / (n - 1)) * 100,
        }) : null,
      );
    }

    /* Daily volume: bars (km) on the left axis, line (minutes) on the right axis. */
    function VolumeChart({ daily, range }) {
      const [hover, setHover] = useState(null);
      const W = 720, P = { l: 40, r: 40, t: 12, b: 22 }, H = 230;
      const n = daily.length;
      if (!n) return h("div", { className: "mc-empty" }, t("noData"));
      const plotW = W - P.l - P.r, plotH = H - P.t - P.b;
      const kmMax = Math.max(0.1, ...daily.map((d) => d.km)) * 1.12;
      const minMax = Math.max(1, ...daily.map((d) => d.min)) * 1.12;
      const yKm = (v) => P.t + (1 - v / kmMax) * plotH;
      const yMin = (v) => P.t + (1 - v / minMax) * plotH;
      const slot = plotW / n;
      const barW = Math.max(1.5, slot * (n <= 14 ? 0.52 : n <= 30 ? 0.42 : 0.32));
      const cx = (i) => P.l + slot * (i + 0.5);
      const linePath = daily.map((d, i) => `${i ? "L" : "M"}${cx(i).toFixed(1)},${yMin(d.min).toFixed(1)}`).join(" ");
      const labelEvery = Math.max(1, Math.ceil(n / 7));
      return h("div", { className: "mc-chart" },
        h("svg", {
          viewBox: `0 0 ${W} ${H}`, className: "mc-chart-svg",
          onMouseMove: (e) => {
            const r = e.currentTarget.getBoundingClientRect();
            const px = clamp((e.clientX - r.left) / Math.max(1, r.width), 0, 1) * W;
            setHover(clamp(Math.floor((px - P.l) / slot), 0, n - 1));
          },
          onMouseLeave: () => setHover(null),
        },
          [0.25, 0.5, 0.75].map((f, i) => h("g", { key: `g${i}` },
            h("line", { x1: P.l, x2: W - P.r, y1: P.t + f * plotH, y2: P.t + f * plotH, ...gridStroke }),
            h("text", { x: P.l - 6, y: P.t + f * plotH + 3.5, textAnchor: "end", style: axisLabel }, String(Math.round(kmMax * (1 - f)))),
            h("text", { x: W - P.r + 6, y: P.t + f * plotH + 3.5, textAnchor: "start", style: axisLabel }, String(Math.round(minMax * (1 - f)))),
          )),
          daily.map((d, i) => {
            const yy = yKm(d.km);
            const hgt = Math.max(d.km > 0 ? 1.5 : 0, yKm(0) - yy);
            return h("rect", {
              key: d.date, x: cx(i) - barW / 2, y: yy, width: barW, height: hgt,
              rx: Math.min(3, barW / 2), fill: C.blue,
              opacity: hover === null || hover === i ? 1 : 0.45,
            });
          }),
          h("path", { d: linePath, fill: "none", stroke: C.green, strokeWidth: 2, strokeLinejoin: "round", strokeLinecap: "round" }),
          daily.map((d, i) => (i % labelEvery === 0
            ? h("text", { key: `x${i}`, x: cx(i), y: H - 6, textAnchor: "middle", style: axisLabel }, shortLabel(d.date))
            : null)),
          hover !== null ? h("g", null,
            h("line", { x1: cx(hover), x2: cx(hover), y1: P.t, y2: H - P.b, ...hoverStroke }),
            h("circle", { cx: cx(hover), cy: yMin(daily[hover].min), r: 3.5, fill: C.green, stroke: "var(--dsw-alias-bg-layer-1)", strokeWidth: 1.5 }),
          ) : null,
        ),
        hover !== null ? h("div", { className: "mc-tooltip", style: { left: `${clamp(((hover + 0.5) / n) * 100, 14, 86)}%`, top: 0 } },
          h("div", { className: "mc-tooltip-date" }, daily[hover].date),
          h("div", { className: "mc-tooltip-row" }, h("span", { className: "mc-dot", style: { background: C.blue } }), h("span", null, t("distance")), h("b", null, `${daily[hover].km} km`)),
          h("div", { className: "mc-tooltip-row" }, h("span", { className: "mc-dot", style: { background: C.green } }), h("span", null, t("duration")), h("b", null, `${daily[hover].min} ${t("min")}`)),
        ) : null,
      );
    }

    /* Remaining (not completed) sessions in the selected 14/30/90-day window, soonest first. */
    function UpcomingSessions({ sessions, range, t, today }) {
      if (!sessions.length) return h("div", { className: "mc-empty" }, t("upcomingEmpty").replace("{n}", String(range)));
      return h("div", { className: "mc-upcoming" },
        sessions.map((s) => {
          const wd = parseDate(s.date).getDay();
          const dist = s.targetDistanceKm != null
            ? fmtKm(s.targetDistanceKm)
            : s.targetDurationSec != null ? `${Math.round(s.targetDurationSec / 60)} ${t("min")}` : "";
          const pace = s.targetPaceSecPerKm != null
            ? `${fmtPace(s.targetPaceSecPerKm)}${s.targetPaceMaxSecPerKm != null ? `–${fmtPace(s.targetPaceMaxSecPerKm)}` : ""} ${t("perKm")}`
            : "";
          const hr = s.targetHrZoneMin != null
            ? `${t("hrZone")} ${s.targetHrZoneMin}${s.targetHrZoneMax != null && s.targetHrZoneMax !== s.targetHrZoneMin ? `–${s.targetHrZoneMax}` : ""}`
            : "";
          const meta = [dist, pace, hr].filter(Boolean).join(" · ");
          return h("div", {
            key: s.id ?? `${s.date}-${s.title ?? s.type}`, className: "mc-up-row",
            style: { borderLeftColor: periodColor(s.period) },
          },
            h("div", { className: "mc-up-when" },
              h("b", null, shortLabel(s.date)),
              h("span", null, s.date === today ? t("todayWord") : t(`wdLong${wd}`)),
            ),
            h("div", { className: "mc-up-main" },
              h("div", { className: "mc-up-title" },
                h(TypeBadge, { type: s.type }),
                h("span", { className: "mc-up-name", title: s.title ?? "" }, s.title ?? TYPE_LABEL(s.type)),
              ),
              meta ? h("div", { className: "mc-up-meta", title: meta }, meta) : null,
            ),
          );
        }),
      );
    }

    /* Training mix donut, grouped by duration in minutes. */
    function Donut({ items, t }) {
      const [hover, setHover] = useState(null);
      const total = items.reduce((s, it) => s + it.value, 0);
      if (!items.length || total <= 0) return h("div", { className: "mc-empty" }, t("noData"));
      const R = 78, CX = 120, CY = 120, SW = 30;
      let acc = 0;
      const arcs = items.map((it) => {
        const frac = it.value / total;
        const start = acc;
        acc += frac;
        return { ...it, frac, start };
      });
      const active = hover ? arcs.find((a) => a.type === hover) : null;
      return h("div", { className: "mc-donut-wrap" },
        h("div", { className: "mc-donut-chart" },
          h("svg", { viewBox: "0 0 240 240", style: { width: "100%", maxWidth: 230, height: "auto", display: "block" } },
            h("circle", { cx: CX, cy: CY, r: R, fill: "none", stroke: "var(--dsw-alias-bg-layer-2)", strokeWidth: SW }),
            h("g", { transform: `rotate(-90 ${CX} ${CY})` },
              arcs.map((a) => {
                const dash = Math.max(0.05, a.frac * 100 - 0.35);
                return h("circle", {
                  key: a.type, cx: CX, cy: CY, r: R, fill: "none",
                  stroke: TYPE_COLOR(a.type), strokeWidth: SW,
                  pathLength: 100, strokeDasharray: `${dash} ${100 - dash}`, strokeDashoffset: -a.start * 100,
                  opacity: hover && hover !== a.type ? 0.35 : 1,
                  onMouseEnter: () => setHover(a.type), onMouseLeave: () => setHover(null),
                  style: { cursor: "pointer", transition: "opacity .15s ease" },
                });
              }),
            ),
            h("text", { x: CX, y: CY + 3, textAnchor: "middle", style: { fontSize: 26, fontWeight: 700, fill: "var(--dsw-alias-label-primary)" } }, String(Math.round(total))),
            h("text", { x: CX, y: CY + 23, textAnchor: "middle", style: { fontSize: 10.5, fill: "var(--dsw-alias-label-secondary)" } }, `${t("totalDuration")} · ${t("min")}`),
          ),
          active ? h("div", { className: "mc-donut-tip" }, `${TYPE_LABEL(active.type)} · ${Math.round(active.value)} ${t("min")} (${Math.round(active.frac * 100)}%)`) : null,
        ),
        h("div", { className: "mc-donut-legend" },
          arcs.map((a) => h("div", { key: a.type, className: "mc-donut-leg" },
            h("span", { className: "mc-dot", style: { background: TYPE_COLOR(a.type) } }),
            h("span", { className: "mc-donut-leg-name" }, TYPE_LABEL(a.type)),
            h("span", { className: "mc-donut-leg-val" }, `${Math.round(a.value)} ${t("min")} · ${Math.round(a.frac * 100)}%`),
          )),
        ),
      );
    }

    function weeklyWindow(workouts, today) {
      const curWs = weekStartOf(today);
      const items = Array.from({ length: 7 }, (_, i) => {
        const ws = addDays(curWs, -7 * (6 - i));
        const we = addDays(ws, 6);
        let km = 0, count = 0;
        for (const w of workouts) if (w.date >= ws && w.date <= we) { km += w.distanceKm ?? 0; count += 1; }
        return { weekStart: ws, weekEnd: we, km: Math.round(km * 10) / 10, count, current: i === 6 };
      });
      const avg6 = items.slice(0, 6).reduce((s, it) => s + it.km, 0) / 6;
      return { items, avg6: Math.round(avg6 * 10) / 10 };
    }

    /* Fixed window: last 6 completed weeks + current week, 6-week average dashed line. */
    function WeeklyVolumeChart({ workouts, today, t }) {
      const [hover, setHover] = useState(null);
      const W = 720, P = { l: 42, r: 18, t: 24, b: 26 }, H = 230;
      const { items, avg6 } = weeklyWindow(workouts, today);
      const yMax = Math.max(1, ...items.map((it) => it.km), avg6) * 1.2;
      const plotW = W - P.l - P.r, plotH = H - P.t - P.b;
      const slot = plotW / 7;
      const y = (v) => P.t + (1 - v / yMax) * plotH;
      const barW = Math.min(46, slot * 0.42);
      const cx = (i) => P.l + slot * (i + 0.5);
      return h("div", { className: "mc-chart" },
        h("svg", {
          viewBox: `0 0 ${W} ${H}`, className: "mc-chart-svg",
          onMouseMove: (e) => {
            const r = e.currentTarget.getBoundingClientRect();
            const px = clamp((e.clientX - r.left) / Math.max(1, r.width), 0, 1) * W;
            setHover(clamp(Math.floor((px - P.l) / slot), 0, 6));
          },
          onMouseLeave: () => setHover(null),
        },
          [0.25, 0.5, 0.75].map((f, i) => h("g", { key: `g${i}` },
            h("line", { x1: P.l, x2: W - P.r, y1: P.t + f * plotH, y2: P.t + f * plotH, ...gridStroke }),
            h("text", { x: P.l - 6, y: P.t + f * plotH + 3.5, textAnchor: "end", style: axisLabel }, String(Math.round(yMax * (1 - f)))),
          )),
          h("line", { x1: P.l, x2: W - P.r, y1: y(0), y2: y(0), stroke: "var(--dsw-alias-border-l2)", strokeWidth: 1 }),
          items.map((it, i) => {
            const top = y(it.km);
            const hgt = Math.max(it.km > 0 ? 1.5 : 0, y(0) - top);
            return h("g", { key: it.weekStart, onMouseEnter: () => setHover(i) },
              h("rect", { x: cx(i) - barW / 2, y: top, width: barW, height: hgt, rx: 4, fill: it.current ? C.amber : C.blue, opacity: hover === null || hover === i ? 1 : 0.45 }),
              h("text", { x: cx(i), y: Math.max(12, top - 6), textAnchor: "middle", style: { fontSize: 10, fill: "var(--dsw-alias-label-secondary)" } }, `${it.km} km`),
              h("text", { x: cx(i), y: H - 8, textAnchor: "middle", style: { ...axisLabel, fontWeight: it.current ? 700 : 400 } }, it.current ? t("weeklyNow") : it.weekStart.slice(5)),
            );
          }),
          avg6 > 0 ? h("g", null,
            h("line", { x1: P.l, x2: W - P.r, y1: y(avg6), y2: y(avg6), stroke: "var(--dsw-alias-label-secondary)", strokeWidth: 1.4, strokeDasharray: "6 5", opacity: 0.65 }),
            h("text", { x: W - P.r, y: y(avg6) - 5, textAnchor: "end", style: { fontSize: 10, fill: "var(--dsw-alias-label-secondary)" } }, `${t("weeklyAvgShort")} ${avg6.toFixed(1)} km`),
          ) : null,
        ),
        hover !== null ? h("div", { className: "mc-tooltip", style: { left: `${clamp(((items[hover].current ? 6 : hover) + 0.5) / 7 * 100, 14, 86)}%`, top: 0 } },
          h("div", { className: "mc-tooltip-date" }, items[hover].current ? `${t("weeklyNow")} (${items[hover].weekStart} → ${items[hover].weekEnd})` : `${items[hover].weekStart} → ${items[hover].weekEnd}`),
          h("div", { className: "mc-tooltip-row" }, h("span", null, t("distance")), h("b", null, `${items[hover].km} km`)),
          h("div", { className: "mc-tooltip-row" }, h("span", null, t("count")), h("b", null, String(items[hover].count))),
        ) : null,
      );
    }

    function readinessColorVar(score) {
      return score >= 65 ? "var(--dsw-alias-state-success-primary)"
        : score >= 45 ? "var(--dsw-alias-state-warn-primary)"
        : "var(--dsw-alias-state-error-primary)";
    }

    /* Historical readiness score line chart, filtered to the selected 14/30/90-day window. */
    function ReadinessTrendChart({ history, t }) {
      const [hover, setHover] = useState(null);
      const W = 720, P = { l: 38, r: 14, t: 12, b: 22 }, H = 230;
      const points = (history ?? [])
        .filter((r) => r && typeof r.score === "number" && Number.isFinite(r.score))
        .slice()
        .sort((a, b) => (a.date < b.date ? -1 : 1));
      const n = points.length;
      if (!n) return h("div", { className: "mc-empty" }, t("noData"));
      const plotW = W - P.l - P.r, plotH = H - P.t - P.b;
      const x = (i) => (n === 1 ? P.l + plotW / 2 : P.l + (i / (n - 1)) * plotW);
      const y = (v) => P.t + (1 - clamp(v, 0, 100) / 100) * plotH;
      const linePath = points.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(p.score).toFixed(1)}`).join(" ");
      const areaPath = n > 1 ? `${linePath} L${x(n - 1).toFixed(1)},${y(0).toFixed(1)} L${x(0).toFixed(1)},${y(0).toFixed(1)} Z` : "";
      const labelEvery = Math.max(1, Math.ceil(n / 6));
      return h("div", { className: "mc-chart" },
        h("svg", {
          viewBox: `0 0 ${W} ${H}`, className: "mc-chart-svg",
          onMouseMove: (e) => {
            const r = e.currentTarget.getBoundingClientRect();
            const px = clamp((e.clientX - r.left) / Math.max(1, r.width), 0, 1) * W;
            const idx = n === 1 ? 0 : Math.round(((px - P.l) / plotW) * (n - 1));
            setHover(clamp(idx, 0, n - 1));
          },
          onMouseLeave: () => setHover(null),
        },
          h("defs", null,
            h("linearGradient", { id: "mc-readiness-area", x1: "0", y1: "0", x2: "0", y2: "1" },
              h("stop", { offset: "0%", stopColor: "var(--dsw-alias-brand-primary)", stopOpacity: 0.22 }),
              h("stop", { offset: "100%", stopColor: "var(--dsw-alias-brand-primary)", stopOpacity: 0.02 }),
            ),
          ),
          [0, 25, 50, 75, 100].map((v) => h("g", { key: `g${v}` },
            h("line", { x1: P.l, x2: W - P.r, y1: y(v), y2: y(v), ...gridStroke }),
            h("text", { x: P.l - 6, y: y(v) + 3.5, textAnchor: "end", style: axisLabel }, String(v)),
          )),
          areaPath ? h("path", { d: areaPath, fill: "url(#mc-readiness-area)" }) : null,
          h("path", { d: linePath, fill: "none", stroke: "var(--dsw-alias-brand-primary)", strokeWidth: 2.2, strokeLinejoin: "round", strokeLinecap: "round" }),
          points.map((p, i) => h("circle", {
            key: p.date, cx: x(i), cy: y(p.score), r: hover === i ? 5 : n <= 31 ? 3 : 2.4,
            fill: readinessColorVar(p.score), stroke: "var(--dsw-alias-bg-layer-1)", strokeWidth: 1.5,
          })),
          points.map((p, i) => (i % labelEvery === 0
            ? h("text", { key: `x${i}`, x: x(i), y: H - 6, textAnchor: "middle", style: axisLabel }, shortLabel(p.date))
            : null)),
          hover !== null ? h("line", { x1: x(hover), x2: x(hover), y1: P.t, y2: H - P.b, ...hoverStroke }) : null,
        ),
        hover !== null && points[hover] ? h("div", { className: "mc-tooltip", style: { left: `${clamp(n === 1 ? 50 : (hover / (n - 1)) * 100, 16, 84)}%`, top: 0 } },
          h("div", { className: "mc-tooltip-date" }, points[hover].date),
          h("div", { className: "mc-tooltip-row" }, h("span", { className: "mc-dot", style: { background: readinessColorVar(points[hover].score) } }), h("span", null, t("readiness")), h("b", null, String(Math.round(points[hover].score)))),
          points[hover].label ? h("div", { className: "mc-tooltip-row" }, h("span", null, points[hover].label)) : null,
        ) : null,
      );
    }

    /* Future plan window (today .. today+range-1), rows = weeks, columns = Mon..Sun. */
    function DashboardPlan({ data, range, t, today }) {
      const plan = data.plan ?? {};
      const sessions = plan.sessions ?? [];
      const meta = plan.meta ?? {};
      const races = data.races ?? [];
      const [selDate, setSelDate] = useState(null);
      const end = addDays(today, range - 1);
      const byDate = useMemo(() => new Map(sessions.map((s) => [s.date, s])), [sessions]);
      const weeks = useMemo(() => {
        const out = [];
        let cur = weekStartOf(today);
        let guard = 0;
        while (cur <= end && guard++ < 20) {
          const days = Array.from({ length: 7 }, (_, i) => {
            const date = addDays(cur, i);
            return { date, session: date >= today && date <= end ? (byDate.get(date) ?? null) : null };
          });
          const weekSession = days.map((d) => d.session).find(Boolean);
          out.push({
            weekStart: cur,
            label: weekSession?.week ? t("weekLabel").replace("{n}", String(weekSession.week)) : cur.slice(5),
            days,
          });
          cur = addDays(cur, 7);
        }
        return out;
      }, [byDate, end, range, t, today]);
      const inWindow = sessions.filter((s) => s.date >= today && s.date <= end);
      const sel = inWindow.find((s) => s.date === selDate) ?? null;
      const selWorkout = sel?.workoutId ? (data.workouts ?? []).find((w) => w.id === sel.workoutId) ?? null : null;
      const goalRace = races.find((r) => r.id === meta.goalRaceId) ?? data.overview?.upcomingRace ?? null;
      const goalSuffix = goalRace && goalRace.date >= today
        ? t("planGoalSuffix").replace("{name}", goalRace.name).replace("{date}", goalRace.date).replace("{d}", String(diffDays(goalRace.date, today)))
        : "";
      return h("div", null,
        h("div", { className: "mc-dash-plan-head" }, `${t("planSub").replace("{n}", String(range)).replace("{c}", String(inWindow.length))}${goalSuffix}`),
        h("div", { className: "mc-plan-wrap" },
          h("div", { className: "mc-plan-grid mc-dash-plan-grid" },
            h("div", { className: "mc-plan-grid-week-head" }, ""),
            [1, 2, 3, 4, 5, 6, 0].map((idx) => h("div", { key: `wh${idx}`, className: "mc-plan-grid-day-head" }, t(`wdLong${idx}`))),
            weeks.map((w) => [
              h("div", { key: `w${w.weekStart}`, className: "mc-plan-grid-week" }, w.label),
              w.days.map((day) => h(PlanCell, {
                key: day.date, day, today,
                selected: selDate === day.date,
                onSelect: () => { if (day.session) setSelDate(selDate === day.date ? null : day.date); },
              })),
            ]),
          ),
        ),
        sel ? h(PlanSessionDetail, { s: sel, workout: selWorkout, t, onClose: () => setSelDate(null) }) : null,
      );
    }

    /* ─────────────────────────────── demo dataset ───────────────────────────── */

    function mulberry32(a) {
      return function () {
        a |= 0;
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }

    function demoDataset() {
      const rand = mulberry32(20261106);
      const rnd = (lo, hi) => lo + rand() * (hi - lo);
      const today = todayStr();
      const raceDate = addDays(today, 21);
      const planStart = addDays(raceDate, -112);
      const periods = [
        { name: "基础期", startDate: planStart, endDate: addDays(planStart, 34), focus: "有氧地基,周跑量每周递增约 10%" },
        { name: "强度期", startDate: addDays(planStart, 35), endDate: addDays(planStart, 76), focus: "阈值跑 + 长距离渐进" },
        { name: "巅峰期", startDate: addDays(planStart, 77), endDate: addDays(planStart, 97), focus: "比赛配速专项训练" },
        { name: "减量期", startDate: addDays(planStart, 98), endDate: raceDate, focus: "跑量下调 40–60%,保留强度" },
      ];
      const meta = {
        name: "示例 · 半马 16 周周期计划", goalRaceId: "demo-race-1", startDate: planStart, endDate: raceDate,
        periods, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
      };
      const schedule = [
        { wd: 1, type: "run", title: "轻松跑", pace: 345, dist: 8 },
        { wd: 2, type: "run", title: "间歇 6×800m", pace: 272, dist: 9, quality: true },
        { wd: 3, type: "run", title: "轻松跑", pace: 350, dist: 10 },
        { wd: 4, type: "run", title: "节奏跑", pace: 292, dist: 10, quality: true },
        { wd: 5, type: "strength", title: "力量训练 45 分钟", dist: 0 },
        { wd: 6, type: "run", title: "轻松跑", pace: 350, dist: 8 },
        { wd: 7, type: "run", title: "长距离跑", pace: 328, long: true },
      ];
      const longDistOf = (week) => {
        if (week >= 16) return 10;
        if (week >= 15) return 16;
        if (week >= 14) return 22;
        if (week >= 13) return 24;
        if (week >= 12) return 26;
        return Math.min(30, 14 + week * 1.1);
      };
      const weathers = ["晴 22°C", "多云 18°C 微风", "小雨 16°C", "晴 26°C", "阴 20°C 有风", "晴 15°C"];
      const workouts = [];
      const sessions = [];
      const longRunDates = [];
      let n = 1;
      const nowIso = new Date().toISOString();
      for (let week = 1; week <= 16; week++) {
        const taper = week >= 15;
        for (const s of schedule) {
          const date = addDays(planStart, (week - 1) * 7 + s.wd - 1);
          const period = week <= 5 ? "基础期" : week <= 11 ? "强度期" : week <= 14 ? "巅峰期" : "减量期";
          const dist = s.long ? longDistOf(week) : s.dist * (taper && !s.quality ? 0.7 : 1);
          const session = {
            id: `demo-ps-${date}`,
            date,
            week,
            period,
            type: s.type,
            title: s.title + (s.long ? ` ${Math.round(dist)}km` : ""),
            targetPaceSecPerKm: s.pace - 8,
            targetPaceMaxSecPerKm: s.pace + 8,
            targetHrZoneMin: s.quality ? 3 : 2,
            targetHrZoneMax: s.quality ? 4 : 2,
            targetDistanceKm: s.type === "run" ? Number(dist.toFixed(1)) : null,
            targetDurationSec: s.type === "strength" ? 2700 : null,
            description: s.quality ? "先热身 2km,主课按目标配速完成,收尾放松 1.5km。" : "保持有氧心率,配速以轻松对话为准。",
            status: "planned",
            workoutId: null,
            notes: null,
          };
          if (date <= today) {
            const missed = rand() < 0.07 && !s.quality;
            if (missed) {
              session.status = "missed";
            } else if (s.type === "strength") {
              session.status = "completed";
            } else {
              const actualPace = s.pace * (1 + rnd(-0.025, 0.025));
              const workout = {
                id: `demo-w-${n++}`,
                date,
                type: s.type,
                title: s.title,
                distanceKm: Number(dist.toFixed(1)),
                durationSec: Math.round(dist * actualPace),
                avgPaceSecPerKm: Number(actualPace.toFixed(1)),
                avgHr: Math.round((s.quality ? 158 : 141) + rnd(-4, 4)),
                maxHr: Math.round((s.quality ? 176 : 158) + rnd(0, 5)),
                rpe: Math.round(clamp(s.quality ? 7 + rnd(-0.5, 1.5) : 3 + rnd(0, 3), 2, 9)),
                weather: weathers[Math.floor(rnd(0, weathers.length))],
                notes: s.long ? "补给:每小时一根能量胶 + 500ml 电解质水。" : null,
                source: "garmin",
                garminActivityId: `demo-${date}`,
                raceId: null,
                createdAt: nowIso,
                updatedAt: nowIso,
              };
              workouts.push(workout);
              session.status = "completed";
              session.workoutId = workout.id;
              if (s.long) longRunDates.push(date);
            }
          }
          sessions.push(session);
        }
      }
      const longAfter = new Set(longRunDates.map((d) => addDays(d, 1)));
      const health = [];
      for (let i = 59; i >= 0; i--) {
        const date = addDays(today, -i);
        const hard = longAfter.has(date);
        const sleepHours = Number(clamp(rnd(6.3, 8.1) - (hard ? 0.9 : 0), 4.5, 9.2).toFixed(1));
        health.push({
          date,
          sleepHours,
          sleepScore: Math.round(clamp(sleepHours * 12 - 12 + rnd(-7, 7), 38, 96)),
          hrv: Math.round(clamp(rnd(54, 76) - (hard ? 14 : 0), 28, 95)),
          restingHr: Math.round(clamp(rnd(50, 57) + (hard ? 5 : 0), 44, 70)),
          stress: Math.round(clamp(rnd(20, 48) + (hard ? 12 : 0), 8, 85)),
          bodyBattery: Math.round(clamp(rnd(58, 96) - (hard ? 18 : 0), 20, 100)),
          spo2: Math.round(clamp(rnd(95.5, 99.5), 92, 100)),
          steps: Math.round(rnd(6500, 16000)),
          weightKg: Number((64.6 + rnd(-0.4, 0.3)).toFixed(1)),
          hydrationMl: Math.round(rnd(1400, 2600) / 100) * 100,
          notes: null,
          updatedAt: nowIso,
        });
      }
      const halfSplits = [];
      let cum = 0;
      for (let k = 1; k <= 21; k++) {
        const pace = 301 - Math.min(8, (k - 1) * 0.6) + rnd(-1.5, 1.5);
        const split = k === 21 ? 6300 - cum : pace;
        cum += split;
        halfSplits.push({ km: k, splitSec: Number(split.toFixed(1)), paceSecPerKm: Number(pace.toFixed(1)) });
      }
      const pastSplits = [];
      const pastDevs = [-6, -4, -2, 0, 1, 2, 3, 2, 1, 3];
      for (let k = 1; k <= 10; k++) {
        const pace = 291.3 + pastDevs[k - 1];
        pastSplits.push({ km: k, splitSec: Number(pace.toFixed(1)), paceSecPerKm: Number(pace.toFixed(1)) });
      }
      const races = [
        {
          id: "demo-race-1", name: "示例 · 城市半程马拉松", date: raceDate, distance: "half", distanceKm: 21.0975,
          targetTimeSec: 6300, actualTimeSec: null, splits: halfSplits,
          notes: "目标 1:45:00。策略:前 10K 压住 5:05/km,后半程渐进到 4:55/km,负分段完成。",
          workoutIds: [], createdAt: nowIso, updatedAt: nowIso,
        },
        {
          id: "demo-race-0", name: "示例 · 春季 10K 路跑赛", date: addDays(planStart, -7), distance: "10k", distanceKm: 10,
          targetTimeSec: 2950, actualTimeSec: 2913, splits: pastSplits,
          notes: "PB!前 5K 14:45,后 5K 14:28,负分段。",
          workoutIds: [], createdAt: nowIso, updatedAt: nowIso,
        },
      ];
      return { meta, sessions, workouts, health, races };
    }

    /* ───────────────────────────── shared components ────────────────────────── */

    function Card({ title, sub, children, style }) {
      return h("div", { className: "mc-card", style },
        h("h3", null, title, sub ? h("span", { className: "mc-card-sub" }, sub) : null),
        children,
      );
    }

    function Seg({ options, value, onChange }) {
      return h("div", { className: "mc-seg" },
        options.map((o) => h("button", {
          key: o.value, className: value === o.value ? "active" : "",
          onClick: () => onChange(o.value),
        }, o.label)),
      );
    }

    function Kpi({ label, value, sub, color }) {
      return h("div", { className: "mc-kpi" },
        h("div", { className: "mc-kpi-label" }, label),
        h("div", { className: "mc-kpi-value", style: color ? { color } : undefined }, value),
        sub ? h("div", { className: "mc-kpi-sub" }, sub) : null,
      );
    }

    function RpeDots({ rpe }) {
      const n = rpe == null ? 0 : clamp(Math.round(rpe), 0, 10);
      const color = n <= 3 ? C.green : n <= 6 ? C.amber : C.red;
      return h("span", { className: "mc-rpe" },
        Array.from({ length: 10 }, (_, i) => h("span", {
          key: i, className: "mc-rpe-dot",
          style: { background: i < n ? color : "var(--dsw-alias-bg-layer-2)" },
        })),
      );
    }

    function TypeBadge({ type }) {
      return h("span", { className: "mc-type-badge", style: { background: `${TYPE_COLOR(type)}22`, color: TYPE_COLOR(type) } }, TYPE_LABEL(type));
    }

    function WorkoutRow({ w, onClick }) {
      return h("tr", { className: "mc-row", onClick: () => onClick(w) },
        h("td", null, shortLabel(w.date)),
        h("td", null, h(TypeBadge, { type: w.type })),
        h("td", { className: "mc-row-title" }, w.title ?? "—"),
        h("td", null, w.distanceKm != null ? fmtKm(w.distanceKm) : "—"),
        h("td", null, fmtDur(w.durationSec)),
        h("td", null, fmtPace(w.avgPaceSecPerKm)),
        h("td", null, w.avgHr != null ? `${Math.round(w.avgHr)}` : "—"),
        h("td", null, h(RpeDots, { rpe: w.rpe })),
        h("td", { className: "mc-row-weather" }, w.weather ?? "—"),
      );
    }

    function WorkoutsTable({ workouts, onSelect }) {
      if (!workouts.length) return h("div", { className: "mc-empty" }, t("workoutsEmpty"));
      return h("div", { className: "mc-table-wrap" },
        h("table", { className: "mc-table" },
          h("thead", null,
            h("tr", null,
              h("th", null, t("date")), h("th", null, t("type")), h("th", null, ""),
              h("th", null, t("distance")), h("th", null, t("duration")), h("th", null, t("pace")),
              h("th", null, t("heartRate")), h("th", null, t("rpe")), h("th", null, t("weather")),
            )),
          h("tbody", null, workouts.map((w) => h(WorkoutRow, { key: w.id, w, onClick: onSelect }))),
        ),
      );
    }

    /* ─────────────────────────────── overview tab ───────────────────────────── */

    const HEALTH_METRICS = [
      { key: "hrv", label: () => t("metricHrv"), color: C.violet, fmt: (v) => `${Math.round(v)} ms` },
      { key: "restingHr", label: () => t("metricRestingHr"), color: C.cyan, fmt: (v) => `${Math.round(v)} bpm` },
      { key: "sleepScore", label: () => t("metricSleep"), color: C.amber, fmt: (v) => `${Math.round(v)}` },
      { key: "stress", label: () => t("metricStress"), color: C.red, fmt: (v) => `${Math.round(v)}` },
      { key: "bodyBattery", label: () => t("metricBattery"), color: C.green, fmt: (v) => `${Math.round(v)}` },
    ];

    function OverviewTab({ data, range, t, onRefresh, onRange, isDemo }) {
      const o = data.overview;
      const today = o.today ?? todayStr();
      const from = addDays(today, -(range - 1));
      const allWorkouts = data.workouts ?? [];
      const workouts = allWorkouts
        .filter((w) => w.date >= from && w.date <= today)
        .slice()
        .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
      const runs = workouts
        .filter((w) => w.type === "run" && typeof w.avgPaceSecPerKm === "number" && Number.isFinite(w.avgPaceSecPerKm))
        .slice()
        .sort((a, b) => (a.date < b.date ? -1 : 1));
      const paces = runs.map((w) => w.avgPaceSecPerKm);
      const avgPace = paces.length ? Math.round(paces.reduce((a, b) => a + b, 0) / paces.length) : null;
      const upcomingEnd = addDays(today, range - 1);
      const upcomingSessions = (data.plan?.sessions ?? [])
        .filter((s) => s && s.date >= today && s.date <= upcomingEnd && s.status !== "completed" && s.status !== "skipped" && !s.workoutId)
        .slice()
        .sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
      const healthRows = (data.health ?? [])
        .filter((r) => r.date >= from && r.date <= today)
        .slice()
        .sort((a, b) => (a.date < b.date ? -1 : 1));
      const latest = healthRows[healthRows.length - 1] ?? o.latestHealth ?? null;
      const daily = [];
      for (let i = range - 1; i >= 0; i--) daily.push({ date: addDays(today, -i), km: 0, min: 0 });
      const byDate = new Map(daily.map((d) => [d.date, d]));
      for (const w of workouts) {
        const d = byDate.get(w.date);
        if (!d) continue;
        d.km += w.distanceKm ?? 0;
        d.min += Math.round((w.durationSec ?? 0) / 60);
      }
      for (const d of daily) d.km = Math.round(d.km * 10) / 10;
      const typeMap = new Map();
      for (const w of workouts) {
        const entry = typeMap.get(w.type) ?? { type: w.type, value: 0, count: 0 };
        entry.value += Math.round((w.durationSec ?? 0) / 60);
        entry.count += 1;
        typeMap.set(w.type, entry);
      }
      const typeItems = [...typeMap.values()].filter((it) => it.value > 0).sort((a, b) => b.value - a.value);
      const readinessSource = Array.isArray(o.readinessHistory)
        ? o.readinessHistory
        : buildReadinessHistory(data.health ?? [], from, today);
      const readinessHistory = readinessSource
        .filter((r) => r && r.date >= from && r.date <= today && typeof r.score === "number" && Number.isFinite(r.score))
        .slice()
        .sort((a, b) => (a.date < b.date ? -1 : 1));
      const readinessColor = o.readiness?.score == null ? "var(--dsw-alias-label-secondary)"
        : o.readiness.score >= 65 ? "var(--dsw-alias-state-success-primary)"
        : o.readiness.score >= 45 ? "var(--dsw-alias-state-warn-primary)"
        : "var(--dsw-alias-state-error-primary)";
      const syncAt = typeof o.lastSync === "string" && o.lastSync ? o.lastSync : null;
      const syncText = isDemo ? t("demoData") : syncAt ? `${t("syncBadge")} · ${syncAt}` : t("syncUnknown");
      const weekly = weeklyWindow(allWorkouts, today);
      const km = workouts.reduce((s, w) => s + (w.distanceKm ?? 0), 0);
      const minutes = workouts.reduce((s, w) => s + Math.round((w.durationSec ?? 0) / 60), 0);
      return h("div", { className: "mc-dash" },
        h("div", { className: "mc-dash-header" },
          h("div", null,
            h("h1", { className: "mc-dash-title" }, t("dashTitle")),
            h("div", { className: "mc-dash-meta" }, `${t("dashMeta").replace("{days}", String(o.counts?.health ?? healthRows.length)).replace("{workouts}", String(o.counts?.workouts ?? allWorkouts.length))} · ${t("rangeWindow").replace("{from}", from).replace("{to}", today)}`),
          ),
          h("div", { className: "mc-dash-actions" },
            h("button", { className: `mc-sync-badge${!isDemo && !syncAt ? " warn" : ""}`, onClick: onRefresh, title: t("clickRefresh") }, syncText),
            h(Seg, {
              options: [{ value: 14, label: t("range14") }, { value: 30, label: t("range30") }, { value: 90, label: t("range90") }],
              value: range, onChange: onRange,
            }),
          ),
        ),
        h("div", { className: "mc-dash-kpis" },
          h(DashKpi, { label: t("kpiReadinessToday"), value: o.readiness?.score ?? "—", sub: o.readiness?.label ?? t("noData"), color: readinessColor }),
          h(DashKpi, {
            label: t("kpiRangeVolume").replace("{n}", String(range)),
            value: h("span", null, `${Math.round(km * 10) / 10}`, h("span", { className: "mc-dash-unit" }, " km")),
            sub: t("kpiMinutes").replace("{n}", String(minutes)),
          }),
          h(DashKpi, { label: t("kpiRunCount"), value: String(runs.length), sub: t("kpiLastNDays").replace("{n}", String(range)) }),
          h(DashKpi, { label: t("kpiAvgPace"), value: avgPace ? fmtPace(avgPace) : "—", sub: t("kpiPaceSub") }),
          h(DashKpi, {
            label: t("kpiBatteryToday"),
            value: latest?.bodyBattery != null ? String(Math.round(latest.bodyBattery)) : "—",
            sub: latest?.stress != null ? t("kpiStress").replace("{n}", String(Math.round(latest.stress))) : t("noData"),
          }),
        ),
        h("div", { className: "mc-dash-grid" },
          h("div", { className: "mc-dash-card" },
            h("h2", null, t("chartDailyVolume"), h("span", null, t("chartDailyVolumeSub"))),
            h(ChartLegend, { items: [{ key: "km", label: `${t("distance")} · km`, color: C.blue }, { key: "min", label: `${t("duration")} · ${t("min")}`, color: C.green }] }),
            h(VolumeChart, { daily, range }),
          ),
          h("div", { className: "mc-dash-card" },
            h("h2", null, t("chartUpcoming"), h("span", null, t("upcomingSub").replace("{n}", String(range)).replace("{c}", String(upcomingSessions.length)))),
            h(UpcomingSessions, { sessions: upcomingSessions, range, t, today }),
          ),
        ),
        h("div", { className: "mc-dash-grid" },
          h("div", { className: "mc-dash-card" },
            h("h2", null, t("chartSleepHrv")),
            h(ChartLegend, { items: [{ key: "sleep", label: t("metricSleep"), color: C.amber }, { key: "hrv", label: t("metricHrv"), color: C.violet }] }),
            h(TwinLineChart, {
              data: o.trends ?? [], height: 215,
              metrics: [
                { key: "sleepScore", label: t("metricSleep"), color: C.amber, axis: "left", domain: [40, 100], fmt: (v) => `${Math.round(v)}` },
                { key: "hrv", label: t("metricHrv"), color: C.violet, axis: "right", domain: [40, 100], fmt: (v) => `${Math.round(v)} ms` },
              ],
            }),
          ),
          h("div", { className: "mc-dash-card" },
            h("h2", null, t("chartRhr")),
            h(ChartLegend, { items: [{ key: "rhr", label: t("metricRestingHr"), color: C.cyan }, { key: "stress", label: t("metricStress"), color: C.red }, { key: "bb", label: t("metricBattery"), color: C.green }] }),
            h(TwinLineChart, {
              data: o.trends ?? [], height: 215,
              metrics: [
                { key: "restingHr", label: t("metricRestingHr"), color: C.cyan, axis: "left", domain: [40, 60], fmt: (v) => `${Math.round(v)} bpm` },
                { key: "stress", label: t("metricStress"), color: C.red, axis: "right", domain: [0, 100], fmt: (v) => `${Math.round(v)}` },
                { key: "bodyBattery", label: t("metricBattery"), color: C.green, axis: "right", domain: [0, 100], fmt: (v) => `${Math.round(v)}` },
              ],
            }),
          ),
        ),
        h("div", { className: "mc-dash-grid" },
          h("div", { className: "mc-dash-card" },
            h("h2", null, t("chartComposition"), h("span", null, t("chartCompositionSub"))),
            h(Donut, { items: typeItems, t }),
          ),
          h("div", { className: "mc-dash-card" },
            h("h2", null, t("chartReadinessTrend"), h("span", null, t("readinessTrendSub"))),
            h(ReadinessTrendChart, { history: readinessHistory, t }),
          ),
        ),
        h("div", { className: "mc-dash-grid" },
          h("div", { className: "mc-dash-card mc-dash-full" },
            h("h2", null, t("chartWeeklyVolume"), h("span", null, t("weeklySub").replace("{avg}", weekly.avg6.toFixed(1)))),
            h(WeeklyVolumeChart, { workouts: allWorkouts, today, t }),
          ),
        ),
        h("div", { className: "mc-dash-grid" },
          h("div", { className: "mc-dash-card mc-dash-full" },
            h("h2", null, t("chartPlan")),
            h(DashboardPlan, { data, range, t, today }),
          ),
        ),
      );
    }

    /* ────────────────────────────── workouts tab ────────────────────────────── */

    function WorkoutsTab({ data, t }) {
      const workouts = data.workouts ?? [];
      const [selected, setSelected] = useState(null);
      const weeks = useMemo(() => {
        const today = todayStr();
        const start = addDays(weekStartOf(today), -19 * 7);
        const byDate = new Map(workouts.map((w) => [w.date, w]));
        const out = [];
        let ws = start;
        while (ws <= today) {
          const days = Array.from({ length: 7 }, (_, i) => {
            const date = addDays(ws, i);
            const w = byDate.get(date);
            return { date, value: w ? Math.round((w.durationSec ?? 0) / 60) : 0, workout: w ?? null };
          });
          out.push({ weekStart: ws, days });
          ws = addDays(ws, 7);
        }
        return out;
      }, [workouts]);
      const heatValue = (date) => {
        const day = weeks.flatMap((w) => w.days).find((d) => d.date === date);
        if (!day || !day.workout) return "—";
        return `${fmtDur(day.workout.durationSec)} · ${fmtKm(day.workout.distanceKm)} · ${day.workout.title ?? ""}`;
      };
      const runs = workouts.filter((w) => w.type === "run" && typeof w.avgPaceSecPerKm === "number").slice().reverse();
      const paceData = runs.map((w) => ({ x: w.date, pace: w.avgPaceSecPerKm }));
      const paces = runs.map((w) => w.avgPaceSecPerKm);
      const paceDomain = paces.length ? [Math.min(...paces) * 0.96, Math.max(...paces) * 1.04] : undefined;
      const sel = workouts.find((w) => w.id === selected) ?? null;
      return h("div", null,
        h(Card, { title: t("trainingHeatmap"), sub: t("min") },
          h(Heatmap, { weeks, valueLabel: heatValue }),
        ),
        h(Card, { title: t("paceTrend"), sub: t("typeRun") },
          h(LineChart, {
            data: paceData, metrics: [{ key: "pace", label: t("pace"), color: C.blue }],
            height: 200, fmt: (v) => fmtPace(v), yDomain: paceDomain,
          }),
        ),
        h(Card, { title: t("allWorkouts") },
          h(WorkoutsTable, { workouts, onSelect: (w) => setSelected(w.id) }),
        ),
        sel ? h(WorkoutDetail, { w: sel, onClose: () => setSelected(null), t }) : null,
      );
    }

    function WorkoutDetail({ w, onClose, t }) {
      return h("div", { className: "mc-detail" },
        h("div", { className: "mc-detail-head" },
          h("b", null, `${shortLabel(w.date)} · ${w.title ?? TYPE_LABEL(w.type)}`),
          h("button", { className: "mc-btn", onClick: onClose }, t("close")),
        ),
        h("div", { className: "mc-detail-grid" },
          h(DetailItem, { label: t("type"), value: TYPE_LABEL(w.type) }),
          h(DetailItem, { label: t("distance"), value: fmtKm(w.distanceKm) }),
          h(DetailItem, { label: t("duration"), value: fmtDur(w.durationSec) }),
          h(DetailItem, { label: t("pace"), value: fmtPace(w.avgPaceSecPerKm) }),
          h(DetailItem, { label: t("heartRate"), value: w.avgHr != null ? `${Math.round(w.avgHr)} / ${w.maxHr != null ? Math.round(w.maxHr) : "—"}` : "—" }),
          h(DetailItem, { label: t("rpe"), value: w.rpe != null ? `${w.rpe} / 10` : "—" }),
          h(DetailItem, { label: t("weather"), value: w.weather ?? "—" }),
          h(DetailItem, { label: t("source"), value: w.source ?? "—" }),
        ),
        w.notes ? h("p", { className: "mc-notes" }, w.notes) : null,
      );
    }
    function DetailItem({ label, value }) {
      return h("div", { className: "mc-detail-item" },
        h("span", null, label),
        h("b", null, value),
      );
    }

    /* ──────────────────────────────── plan tab ──────────────────────────────── */

    function PlanTab({ data, t }) {
      const plan = data.plan;
      const sessions = plan?.sessions ?? [];
      const meta = plan?.meta ?? {};
      const races = data.races ?? [];
      const workouts = data.workouts ?? [];
      const [selDate, setSelDate] = useState(null);
      const today = todayStr();
      const grid = useMemo(() => {
        const start = meta.startDate || (sessions[0] && sessions[0].date) || weekStartOf(today);
        const end = meta.endDate || addDays(start, 112);
        const byDate = new Map(sessions.map((s) => [s.date, s]));
        const weeks = [];
        let ws = weekStartOf(start);
        while (ws <= end && weeks.length < 30) {
          const days = Array.from({ length: 7 }, (_, i) => {
            const date = addDays(ws, i);
            return { date, session: byDate.get(date) ?? null };
          });
          weeks.push({ weekStart: ws, days });
          ws = addDays(ws, 7);
        }
        return weeks;
      }, [meta, sessions, today]);
      const past = sessions.filter((s) => s.date <= today);
      const done = past.filter((s) => s.status === "completed" || s.workoutId).length;
      const missed = past.filter((s) => s.date < today && s.status !== "completed" && !s.workoutId && s.status !== "skipped").length;
      const skipped = past.filter((s) => s.status === "skipped").length;
      const goalRace = races.find((r) => r.id === meta.goalRaceId) ?? null;
      const sel = sessions.find((s) => s.date === selDate) ?? null;
      const selWorkout = sel?.workoutId ? workouts.find((w) => w.id === sel.workoutId) : null;
      if (!sessions.length) return h("div", { className: "mc-empty" }, t("planEmpty"));
      return h("div", null,
        h("div", { className: "mc-grid-2" },
          h(Card, { title: t("planName"), sub: meta.name ?? "" },
            h("div", { className: "mc-periods" },
              (meta.periods ?? []).map((p) => h("div", { key: p.name, className: "mc-period", style: { borderColor: periodColor(p.name) } },
                h("b", null, p.name),
                h("span", null, p.startDate && p.endDate ? `${shortLabel(p.startDate)} – ${shortLabel(p.endDate)}` : ""),
                p.focus ? h("em", null, p.focus) : null,
              )),
            ),
            h("div", { className: "mc-compliance" },
              h("span", { className: "mc-compl-done" }, `${t("completed")} ${done}`),
              h("span", { className: "mc-compl-missed" }, `${t("missed")} ${missed}`),
              h("span", { className: "mc-compl-skipped" }, `${t("skipped")} ${skipped}`),
              past.length ? h("b", null, `${Math.round((done / past.length) * 100)}%`) : null,
            ),
          ),
          h(Card, { title: t("goalRace") },
            goalRace
              ? h("div", { className: "mc-goal-race" },
                  h("div", { className: "mc-goal-name" }, goalRace.name),
                  h("div", { className: "mc-goal-row" },
                    h("span", null, shortLabel(goalRace.date)),
                    goalRace.date >= today
                      ? h("b", null, `${diffDays(goalRace.date, today)} ${t("daysWord")}`)
                      : null,
                  ),
                  goalRace.targetTimeSec ? h("div", { className: "mc-goal-row" }, `${t("targetTime")}: ${fmtDur(goalRace.targetTimeSec)} · ${fmtPace(goalRace.targetTimeSec / (goalRace.distanceKm || 1))} ${t("perKm")}`) : null,
                )
              : h("div", { className: "mc-empty" }, t("noUpcomingRace")),
          ),
        ),
        h(Card, { title: t("tabPlan"), sub: `${grid.length} ${t("weekLabel").replace("{n}", "")} · ${t("todayWord")}: ${shortLabel(today)}` },
          h("div", { className: "mc-plan-grid" },
            h("div", { className: "mc-plan-grid-week-head" }, ""),
            Array.from({ length: 7 }, (_, i) => h("div", { key: `wh${i}`, className: "mc-plan-grid-day-head" }, `${t(`wd${(i + 1) % 7}`)}`)),
            grid.map((w) => [
              h("div", { key: `w${w.weekStart}`, className: "mc-plan-grid-week" }, `${shortLabel(w.weekStart)}`),
              w.days.map((day) => h(PlanCell, {
                key: day.date, day, today,
                selected: selDate === day.date,
                onSelect: () => setSelDate(selDate === day.date ? null : day.date),
              })),
            ]),
          ),
        ),
        sel ? h(PlanSessionDetail, { s: sel, workout: selWorkout, t, onClose: () => setSelDate(null) }) : null,
      );
    }

    function PlanCell({ day, selected, onSelect, today }) {
      const s = day.session;
      if (!s) return h("div", { className: "mc-plan-cell empty" }, h("span", { className: "mc-plan-cell-day" }, day.date.slice(8)));
      const done = s.status === "completed" || s.workoutId;
      const missed = s.status === "missed" || (!done && s.status !== "skipped" && day.date < today);
      const cls = `mc-plan-cell${done ? " done" : ""}${missed ? " missed" : ""}${day.date === today ? " today" : ""}${selected ? " selected" : ""}`;
      return h("button", {
        className: cls, style: { borderColor: periodColor(s.period) }, onClick: onSelect,
        title: s.title ?? "",
      },
        h("span", { className: "mc-plan-cell-day" }, day.date.slice(8)),
        h("span", { className: "mc-plan-cell-type" }, TYPE_SHORT(s.type)),
        h("span", { className: "mc-plan-cell-dist" }, s.targetDistanceKm ? fmtKmShort(s.targetDistanceKm) : ""),
        h("span", { className: "mc-plan-cell-mark" }, done ? "✓" : missed ? "✕" : ""),
      );
    }

    function PlanSessionDetail({ s, workout, t, onClose }) {
      const paceRange = s.targetPaceSecPerKm != null
        ? `${fmtPace(s.targetPaceSecPerKm)}${s.targetPaceMaxSecPerKm != null ? ` – ${fmtPace(s.targetPaceMaxSecPerKm)}` : ""} ${t("perKm")}`
        : "—";
      const hrRange = s.targetHrZoneMin != null
        ? `${t("zone")}${s.targetHrZoneMin}${s.targetHrZoneMax != null ? `–${s.targetHrZoneMax}` : ""}`
        : "—";
      return h("div", { className: "mc-detail" },
        h("div", { className: "mc-detail-head" },
          h("b", null, `${shortLabel(s.date)} · ${s.title ?? TYPE_LABEL(s.type)}`),
          h("button", { className: "mc-btn", onClick: onClose }, t("close")),
        ),
        h("div", { className: "mc-detail-grid" },
          h(DetailItem, { label: t("weekLabel").replace("{n}", String(s.week ?? "—")), value: s.period ?? "—" }),
          h(DetailItem, { label: t("targetPace"), value: paceRange }),
          h(DetailItem, { label: t("targetHr"), value: hrRange }),
          h(DetailItem, { label: t("targetDistance"), value: s.targetDistanceKm != null ? fmtKm(s.targetDistanceKm) : "—" }),
          h(DetailItem, { label: t("targetDuration"), value: s.targetDurationSec != null ? fmtDur(s.targetDurationSec) : "—" }),
          h(DetailItem, {
            label: t("completed"),
            value: s.status === "completed" || s.workoutId ? "✓" : s.status === "missed" ? "✕" : s.status === "skipped" ? "—" : t("planned"),
          }),
        ),
        s.description ? h("p", { className: "mc-notes" }, s.description) : null,
        workout ? h("div", { className: "mc-linked" },
          h("span", null, `${t("linkedWorkout")}:`),
          h("b", null, `${fmtKm(workout.distanceKm)} · ${fmtDur(workout.durationSec)} · ${fmtPace(workout.avgPaceSecPerKm)} ${t("perKm")}`),
        ) : null,
      );
    }

    /* ─────────────────────────────── races tab ──────────────────────────────── */

    function RacesTab({ data, t }) {
      const races = data.races ?? [];
      const today = todayStr();
      if (!races.length) return h("div", { className: "mc-empty" }, t("noData"));
      return h("div", null,
        races.map((r) => {
          const upcoming = r.date >= today;
          const avgPace = r.actualTimeSec && r.distanceKm ? r.actualTimeSec / r.distanceKm : r.targetTimeSec && r.distanceKm ? r.targetTimeSec / r.distanceKm : null;
          const best = r.splits?.length ? Math.min(...r.splits.map((s) => s.paceSecPerKm)) : null;
          const worst = r.splits?.length ? Math.max(...r.splits.map((s) => s.paceSecPerKm)) : null;
          return h(Card, {
            key: r.id,
            title: r.name,
            sub: `${shortLabel(r.date)} · ${r.distance === "full" ? "42.195 km" : r.distance === "half" ? "21.0975 km" : r.distanceKm ? fmtKm(r.distanceKm) : r.distance}`,
          },
            h("div", { className: "mc-race-head" },
              upcoming
                ? h("div", { className: "mc-countdown" },
                    h("b", null, String(diffDays(r.date, today))),
                    h("span", null, t("daysWord")),
                  )
                : null,
              h("div", { className: "mc-race-times" },
                h("div", null, h("span", null, t("targetTime")), h("b", null, fmtDur(r.targetTimeSec))),
                r.actualTimeSec ? h("div", null, h("span", null, t("actualTime")), h("b", { style: { color: "var(--dsw-alias-state-success-primary)" } }, fmtDur(r.actualTimeSec))) : null,
                avgPace ? h("div", null, h("span", null, t("avgPace")), h("b", null, `${fmtPace(avgPace)} ${t("perKm")}`)) : null,
              ),
            ),
            r.notes ? h("p", { className: "mc-notes" }, r.notes) : null,
            r.splits?.length && r.actualTimeSec ? h("div", null,
              h("div", { className: "mc-split-stats" },
                best != null ? h("span", { style: { color: "var(--dsw-alias-state-success-primary)" } }, `${t("bestSplit")} ${fmtPace(best)}`) : null,
                worst != null ? h("span", { style: { color: "var(--dsw-alias-state-error-primary)" } }, `${t("worstSplit")} ${fmtPace(worst)}`) : null,
              ),
              h(SplitBars, { splits: r.splits, avg: r.actualTimeSec / (r.distanceKm || 1), fmt: (s) => `${fmtDur(s.splitSec)} · ${fmtPace(s.paceSecPerKm)} ${t("perKm")}` }),
            ) : null,
          );
        }),
      );
    }

    /* ─────────────────────────────── panel root ─────────────────────────────── */

    function useCoachData(range, stamp) {
      const [data, setData] = useState(null);
      const [loading, setLoading] = useState(true);
      const [error, setError] = useState(null);
      useEffect(() => {
        let cancelled = false;
        setLoading(true);
        (async () => {
          try {
            const get = async (p) => {
              const res = await fetch(`/api/marathon-coach${p}`, { cache: "no-store" });
              if (!res.ok) throw new Error(`HTTP ${res.status}`);
              return res.json();
            };
            const [overview, workouts, health, plan, races] = await Promise.all([
              get(`/overview?days=${range}`),
              get("/workouts"),
              get(`/health?days=${Math.max(range, 90)}`),
              get("/plan"),
              get("/races"),
            ]);
            if (!cancelled) {
              setData({
                overview,
                workouts: workouts.items ?? [],
                health: health.items ?? [],
                plan: plan ?? { meta: {}, sessions: [] },
                races: races.items ?? [],
              });
              setError(null);
            }
          } catch (e) {
            if (!cancelled) setError(String((e && e.message) || e));
          } finally {
            if (!cancelled) setLoading(false);
          }
        })();
        return () => { cancelled = true; };
      }, [range, stamp]);
      return { data, loading, error };
    }

    const TABS = [
      { id: "overview", label: () => t("tabOverview") },
      { id: "workouts", label: () => t("tabWorkouts") },
      { id: "plan", label: () => t("tabPlan") },
      { id: "races", label: () => t("tabRaces") },
    ];

    function MarathonCoachPanel(props) {
      const [tab, setTab] = useState("overview");
      const [range, setRange] = useState(14);
      const [stamp, setStamp] = useState(0);
      const { data, loading, error } = useCoachData(range, stamp);
      const demo = useMemo(() => demoDataset(), []);
      const isEmpty = !!data
        && !data.workouts.length && !data.health.length
        && !data.plan.sessions.length && !data.races.length
        && !(data.plan.meta?.periods?.length);
      const effective = data && isEmpty
        ? { ...demo, plan: { meta: demo.meta, sessions: demo.sessions }, overview: computeDemoOverview(demo, range) }
        : data;
      const refresh = () => setStamp((s) => s + 1);
      return h("div", { className: "mc-root" },
        h("style", { dangerouslySetInnerHTML: { __html: CSS } }),
        h("div", { className: "mc-tabs" },
          TABS.map((tb) => h("button", {
            key: tb.id, className: `mc-tab${tab === tb.id ? " active" : ""}`,
            onClick: () => setTab(tb.id),
          }, tb.label())),
        ),
        data && isEmpty ? h("div", { className: "mc-banner" }, t("demoBanner")) : null,
        loading && !data ? h("div", { className: "mc-empty" }, t("loading")) : null,
        error && !data ? h("div", { className: "mc-error" },
          h("span", null, `${t("loadFailed")}: ${error}`),
          h("button", { className: "mc-btn", onClick: refresh }, t("retry")),
        ) : null,
        effective ? (
          tab === "overview" ? h(OverviewTab, { data: effective, range, t, onRefresh: refresh, onRange: setRange, isDemo: !!(data && isEmpty) }) :
          tab === "workouts" ? h(WorkoutsTab, { data: effective, t }) :
          tab === "plan" ? h(PlanTab, { data: effective, t }) :
          h(RacesTab, { data: effective, t })
        ) : null,
      );
    }

    function computeDemoOverview(demo, range) {
      const today = todayStr();
      const from = addDays(today, -range + 1);
      const workouts = demo.workouts ?? [];
      const recent = workouts.filter((w) => w.date >= from && w.date <= today);
      const totals = recent.reduce((acc, w) => ({
        km: acc.km + (w.distanceKm ?? 0),
        minutes: acc.minutes + Math.round((w.durationSec ?? 0) / 60),
        count: acc.count + 1,
      }), { km: 0, minutes: 0, count: 0 });
      const weekly = new Map();
      for (const w of workouts) {
        const monday = weekStartOf(w.date);
        const b = weekly.get(monday) ?? { weekStart: monday, km: 0, minutes: 0, count: 0 };
        b.km += w.distanceKm ?? 0;
        b.minutes += Math.round((w.durationSec ?? 0) / 60);
        b.count += 1;
        weekly.set(monday, b);
      }
      const healthRows = (demo.health ?? []).slice().sort((a, b) => (a.date < b.date ? -1 : 1));
      const trends = healthRows.filter((r) => r.date >= from).map((r) => ({
        date: r.date, hrv: r.hrv, restingHr: r.restingHr, sleepScore: r.sleepScore, stress: r.stress, bodyBattery: r.bodyBattery, spo2: r.spo2,
      }));
      const readinessHistory = buildReadinessHistory(healthRows, from, today);
      const sessions = demo.sessions ?? [];
      const past = sessions.filter((s) => s.date <= today);
      const completed = past.filter((s) => s.status === "completed" || s.workoutId).length;
      const missed = past.filter((s) => s.date < today && s.status !== "completed" && !s.workoutId && s.status !== "skipped").length;
      const skipped = past.filter((s) => s.status === "skipped").length;
      const latest = healthRows[healthRows.length - 1] ?? null;
      const races = demo.races ?? [];
      const upcomingRace = races.find((r) => r.date >= today) ?? null;
      return {
        generatedAt: new Date().toISOString(), today, days: range, totals,
        weekly: [...weekly.values()].sort((a, b) => (a.weekStart < b.weekStart ? -1 : 1)),
        trends,
        readiness: readinessAt(healthRows, healthRows.length - 1),
        readinessHistory,
        planCompliance: { total: past.length, completed, missed, skipped, percent: past.length ? Math.round((completed / past.length) * 100) : null },
        upcomingRace,
        latestHealth: latest,
        recentWorkouts: workouts.slice(0, 10),
        counts: { workouts: workouts.length, health: healthRows.length, planSessions: sessions.length, races: races.length },
      };
    }

    function buildReadinessHistory(rows, from, today) {
      const sorted = (rows ?? []).slice().sort((a, b) => (a.date < b.date ? -1 : 1));
      const out = [];
      for (let i = 0; i < sorted.length; i++) {
        const row = sorted[i];
        if (row.date < from || row.date > today) continue;
        const day = readinessAt(sorted, i);
        if (day && day.score !== null) out.push({ date: row.date, score: day.score, label: day.label });
      }
      return out;
    }

    function readinessAt(rows, endIndex = rows.length - 1) {
      const latest = rows[endIndex];
      if (!latest) return null;
      const base = rows.slice(Math.max(0, endIndex - 6), endIndex + 1);
      const mean = (key) => {
        const xs = base.map((r) => r[key]).filter((v) => typeof v === "number");
        return xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null;
      };
      const parts = [];
      const add = (label, value, weight) => {
        if (value !== null && value !== undefined && Number.isFinite(value)) parts.push({ label, value: clamp(Math.round(value), 0, 100), weight });
      };
      if (typeof latest.sleepScore === "number") add("睡眠评分", latest.sleepScore, 0.25);
      if (typeof latest.hrv === "number" && mean("hrv") !== null) add("HRV", clamp(50 + (latest.hrv - mean("hrv")) * 6, 0, 100), 0.2);
      if (typeof latest.restingHr === "number" && mean("restingHr") !== null) add("静息心率", clamp(50 + (mean("restingHr") - latest.restingHr) * 15, 0, 100), 0.2);
      if (typeof latest.bodyBattery === "number") add("身体电量", latest.bodyBattery, 0.2);
      if (typeof latest.stress === "number") add("低压力", clamp(100 - latest.stress, 0, 100), 0.15);
      const tw = parts.reduce((s, p) => s + p.weight, 0);
      const score = tw ? Math.round(parts.reduce((s, p) => s + p.value * p.weight, 0) / tw) : null;
      const label = score === null ? "数据不足"
        : score >= 80 ? "状态极佳,可上强度"
        : score >= 65 ? "状态良好,可正常训练"
        : score >= 50 ? "状态一般,建议轻松跑"
        : score >= 35 ? "恢复不足,降低强度" : "过度疲劳,建议休息";
      const advice = score === null ? "连续记录几天健康数据后,恢复得分会自动出现。"
        : score >= 80 ? "今天适合按计划完成质量课或长距离。"
        : score >= 65 ? "可以按计划训练;质量课强度不必拉满。"
        : score >= 50 ? "把强度课换成轻松跑,或与明天调换。"
        : score >= 35 ? "今天只做恢复性轻松跑或休息,把强度课顺延。"
        : "优先补觉、补水、放松;今天彻底休息,强度课顺延。";
      return { score, label, advice, date: latest.date, drivers: parts };
    }

    function PanelIcon({ size = 20, active = false }) {
      const color = active ? "var(--dsw-alias-brand-primary)" : "var(--dsw-alias-label-secondary)";
      return h("svg", { viewBox: "0 0 64 64", width: size, height: size, "aria-hidden": true, style: { display: "block" } },
        h("circle", { cx: 38, cy: 16, r: 4.4, fill: color }),
        h("g", { fill: "none", stroke: color, strokeWidth: 3.4, strokeLinecap: "round", strokeLinejoin: "round" },
          h("path", { d: "M36 23 L44 35 L52 38" }),
          h("path", { d: "M36 23 L30 32 L23 30" }),
          h("path", { d: "M41 32 L38 46 L45 57" }),
          h("path", { d: "M41 32 L33 43 L27 55" }),
        ),
      );
    }

    /* ────────────────────────────────── CSS ─────────────────────────────────── */

    const CSS = `
.mc-root { height: 100%; overflow-y: auto; box-sizing: border-box; padding: 22px 26px 56px; color: var(--dsw-alias-label-primary); font-size: 13px; }
.mc-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; margin-bottom: 14px; flex-wrap: wrap; }
.mc-title { font-size: 20px; font-weight: 700; margin: 0; letter-spacing: .2px; }
.mc-subtitle { font-size: 12px; color: var(--dsw-alias-label-secondary); margin-top: 2px; }
.mc-actions { display: flex; gap: 8px; align-items: center; }
.mc-seg { display: flex; background: var(--dsw-alias-bg-layer-1); border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px; padding: 3px; gap: 2px; }
.mc-seg button { border: none; background: transparent; color: var(--dsw-alias-label-secondary); padding: 5px 12px; border-radius: 6px; cursor: pointer; font-size: 12.5px; font-family: inherit; }
.mc-seg button.active { background: var(--dsw-alias-brand-primary); color: #fff; }
.mc-btn { border: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); border-radius: 8px; padding: 6px 14px; cursor: pointer; font-size: 12.5px; font-family: inherit; }
.mc-btn:hover { border-color: var(--dsw-alias-border-l2); }
.mc-tabs { display: flex; gap: 2px; border-bottom: 1px solid var(--dsw-alias-border-l1); margin-bottom: 16px; }
.mc-tab { padding: 9px 15px; cursor: pointer; font-size: 13px; color: var(--dsw-alias-label-secondary); border: none; background: none; border-bottom: 2px solid transparent; font-family: inherit; }
.mc-tab.active { color: var(--dsw-alias-label-primary); border-bottom-color: var(--dsw-alias-brand-primary); font-weight: 600; }
.mc-banner { background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 12%, transparent); border: 1px solid color-mix(in srgb, var(--dsw-alias-state-warn-primary) 35%, transparent); padding: 9px 14px; border-radius: 10px; font-size: 12.5px; margin-bottom: 14px; line-height: 1.55; }
.mc-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px; margin-bottom: 14px; }
.mc-grid-2 { display: grid; grid-template-columns: minmax(0, 1.45fr) minmax(0, 1fr); gap: 12px; margin-bottom: 14px; }
@media (max-width: 980px) { .mc-grid-2 { grid-template-columns: 1fr; } }
.mc-kpi { background: var(--dsw-alias-bg-layer-1); border: 1px solid var(--dsw-alias-border-l1); border-radius: 12px; padding: 14px 16px; }
.mc-kpi-label { font-size: 11.5px; color: var(--dsw-alias-label-secondary); margin-bottom: 6px; }
.mc-kpi-value { font-size: 22px; font-weight: 700; line-height: 1.1; }
.mc-kpi-sub { font-size: 11.5px; color: var(--dsw-alias-label-secondary); margin-top: 5px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.mc-card { background: var(--dsw-alias-bg-layer-1); border: 1px solid var(--dsw-alias-border-l1); border-radius: 12px; padding: 16px; min-width: 0; }
.mc-card h3 { margin: 0 0 12px; font-size: 13.5px; font-weight: 600; }
.mc-card-sub { color: var(--dsw-alias-label-secondary); font-size: 11.5px; font-weight: 400; margin-left: 8px; }
.mc-chart { position: relative; }
.mc-chart-svg { width: 100%; height: auto; display: block; }
.mc-tooltip { position: absolute; transform: translateX(-50%); background: var(--dsw-alias-bg-overlay); border: 1px solid var(--dsw-alias-border-l2); border-radius: 8px; padding: 8px 10px; font-size: 11.5px; pointer-events: none; box-shadow: 0 6px 18px rgba(0,0,0,.16); z-index: 6; min-width: 128px; }
.mc-tooltip-date { font-weight: 600; margin-bottom: 4px; }
.mc-tooltip-row { display: flex; align-items: center; gap: 6px; line-height: 1.7; }
.mc-tooltip-row b { margin-left: auto; padding-left: 12px; font-weight: 600; }
.mc-tooltip-heat { min-width: 150px; }
.mc-dot { width: 8px; height: 8px; border-radius: 50%; display: inline-block; flex: none; }
.mc-legend { display: flex; gap: 12px; flex-wrap: wrap; margin-top: 10px; }
.mc-legend-item { display: flex; align-items: center; gap: 5px; font-size: 12px; color: var(--dsw-alias-label-secondary); cursor: pointer; user-select: none; }
.mc-legend-item.off { opacity: .35; }
.mc-advice { font-size: 12.5px; line-height: 1.6; color: var(--dsw-alias-label-secondary); margin: 4px 0 10px; }
.mc-drivers { display: flex; flex-direction: column; gap: 8px; }
.mc-driver { display: flex; align-items: center; gap: 8px; font-size: 12px; }
.mc-driver span { width: 62px; color: var(--dsw-alias-label-secondary); flex: none; }
.mc-driver-bar { flex: 1; height: 6px; background: var(--dsw-alias-bg-layer-2); border-radius: 3px; overflow: hidden; }
.mc-driver-fill { height: 100%; background: var(--dsw-alias-brand-primary); border-radius: 3px; }
.mc-driver b { width: 26px; text-align: right; font-weight: 600; }
.mc-mini-list { display: flex; flex-direction: column; }
.mc-mini-row { display: flex; align-items: center; gap: 10px; padding: 8px 2px; border-bottom: 1px solid var(--dsw-alias-border-l1); font-size: 12.5px; }
.mc-mini-row:last-child { border-bottom: none; }
.mc-mini-title { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.mc-mini-meta { color: var(--dsw-alias-label-secondary); white-space: nowrap; }
.mc-mini-date { color: var(--dsw-alias-label-secondary); font-size: 11.5px; }
.mc-type-badge { padding: 2px 8px; border-radius: 999px; font-size: 11px; font-weight: 600; white-space: nowrap; }
.mc-table-wrap { overflow-x: auto; }
.mc-table { width: 100%; border-collapse: collapse; font-size: 12.5px; }
.mc-table th { text-align: left; color: var(--dsw-alias-label-secondary); font-weight: 500; padding: 6px 10px; border-bottom: 1px solid var(--dsw-alias-border-l1); white-space: nowrap; font-size: 11.5px; }
.mc-table td { padding: 8px 10px; border-bottom: 1px solid var(--dsw-alias-border-l1); white-space: nowrap; }
.mc-row { cursor: pointer; }
.mc-row:hover { background: var(--dsw-alias-bg-layer-2); }
.mc-row-title { max-width: 200px; overflow: hidden; text-overflow: ellipsis; }
.mc-row-weather { color: var(--dsw-alias-label-secondary); }
.mc-rpe { display: inline-flex; gap: 2px; }
.mc-rpe-dot { width: 6px; height: 6px; border-radius: 50%; }
.mc-detail { background: var(--dsw-alias-bg-layer-1); border: 1px solid var(--dsw-alias-border-l2); border-radius: 12px; padding: 16px; margin-bottom: 14px; }
.mc-detail-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 12px; }
.mc-detail-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 10px 16px; }
.mc-detail-item { display: flex; flex-direction: column; gap: 2px; }
.mc-detail-item span { font-size: 11px; color: var(--dsw-alias-label-secondary); }
.mc-notes { font-size: 12.5px; color: var(--dsw-alias-label-secondary); line-height: 1.6; margin: 10px 0 0; }
.mc-empty { color: var(--dsw-alias-label-secondary); padding: 18px 4px; font-size: 12.5px; line-height: 1.6; }
.mc-error { color: var(--dsw-alias-state-error-primary); padding: 18px 4px; font-size: 12.5px; display: flex; align-items: center; gap: 12px; }
.mc-periods { display: flex; flex-direction: column; gap: 8px; margin-bottom: 12px; }
.mc-period { border-left: 3px solid; padding: 6px 12px; background: var(--dsw-alias-bg-layer-2); border-radius: 8px; display: flex; flex-direction: column; gap: 2px; font-size: 12.5px; }
.mc-period b { font-size: 12.5px; }
.mc-period span, .mc-period em { color: var(--dsw-alias-label-secondary); font-size: 11.5px; font-style: normal; }
.mc-compliance { display: flex; gap: 12px; align-items: center; font-size: 12.5px; flex-wrap: wrap; }
.mc-compl-done { color: var(--dsw-alias-state-success-primary); }
.mc-compl-missed { color: var(--dsw-alias-state-error-primary); }
.mc-compl-skipped { color: var(--dsw-alias-label-secondary); }
.mc-compliance b { margin-left: auto; font-size: 16px; }
.mc-goal-name { font-size: 14px; font-weight: 600; margin-bottom: 6px; }
.mc-goal-row { display: flex; gap: 10px; align-items: baseline; font-size: 12.5px; color: var(--dsw-alias-label-secondary); margin-top: 3px; }
.mc-goal-row b { color: var(--dsw-alias-label-primary); }
.mc-plan-grid { display: grid; grid-template-columns: 64px repeat(7, minmax(34px, 1fr)); gap: 4px; align-items: stretch; }
.mc-plan-grid-week-head, .mc-plan-grid-day-head { font-size: 10.5px; color: var(--dsw-alias-label-secondary); text-align: center; }
.mc-plan-grid-week { display: flex; align-items: center; font-size: 10.5px; color: var(--dsw-alias-label-secondary); }
.mc-plan-cell { position: relative; border: 1.5px solid transparent; border-radius: 8px; background: var(--dsw-alias-bg-layer-2); min-height: 46px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1px; cursor: pointer; padding: 4px 2px; font-family: inherit; color: var(--dsw-alias-label-primary); }
.mc-plan-cell.empty { background: transparent; border: 1px dashed var(--dsw-alias-border-l1); color: var(--dsw-alias-label-secondary); }
.mc-plan-cell:hover { filter: brightness(1.08); }
.mc-plan-cell.selected { outline: 2px solid var(--dsw-alias-brand-primary); }
.mc-plan-cell.today { box-shadow: inset 0 0 0 1px var(--dsw-alias-brand-primary); }
.mc-plan-cell.done { background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 14%, var(--dsw-alias-bg-layer-2)); }
.mc-plan-cell.missed { background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 14%, var(--dsw-alias-bg-layer-2)); }
.mc-plan-cell-day { font-size: 9.5px; color: var(--dsw-alias-label-secondary); }
.mc-plan-cell-type { font-size: 11px; font-weight: 700; }
.mc-plan-cell-dist { font-size: 9.5px; color: var(--dsw-alias-label-secondary); }
.mc-plan-cell-mark { position: absolute; top: 2px; right: 5px; font-size: 10px; font-weight: 700; }
.mc-plan-cell.done .mc-plan-cell-mark { color: var(--dsw-alias-state-success-primary); }
.mc-plan-cell.missed .mc-plan-cell-mark { color: var(--dsw-alias-state-error-primary); }
.mc-linked { margin-top: 10px; font-size: 12.5px; display: flex; gap: 6px; align-items: center; flex-wrap: wrap; }
.mc-linked span { color: var(--dsw-alias-label-secondary); }
.mc-race-head { display: flex; gap: 20px; align-items: center; flex-wrap: wrap; margin-bottom: 8px; }
.mc-countdown { display: flex; flex-direction: column; align-items: center; justify-content: center; width: 74px; height: 74px; border-radius: 14px; background: color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, transparent); border: 1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 40%, transparent); }
.mc-countdown b { font-size: 24px; }
.mc-countdown span { font-size: 10.5px; color: var(--dsw-alias-label-secondary); }
.mc-race-times { display: flex; gap: 22px; flex-wrap: wrap; }
.mc-race-times > div { display: flex; flex-direction: column; gap: 2px; }
.mc-race-times span { font-size: 11px; color: var(--dsw-alias-label-secondary); }
.mc-race-times b { font-size: 15px; }
.mc-split-stats { display: flex; gap: 16px; font-size: 12px; margin: 8px 0 2px; flex-wrap: wrap; }
.mc-dash-header { display: flex; align-items: flex-end; justify-content: space-between; flex-wrap: wrap; gap: 10px; margin-bottom: 18px; }
.mc-dash-title { font-size: 22px; font-weight: 700; margin: 0; letter-spacing: .4px; line-height: 1.25; }
.mc-dash-meta { color: var(--dsw-alias-label-secondary); font-size: 12px; margin-top: 5px; line-height: 1.5; }
.mc-dash-actions { display: flex; align-items: center; gap: 10px; margin-left: auto; flex-wrap: wrap; }
.mc-sync-badge { display: inline-flex; align-items: center; padding: 4px 11px; border-radius: 999px; font-size: 11.5px; line-height: 1.6; background: color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, transparent); color: var(--dsw-alias-brand-primary); border: 1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 35%, transparent); cursor: pointer; font-family: inherit; white-space: nowrap; }
.mc-sync-badge:hover { filter: brightness(1.08); }
.mc-sync-badge.warn { background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 12%, transparent); color: var(--dsw-alias-state-warn-primary); border-color: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 35%, transparent); }
.mc-dash-kpis { display: grid; grid-template-columns: repeat(auto-fit, minmax(158px, 1fr)); gap: 12px; margin-bottom: 14px; }
.mc-dash-kpi { background: var(--dsw-alias-bg-layer-1); border: 1px solid var(--dsw-alias-border-l1); border-radius: 14px; padding: 15px 17px; min-width: 0; }
.mc-dash-kpi .k { color: var(--dsw-alias-label-secondary); font-size: 11.5px; margin-bottom: 6px; }
.mc-dash-kpi .v { font-size: 25px; font-weight: 700; line-height: 1.1; white-space: nowrap; }
.mc-dash-kpi .v .mc-dash-unit { font-size: 13px; font-weight: 500; color: var(--dsw-alias-label-secondary); }
.mc-dash-kpi .s { color: var(--dsw-alias-label-secondary); font-size: 11.5px; margin-top: 5px; line-height: 1.45; }
.mc-dash-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 12px; margin-bottom: 14px; }
.mc-dash-card { background: var(--dsw-alias-bg-layer-1); border: 1px solid var(--dsw-alias-border-l1); border-radius: 14px; padding: 15px 16px; min-width: 0; }
.mc-dash-card.mc-dash-full { grid-column: 1 / -1; }
.mc-dash-full .mc-chart { max-width: 920px; margin-left: auto; margin-right: auto; }
.mc-dash-card h2 { font-size: 13.5px; font-weight: 600; margin: 0 0 10px; display: flex; align-items: baseline; flex-wrap: wrap; gap: 4px 8px; }
.mc-dash-card h2 span { color: var(--dsw-alias-label-secondary); font-weight: 400; font-size: 11.5px; }
.mc-dash-legend { display: flex; gap: 14px; flex-wrap: wrap; align-items: center; margin: 0 0 4px; font-size: 11.5px; color: var(--dsw-alias-label-secondary); min-height: 18px; }
.mc-dash-legend-item { display: inline-flex; align-items: center; gap: 5px; }
.mc-upcoming { display: flex; flex-direction: column; max-height: 248px; overflow-y: auto; padding-right: 2px; }
.mc-up-row { display: flex; align-items: flex-start; gap: 12px; padding: 8px 4px 8px 10px; border-left: 3px solid var(--dsw-alias-border-l2); border-bottom: 1px solid var(--dsw-alias-border-l1); }
.mc-up-row:last-child { border-bottom: none; }
.mc-up-when { flex: none; width: 46px; display: flex; flex-direction: column; gap: 1px; }
.mc-up-when b { font-size: 13px; font-weight: 600; line-height: 1.35; }
.mc-up-when span { font-size: 10.5px; color: var(--dsw-alias-label-secondary); }
.mc-up-main { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px; }
.mc-up-title { display: flex; align-items: center; gap: 6px; min-width: 0; }
.mc-up-name { font-size: 12.5px; font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; }
.mc-up-meta { font-size: 11px; color: var(--dsw-alias-label-secondary); line-height: 1.45; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.mc-donut-wrap { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; min-height: 250px; }
.mc-donut-chart { position: relative; width: 100%; display: flex; justify-content: center; }
.mc-donut-tip { position: absolute; left: 50%; top: 0; transform: translateX(-50%); background: var(--dsw-alias-bg-overlay); border: 1px solid var(--dsw-alias-border-l2); border-radius: 8px; padding: 5px 10px; font-size: 11.5px; white-space: nowrap; box-shadow: 0 6px 18px rgba(0,0,0,.16); z-index: 4; }
.mc-donut-legend { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px 16px; margin-top: 2px; }
.mc-donut-leg { display: flex; align-items: center; gap: 6px; font-size: 11.5px; color: var(--dsw-alias-label-secondary); }
.mc-donut-leg-name { color: var(--dsw-alias-label-primary); }
.mc-plan-wrap { overflow-x: auto; }
.mc-dash-plan-grid { grid-template-columns: 76px repeat(7, minmax(54px, 1fr)); min-width: 620px; gap: 5px; }
.mc-dash-plan-grid .mc-plan-cell { min-height: 52px; }
.mc-dash-plan-head { color: var(--dsw-alias-label-secondary); font-size: 11.5px; margin: -2px 0 10px; line-height: 1.6; }
@media (max-width: 1080px) { .mc-dash-grid { grid-template-columns: 1fr; } }
@media (max-width: 640px) {
  .mc-dash-title { font-size: 19px; }
  .mc-dash-actions { width: 100%; margin-left: 0; }
  .mc-dash-kpi .v { font-size: 21px; }
  .mc-dash-plan-grid { grid-template-columns: 64px repeat(7, minmax(46px, 1fr)); min-width: 520px; }
  .mc-dash-plan-grid .mc-plan-cell { min-height: 46px; }
}
`;

    /* ───────────────────────────────── apply ────────────────────────────────── */

    return {
      inject: ["slots", "locale"],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register("marathon-coach", { zh: dict.zh, en: dict.en }), "marathon-coach: dictionaries");
        const bound = ctx.locale.bind("marathon-coach");
        t = bound;
        ctx.slots.inject("main", () =>
          ctx.slots.register(
            { name: "main", key: "marathon-coach", locale: "marathon-coach" },
            MarathonCoachPanel,
          ),
        );
        ctx.slots.inject("sidebar.panellist", () =>
          ctx.slots.register(
            { name: "sidebar.panellist", id: "marathon-coach", order: 20, locale: "marathon-coach", label: () => t("panel") },
            PanelIcon,
          ),
        );
      },
    };
  },
});
