# dsh-marathon-coach

马拉松教练：面向 [DeepSeek Harness (DSH)](https://github.com/deepseek-ai) 的周期化马拉松训练插件。它提供一个「马拉松教练」Agent 预设、训练/健康/课表/比赛管理工具，以及原生交互式 Web 数据看板。

## 功能

- **Agent 预设「马拉松教练」**：参考 Clayton Young 的周期化训练思路（基础期 → 强度期 → 巅峰期 → 减量期），先看恢复数据再给训练建议。
- **模型工具**：`marathon_coach_workouts`、`marathon_coach_health`、`marathon_coach_plan`、`marathon_coach_races`、`marathon_coach_dashboard`。
- **原生 Web 看板**：点击 DSH 左侧栏的「马拉松教练」图标打开，跟随 DSH 主题与语言设置。
  - 顶部：佳明同步/最近更新徽章、14 / 30 / 90 天窗口切换。
  - KPI 卡片：今日恢复得分、窗口跑量与时长、跑步次数、平均配速、今日身体电量与压力。
  - 每日训练量（距离柱状图 + 时长折线）、接下来还未跑的课表（按窗口筛选、可滚动）。
  - 恢复指标（睡眠评分 & HRV 双轴折线）、静息心率 / 压力 / 身体电量三线图。
  - 训练构成环形图（按时长）、历史恢复评分趋势折线图。
  - 周跑量（近 6 个完整周 + 本周高亮 + 6 周平均虚线）。
  - 训练课表：展示未来 14 / 30 / 90 天，点击课格查看目标配速、心率区间与执行要点。
- **数据持久化**：所有记录保存在当前 DSH profile 的存储域 `marathon_coach`，不需要额外的数据库。

## 环境要求

- DeepSeek Harness `^0.4.0-rc.1`（在 0.4.0-rc.1 上开发和验证）。
- 可选：Garmin MCP 服务（提供 `mcp__garmin__*` 工具）。本插件不包含 Garmin MCP、Garmin 账号授权或 API 凭据，详见下文。

## 安装

从 npm 安装：

```sh
dsh plugin add dsh-marathon-coach
```

也可以在 DSH 插件管理界面搜索 `dsh-marathon-coach`，或添加本地插件目录（开发时使用）。安装后打开或刷新 DSH，左侧栏会出现「马拉松教练」入口。

> 如果刚发布的版本不满 24 小时，`dsh plugin add dsh-marathon-coach` 可能解析到较旧的版本；测试自己的新版本时请写明确版本，例如 `dsh plugin add dsh-marathon-coach@1.0.0`。

## Garmin 数据

本插件**不内置** Garmin MCP 服务或 Garmin 凭据。要自动拉取活动与健康数据，需要在 DSH 中另行配置仅使用 Garmin 官方个人 API 的 MCP 连接（提供 `mcp__garmin__*` 工具）；未配置时，可以直接使用 `marathon_coach_*` 工具手动录入或导入训练与健康记录，看板同样可用。

与教练对话时可让它“同步 Garmin”：如果环境里没有 Garmin 工具，它应当明确说明无法自动同步，而不是声称已同步。Garmin 数据的获取与准确性取决于你配置的 MCP 服务和 Garmin 官方接口。

## 使用说明

- **打开看板**：点击左侧栏「马拉松教练」。右上角切换 14 / 30 / 90 天，图表和待跑课表随之更新；点击同步徽章可刷新数据。
- **恢复评分**：由睡眠评分 25%、HRV 20%、静息心率 20%、身体电量 20%、低压力 15% 加权计算（HRV 和静息心率与最近 7 个记录日比较）。历史趋势图按同一公式逐日回算。
- **训练课表**：在对话中让教练生成或更新课表，或通过 `marathon_coach_plan` 写入。课表关联 `workoutId` 后会标记为已完成，并从“接下来还未跑的课表”中移除。
- **其他页签**：`训练记录`、`训练计划`、`比赛` 提供完整明细管理。

## 截图

以下截图来自实际运行中的 DSH 看板（14 天窗口，已裁去应用侧边栏等界面元素）：

![训练数据看板总览](assets/screenshots/01-overview.png)

![恢复指标：睡眠评分、HRV、静息心率、压力与身体电量](assets/screenshots/02-recovery-metrics.png)

![训练构成与恢复评分趋势](assets/screenshots/03-training-mix-readiness.png)

![周跑量](assets/screenshots/04-weekly-volume.png)

## 数据、权限与限制

- 训练、健康、课表与比赛数据仅保存在当前 DSH profile 的 `marathon_coach` 存储域中，不会上传到作者服务器；插件本身不包含遥测代码。
- 面板通过 DSH 本机 Web 服务上的 `/api/marathon-coach` JSON 接口读取和写入同一份数据。该接口注册为本机 `anonymous` 路由（供页面直接调用），请勿把 DSH Web 服务直接暴露到不可信的公网环境。
- 同步徽章时间优先读取插件目录上一级的 `garmin-data/last_sync.json` 中的 `syncedAt`（兼容外部同步脚本）；文件不存在时显示最新记录的更新时间。本插件不依赖任何本机绝对路径。
- 本插件用于训练记录与计划管理，不构成医疗建议；请结合自身健康状况和专业意见做出训练决策。

## 开发

```sh
node --check index.js
node --check client.js
npm pack --dry-run
```

包结构：

- `index.js`：Host 入口，注册存储域、工具、系统提示段与本地 JSON API。
- `client.js`：Web Client 入口，注册到 DSH 的 `main` 与 `sidebar.panellist` Slot。
- `cordis.patch.yml`：DSH bundle 补丁与「马拉松教练」Agent 预设。
- `locale/`、`icon.svg`：界面元数据与图标。
- `assets/icon.png`：插件市场卡片用位图图标。

无运行时第三方依赖，无构建步骤。

## License

[MIT](LICENSE) © 2026 rrhinor
