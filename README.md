# 全栈产品开发与交付全景图 — 源码包

打包日期：2026-12-23。这是 Muse Web Artifact（TypeScript Space）「全栈产品开发与交付全景图」
（slug: `quan-zhan-chan-pin-kai-fa-yu-jiao-fu-quan-jing-tu`）的完整源码快照：
AI 原生软件创造与工程能力体系的认知地图 + 学习系统 + 工程实践系统。
内容体系总纲见同目录外的 `FULLSTACK-MAP-SYSTEM.md`；数据来源与融合决策见包内 `DATA-PLAN.md`。

## 包内结构

```
README.md                  本文件
DATA-PLAN.md               内容来源、融合决策与各批次落地记录（溯源文档）
space.json                 Muse Space 元数据（名称/slug/入口/平台版本）
package.json               依赖与构建脚本（bun）
bunfig.toml                bun 安装配置
tsconfig.base.json         TypeScript 基础配置（strict）
client/
  index.html               入口页
  build.mjs                客户端打包（调用 @hatch/space-sdk/build）
  tsconfig.json
  src/
    main.tsx               React 入口
    App.tsx                主应用：六视图、抽屉、搜索、导航
    api.ts                 类型化 RPC 客户端（类型直引 server/src/actions.ts）
    data.ts                核心结构化内容：10 步全景/19 步/八大领域节点/架构/案例/交付/商业/台账/缺口
    item-index.ts          431 条原知识条目逐条主领域索引（真实 ID 对账）
    biz-detail.ts          经营细节：六模式诊断/十系统全字段/收款决策/90 天计划
    template-library.ts    经营模板 32 + 模板条目 23 全文与变量
    original-index.ts      原文三包 107 小节标题摘要索引（不含正文）
    search-aliases.ts      搜索同义词别名表
    icons.tsx              全站自绘内联 SVG 图标与 Hero 插画（无任何栅格图片）
    features.tsx           测验/模板填充/经营工作台/进度总览等功能组件
    os.tsx                 今日任务队列/知识图谱/案例三向追溯/间隔复习/导出
    practice.tsx           实战项目工作台/AI 协作包/领域结业测评/时效复核/备份/新手引导
    simulator.tsx          团长订单助手规则模拟器（演练标注）
    theme.css              Tailwind v4 主题 token（深浅色）
    globals.d.ts
server/
  tsconfig.json
  src/
    actions.ts             25 个服务端 action（学习状态/测验判分/工作台/复习/项目/测评/备份等）
    schema.ts              Drizzle schema（11 张表，见下）
    quiz-bank.ts           72 题题库（答案与解析只在服务端，不下发客户端）
drizzle/
  0001_initial.sql … 0005_*.sql   五个迁移（建表顺序即文件序）
  meta/_journal.json       迁移日志
```

## 技术栈

React 19 + TypeScript（strict）+ Tailwind CSS v4 + TanStack Query；
服务端为 Muse Space 的 action 运行时（`@hatch/space-sdk` 的 `defineAction`），
数据层 Drizzle ORM + SQLite。客户端通过类型化 RPC 调用 action，无独立 REST 路由。

## 如何本地运行

本应用原生运行于 Muse 的 Space 运行时。脱离该运行时独立运行需要做适配，
请注意以下事实（不做掩饰）：

1. `package.json` 中两个依赖是本地文件引用，包外不可直接安装：
   - `@hatch/space-sdk`: `file:/opt/hatch/skills/spaces/ts-runtime/dist/space-sdk.tgz`
     （Muse 私有 SDK，提供 action 运行时、RPC 客户端、构建工具与 SQLite 绑定）
   - `lucide-react`: 指向本机缓存的 tgz，可替换为 npm 上的同名公开包。
   其余依赖（react / react-dom / @tanstack/react-query / drizzle-orm / zod /
   tailwindcss 等）均为 npm 公开包，版本见 `package.json`。
2. 在 Muse 环境内：源码放回 `~/workspace/ts-spaces/<slug>/` 后由平台构建发布，
   构建命令等价于 `bun run build`（server: `bun build server/src/actions.ts`；
   client: `bun ./client/build.mjs`），类型检查 `bun run typecheck`。
3. 独立移植路径（未随包提供，需自行实现）：用任意 Node/Bun 服务替代
   `@hatch/space-sdk` 的 action 分发与 `ctx.db`（Drizzle + SQLite 可直接复用
   `server/src/schema.ts` 与 `drizzle/*.sql` 建库），客户端 `api.ts` 改为
   对该服务的 fetch 封装；`client/build.mjs` 改为 Vite/Bun.build + Tailwind 插件。

## 数据表（server/src/schema.ts，共 11 张）

| 表 | 用途 |
|---|---|
| learning_marks | 收藏/已掌握/学习清单/实践打卡（node_id + kind + check_index 唯一） |
| self_assessments | L1–L5 自评（一领域一行） |
| quiz_attempts | 测验作答记录（每题最近一次） |
| workspace_records | 经营工作台：竞品/CRM/周报/月报 |
| template_fills | 模板变量填充草稿 |
| project_checks | 实战项目任务/证据/决策打卡 |
| project_notes | 实战项目规格草稿与复盘 |
| domain_exams | 八领域结业测评成绩（服务端判分） |
| freshness_reviews | 易变层条目时效复核排期 |
| user_prefs | 用户偏好（新手引导目标/完成状态） |
| review_items | 间隔复习队列（1/3/7/14 天） |

全部为用户个人学习数据，初始为空、随使用增长。本包不含任何数据库数据文件。

## 内容与诚实标注口径

- 「团长订单助手」是虚构的设计演练案例；模拟器与案例数据均标注演练/假设，
  不冒充真实产品进度或营收。
- 431 条知识条目以逐条索引 + 节点提炼覆盖，正文不整库复制（主动决策，见 DATA-PLAN.md）；
  原文为 107 小节标题摘要索引，非正文阅读。
- 新增提炼节点标注「新增提炼·体系内知识+通用工程实践（非原条目）」，
  与原条目区分；知识 ID 只引用审计确证者。
- 测验/结业测评答案只存服务端 `quiz-bank.ts`，客户端只收到题干/选项/提示；
  领域二题池仅 6 题，界面明示缺口、不编造题目。
- 全站图标与插画为代码生成的内联 SVG，无栅格图片、无外链图片。
- AI 协作包是提示材料生成，界面明示非真实 AI 调用。

## 包内不包含

node_modules、构建产物（client/dist、server/dist、.space-build*）、
沙箱/生产数据库（app.db 等）、审计截图、bun.lock（内含本机路径）、
Space 图标（平台托管）、任何密钥/环境变量文件（源码中亦无密钥与 env 读取）。
