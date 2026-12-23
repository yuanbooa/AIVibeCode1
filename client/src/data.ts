// 全栈产品开发与交付全景图 — 内容数据层
// 来源：AIvibecoding 只读审计文档（FULLSTACK-MAP-ANALYSIS / IA / MAPPING / COVERAGE，2026-12-23）。
// 纪律：知识 ID 只引用审计确证者；已被精简的 ID 使用承接 ID（如 d10-k5 → pf-k-growth）；
// 团长订单助手为设计演练案例（虚构），功能状态最高为「已设计（演练）」，数字均为假设。

import { AUTOMATION_WORKFLOWS, ITEM_INDEX } from "./item-index";
import { BIZ_SYSTEMS_DETAIL } from "./biz-detail";
import { SEARCH_ALIASES } from "./search-aliases";
import { BIZ_TEMPLATES_FULL, TEMPLATE_ITEMS_FULL } from "./template-library";

export type CatKey =
  | "product" | "frontend" | "backend" | "data" | "ai" | "infra" | "quality" | "business";

export const CAT: Record<CatKey, { label: string; color: string }> = {
  product: { label: "产品与业务", color: "#1677ff" },
  frontend: { label: "前端", color: "#7c3aed" },
  backend: { label: "后端", color: "#0e7490" },
  data: { label: "数据", color: "#ea580c" },
  ai: { label: "AI", color: "#db2777" },
  infra: { label: "工程与部署", color: "#16a34a" },
  quality: { label: "安全与质量", color: "#475569" },
  business: { label: "商业运营", color: "#b45309" },
};

export type Status =
  | "已映射" | "部分映射" | "已设计（演练）" | "部分设计" | "蓝图扩展" | "待补充" | "可选扩展";

export const STATUS_COLOR: Record<Status, string> = {
  "已映射": "#16a34a",
  "部分映射": "#d97706",
  "已设计（演练）": "#1677ff",
  "部分设计": "#d97706",
  "蓝图扩展": "#7c3aed",
  "待补充": "#dc2626",
  "可选扩展": "#64748b",
};

export interface MapNode {
  id: string;
  title: string;
  subtitle?: string;
  cat: CatKey;
  stageLabel: string; // 所属阶段/视图
  status: Status;
  level?: "必备" | "常用" | "进阶" | "选修";
  positioning: string;
  principle: string;
  why: string;
  implementation: string;
  techs: string[];
  knowledge: string[]; // 真实知识 ID
  caseNote?: string; // 团长订单助手案例做法（演练）
  prereq?: string;
  next?: string;
  practice: string[];
  acceptance: string[];
  deliverables?: string[];
  aiHow?: string;
  // 融合元数据：来源标签（视角而非目录）、关系、时效徽标、主归属领域、内容形态
  sourceTags?: string[];
  relations?: { type: string; target: string }[];
  meta?: string[];
  form?: string;
  primaryDomain?: number;
  // 十字段 bespoke 内容（场景/工具/错误）：逐节点定制，禁止全节点通用文案
  sceneNote?: string;
  toolNote?: string;
  errorNote?: string;
}

type NodeSeed = Partial<MapNode> & Pick<MapNode, "id" | "title" | "cat" | "stageLabel" | "positioning">;
function node(seed: NodeSeed): MapNode {
  return {
    status: "已映射",
    principle: "",
    why: "",
    implementation: "",
    techs: [],
    knowledge: [],
    practice: [],
    acceptance: [],
    ...seed,
  };
}

// 已确证知识 ID → 标题（审计快照；标题以原体系运行时为准）
export const KNOWLEDGE_TITLES: Record<string, string> = {
  "d10-k1": "选题与需求验证", "d10-k2": "MVP 与优先级", "d10-k3": "定价与变现", "d10-k4": "收款路径",
  "d4-k2": "需求澄清", "d4-k3": "SPEC 规格工程",
  "d5-k3": "页面类型", "d5-k4": "状态设计", "d5-k5": "移动端与触控", "d5-k8": "无障碍",
  "d6-k1": "API 与 REST", "d6-k2": "数据库基础", "d6-k3": "登录会话与权限", "d6-k4": "文件上传与对象存储",
  "d6-k5": "支付回调与幂等", "d6-k6": "限流超时重试", "d6-k7": "后端安全",
  "d7-k1": "大模型基础", "d7-k2": "API 调用与流式", "d7-k3": "结构化输出", "d7-k7": "模型评测", "d7-k8": "AI 安全",
  "d8-k1": "测试分层", "d8-k2": "类型检查与构建门禁", "d8-k5": "密钥与权限治理", "d8-k6": "备份恢复与回滚", "d8-k7": "可观测性",
  "d9-k1": "环境分离", "d9-k2": "部署方式选型", "d9-k3": "备案与海外部署", "d9-k4": "AI 成本账", "d9-k5": "防刷与降级", "d9-k6": "发布与灰度回滚",
  "pf-k-idea": "灵感与需求发现", "pf-k-interview": "用户访谈与验证", "pf-k-competitor": "竞品与定位",
  "pf-k-pricing": "价值主张与定价", "pf-k-prd": "PRD / Spec 规格", "pf-k-ux": "信息架构与 UX/UI",
  "pf-k-tech": "技术选型与架构", "pf-k-data-api": "数据模型与 API", "pf-k-mvp": "原型与 MVP",
  "pf-k-build": "开发任务拆分与 Agent 协作", "pf-k-test": "测试与验收", "pf-k-launch": "部署与上线",
  "pf-k-payment": "支付与收款", "pf-k-growth": "SEO、获客与内容", "pf-k-analytics": "数据分析与漏斗",
  "pf-k-iterate": "迭代路线与版本管理", "pf-k-support": "客服、退款与口碑",
  "pf-k-finance-legal": "财务、法务与合规", "pf-k-scale-exit": "规模化、接单与关停决策",
  "pf-c-north-star": "北极星指标", "pf-c-retention": "留存", "pf-c-positioning": "定位", "pf-c-breakeven": "盈亏平衡",
  "gh-k-harness-map": "Harness 七件套总览", "gh-k-skill-writing": "Skills 写作", "gh-k-spec-three": "Spec 三选一",
  "gh-k-parallel-review": "并行审查", "gh-k-code-context": "代码上下文", "gh-k-browser-verify": "浏览器验证",
  "gh-k-golden-tasks": "Golden Tasks 评测集", "gh-k-review-ci": "审查分层与 CI", "gh-k-supply-chain": "供应链安全",
  "ops-k-server-selection": "服务器选型", "ops-k-linux-daily": "Linux 日常", "ops-k-ssh": "SSH 安全",
  "ops-k-users-firewall": "用户与防火墙", "ops-k-nginx-caddy": "Nginx / Caddy 反向代理",
  "ops-k-docker-prod": "Docker 生产部署", "ops-k-systemd": "systemd 进程管理", "ops-k-ports-dns": "端口与 DNS",
  "ops-k-logs": "日志管理", "ops-k-monitoring": "监控与告警", "ops-k-backup-drill": "备份恢复演练",
  "ops-k-db-ops": "数据库运维", "ops-k-incident": "故障处理", "ops-k-cost-ledger": "成本账",
  "ops-k-resource-trouble": "资源排障", "ops-k-patching": "安全更新", "ops-k-cron": "定时任务",
  "biz-market-research": "市场研究", "biz-global-payment": "全球收款", "biz-mor": "MoR 商户记录模式",
  "biz-support-3tier": "三级客服体系",
  "tool-20": "Supabase（BaaS）", "tool-21": "CloudBase（BaaS）", "tool-23": "静态托管",
  "tool-24": "云服务器", "tool-25": "域名与 DNS", "tool-26": "微信支付 / 支付宝",
  "sc-paid": "付费产品最小闭环（场景）", "sc-cost": "AI 成本失控（场景）",
  "tr-6": "支付回调排错", "tr-10": "越权排错",
  "tpl-1": "SPEC 模板", "tpl-6": "上线检查清单",
  "soc-plat-owned": "自有平台阵地", "soc-psych-proof": "社会证明", "soc-psych-trust": "信任心理",
  "soc-law-privacy": "隐私与数据合规", "soc-fin-reserve": "财务储备金", "soc-personal-stoploss": "个人止损",
  "auto-analytics": "数据分析自动化蓝图", "auto-acquisition": "获客自动化蓝图",
  "auto-content": "内容自动化蓝图", "auto-support": "客服自动化蓝图", "auto-market": "市场研究自动化", "auto-sales": "销售转化自动化",
  "pf-tr-no-traffic": "没流量排错", "pf-tr-refund-dispute": "退款纠纷排错",
};
export const knowledgeLabel = (id: string) =>
  KNOWLEDGE_TITLES[id] ? `${id} · ${KNOWLEDGE_TITLES[id]}` : id;

// ---------------------------------------------------------------- 产品全景 10 步（19 步下钻）
// 前端展示做减法、底层知识做加法：首页只呈现清爽的 10 步，点击任意一步，
// 在详情抽屉中展开其对应的底层 19 步精细 SOP（PRODUCT_STEP_SOP）。
// 映射严格为 3+2+1+2+3+1+1+1+2+3=19，零重复、零遗漏；payment 在第 5 步
// 全栈开发内集成（开发接支付 → 发布 → 获客 → 运营变现 → 规模化）。
// 19 步真实 id 只有 launch（部署与上线）；「构建发布」是该步内的子环节，
// 不编造 deploy 这个 19 步 id。
export interface LifecycleStep {
  node: MapNode;
  num: string;
  short: string;
  productSteps: string[]; // 下钻的 19 步 id
  stages: string;
  gate: string;
}

export const PRODUCT_STEP_TITLES: Record<string, string> = {
  idea: "灵感与需求发现", interview: "用户访谈与验证", competitor: "竞品与定位",
  pricing: "价值主张与定价", prd: "PRD / Spec 规格", ux: "信息架构与 UX/UI",
  tech: "技术选型与架构", "data-api": "数据模型与 API", mvp: "原型与 MVP",
  build: "开发任务拆分与 Agent 协作", test: "测试与验收", launch: "部署与上线",
  payment: "支付与收款", growth: "SEO、获客与内容", analytics: "数据分析与漏斗",
  iterate: "迭代路线与版本管理", support: "客服、退款与口碑",
  "finance-legal": "财务、法务与合规", "scale-exit": "规模化、接单与关停决策",
};

// 19 步精细 SOP：每步目标 / 产出 / 模板 / 清单 / 关口 / 避坑 / 案例演练。
export interface ProductStepSop {
  goal: string;
  outputs: string[];
  template: string;
  checklist: string[];
  gate: string;
  pitfalls: string[];
  caseNote: string;
}
export const PRODUCT_STEP_SOP: Record<string, ProductStepSop> = {
  idea: {
    goal: "从真实场景里找到值得做的痛点，而不是从技术出发找锤子。",
    outputs: ["选题卡（用户 / 场景 / 痛点 / 现有替代）", "不做清单"],
    template: "选题卡模板：目标用户、触发场景、当前笨办法、痛感频率、付费意愿假设。",
    checklist: ["痛点每周至少发生一次", "能说清现有替代方案为什么不够好", "不做清单已写明"],
    gate: "选题卡齐备且不做清单明确，才进入访谈验证。",
    pitfalls: ["把自己的兴趣当市场需求", "一上来就想功能清单"],
    caseNote: "团长订单助手（演练）：锁定社区团购团长、私房烘焙小商家「微信群接龙整理成表」的痛点。",
  },
  interview: {
    goal: "用原话证据证伪或证实痛点，替代想象。",
    outputs: ["访谈记录（原话摘录）", "痛点强度排序"],
    template: "访谈提纲：最近一次发生时你怎么做、花了多久、最烦哪一步、为此付过钱吗。",
    checklist: ["完成 5 次目标用户访谈", "每条结论有原话支撑", "记录反例与无感用户"],
    gate: "有原话而非想象支撑痛点，且付费意愿有初步信号。",
    pitfalls: ["问「你会不会用」这类假想问题", "只访谈熟人捧场"],
    caseNote: "团长订单助手（演练）：访谈对象与价格均为假设，未真实访谈。",
  },
  competitor: {
    goal: "看清已有方案的边界，找到差异化切口。",
    outputs: ["竞品矩阵（功能 / 价格 / 目标用户）", "定位一句话"],
    template: "竞品矩阵模板：直接竞品、替代方案（表格/人工）、各自强弱、我们的切口。",
    checklist: ["含非软件替代方案", "定位能一句话说清", "切口与不做清单一致"],
    gate: "竞品矩阵与定位齐备，才进入产品规划。",
    pitfalls: ["只看功能多寡不看目标用户", "把「做得更好」当差异化"],
    caseNote: "团长订单助手（演练）：对位通用表格与群接龙工具，切口是「粘贴即成表 + 未付款名单」。",
  },
  prd: {
    goal: "把验证过的痛点收敛成 AI 与人都能执行的规格。",
    outputs: ["PRD / SPEC（目标 / 边界 / 规则 / 异常 / 验收）", "MVP 切分与版本路线"],
    template: "SPEC 模板（tpl-1）：目标、输入输出、业务规则、状态流转、异常边界、可测验收标准。",
    checklist: ["每条功能有验收标准", "异常与边界写明", "MVP 能在两周内交付"],
    gate: "规格可被 AI 与人共同执行，验收标准可测。",
    pitfalls: ["只写功能名不写规则与异常", "规格与代码脱节不回写"],
    caseNote: "团长订单助手（演练）：MVP 只做粘贴接龙解析、表格确认编辑、未付款名单三件事。",
  },
  pricing: {
    goal: "在开发前定下价值主张、免费/付费边界与定价假设。",
    outputs: ["价值主张一句话", "定价演练表（成本 / 盈亏平衡）", "免费额度边界"],
    template: "定价演练模板：单位成本、目标毛利、免费额度、付费触发点、盈亏平衡用户数。",
    checklist: ["定价假设与成本假设分开标注", "免费边界能防刷", "算过盈亏平衡"],
    gate: "免费额度边界与定价假设写清，后续支付设计有依据。",
    pitfalls: ["先开发后想收费", "免费额度无上限被薅成本"],
    caseNote: "团长订单助手（演练）：免费额度每月 3 团为假设，价格未真实验证。",
  },
  ux: {
    goal: "把规格翻译成用户能走通的界面与状态。",
    outputs: ["信息架构与页面清单", "交互原型", "四状态设计（空 / 载 / 错 / 满）"],
    template: "页面清单模板：页面类型、核心任务路径、状态机、触控区与无障碍检查。",
    checklist: ["核心路径三步到结果", "每页四状态齐备", "真机走查无横向滚动"],
    gate: "核心路径三步到结果，真机可达，才进入技术架构。",
    pitfalls: ["先做视觉后定信息架构", "只设计正常态、异常全靠报错"],
    caseNote: "团长订单助手（演练）：「粘贴接龙 → 确认表格 → 复制未付款名单」三步到结果，手机浏览器免安装。",
  },
  tech: {
    goal: "在写代码前定下技术选型与分层架构。",
    outputs: ["选型一页纸（含退出路径）", "五层架构划分"],
    template: "选型一页纸模板：约束、候选方案、成本、国内可用性、替代与退出路径。",
    checklist: ["选型理由可追溯到业务约束", "每层职责与边界写清", "关键工具留退出路径"],
    gate: "选型一页纸与架构划分齐备，才进入数据建模。",
    pitfalls: ["为追新技术过度设计", "把工具绑定当架构"],
    caseNote: "团长订单助手（演练）：单页应用 + 后端 API + 关系数据库 + 模型 API 抽取 + 对象存储（设计）。",
  },
  "data-api": {
    goal: "定死数据模型、接口契约与权限矩阵，防止越权与金额事故。",
    outputs: ["ER 模型（实体与归属）", "API 契约表（鉴权 / 错误码）", "权限矩阵"],
    template: "契约表模板：接口、方法、入参校验、鉴权、错误码、幂等要求。",
    checklist: ["每条 API 有鉴权与错误码约定", "实体归属字段明确", "金额以分整数存储"],
    gate: "实体、契约、权限矩阵三件套齐备，才进入开发。",
    pitfalls: ["前端隐藏按钮当权限控制", "金额用浮点数存储"],
    caseNote: "团长订单助手（演练）：金额以「分」整数存储，商家数据严格隔离（设计）。",
  },
  mvp: {
    goal: "用最小切片端到端跑通核心价值，验证而非堆功能。",
    outputs: ["可运行的 MVP 切片", "核心链路演示记录"],
    template: "MVP 切片模板：唯一核心任务、端到端路径、砍掉清单、验证指标。",
    checklist: ["核心任务端到端跑通", "砍掉清单被遵守", "真实浏览器实测过"],
    gate: "MVP 核心链路在真实浏览器跑通，才扩功能。",
    pitfalls: ["MVP 做成大而全", "只在本地演示不实测"],
    caseNote: "团长订单助手（演练）：AI 只抽取结构，算账/汇总/状态流转全部确定性代码；草稿确认后成单。",
  },
  build: {
    goal: "以任务拆分与 Agent 协作把功能切片持续交付出来。",
    outputs: ["前后端源码仓库", "任务拆分与协作记录", "联调闭环记录"],
    template: "任务卡模板：目标、上下文包、验收标准、危险动作刹车、审查记录。",
    checklist: ["按澄清→SPEC→计划→实现→审查→交付推进", "类型检查通过", "危险路径有人工确认"],
    gate: "功能切片经审查且可复现，才进入支付集成与测试。",
    pitfalls: ["无上下文工程让 AI 产出互相打架", "AI 自生成自判断即合并"],
    caseNote: "团长订单助手（演练）：解析链任务拆分与刹车设置，鉴权/金额路径人逐条定。",
  },
  payment: {
    goal: "在发布前接好支付闭环：下单、回调验签、幂等开通、退款对账。",
    outputs: ["支付闭环（沙箱 + 小额实付）", "权益/额度系统", "退款对账 SOP"],
    template: "支付检查模板：验签、幂等、服务端通知开通、退款回收、续费宽限、每日对账。",
    checklist: ["回调重放不重复开通", "验签失败不处理", "退款与对账实测过"],
    gate: "沙箱 + 小额实付 + 退款对账全通，回调幂等有断言，才允许发布。",
    pitfalls: ["只信前端支付成功回调", "无幂等导致重复开通/扣费"],
    caseNote: "团长订单助手（演练）：订阅权益与额度为设计稿；明确不做支付通道本身，与团长现有收款方式共存。",
  },
  test: {
    goal: "用自动化门禁证明产品敢上线，AI 输出有评测集兜底。",
    outputs: ["自动化测试套件", "Golden Tasks 评测报告", "安全与合规清单"],
    template: "测试分层模板：单元测逻辑、集成测契约、E2E 测路径、评测集测 AI 输出。",
    checklist: ["门禁红时无法合并", "越权用例 A 不能读 B 实测", "金额重算一致性有断言"],
    gate: "30 样本 golden tasks 通过，越权与金额专项零容忍。",
    pitfalls: ["AI 生成代码又自己生成测试自己判过", "只测正常路径"],
    caseNote: "团长订单助手（演练）：30 份接龙样本 golden tasks，金额零容忍、失败行标红手动补录。",
  },
  launch: {
    goal: "构建发布子环节 + 正式上线：可重复发布、可观测、可回滚。",
    outputs: ["构建制品与 CI/CD 流水线", "生产环境（域名 / HTTPS）", "监控告警与上线清单记录"],
    template: "上线检查清单（tpl-6）：构建、迁移、健康检查、域名/证书、备份、监控、回滚逐项打勾。",
    checklist: ["同一提交可重复构建", "迁移失败有回滚路径", "告警能真实触达", "备份恢复演练过"],
    gate: "构建、迁移、健康检查流水线可重复执行，域名/HTTPS/备份/监控/回滚五件套就绪后才对外宣布。",
    pitfalls: ["手工部署不可重复", "能打开页面就宣布上线（无监控备份）"],
    caseNote: "团长订单助手（演练）：尚未上线；BaaS/托管与独立云服务器两条路径在「开发交付」视图对比。",
  },
  growth: {
    goal: "冷启动获客：选一个主渠道，用可测的落地页与内容持续带来目标用户。",
    outputs: ["主渠道实验记录", "落地页", "内容资产"],
    template: "渠道实验表模板：渠道、投入、曝光、转化、获客成本、加码/放弃决策。",
    checklist: ["能说清每个新用户来源", "转化率有真实记录", "有自有阵地承接流量"],
    gate: "主渠道有转化记录，落地页与内容能持续带来目标用户。",
    pitfalls: ["多渠道平均用力无一跑通", "用感觉代替转化数据"],
    caseNote: "团长订单助手（演练）：增长渠道与转化数字均为假设，未真实投放。",
  },
  analytics: {
    goal: "埋点分析定方向：北极星、漏斗与周数据表构成反馈系统。",
    outputs: ["北极星指标定义", "漏斗分析", "周数据表"],
    template: "周数据表模板：北极星、激活、留存、付费转化、流失分类与下周动作。",
    checklist: ["每周能说清指标变化原因", "流失原因有分类统计", "口径定义写明不漂移"],
    gate: "北极星与周数据表在跑，指标口径稳定。",
    pitfalls: ["只看总量不看漏斗", "指标口径随手改导致不可比"],
    caseNote: "团长订单助手（演练）：经营统计与报表为部分设计，指标口径待补充（见知识地图缺口 P1）。",
  },
  support: {
    goal: "客服与退款处理信任损耗，口碑维护与变现续费直接相关。",
    outputs: ["客服 SOP（三级响应）", "退款处理记录", "口碑维护清单"],
    template: "客服 SOP 模板：响应时限、退款条件与时限、升级路径、记录字段。",
    checklist: ["退款处理有时限与记录", "常见问题有标准答复", "纠纷有升级路径"],
    gate: "客服退款 SOP 实测过，处理时限达标。",
    pitfalls: ["退款拖延引爆口碑", "客服承诺超出产品能力"],
    caseNote: "团长订单助手（演练）：客服与退款流程为设计稿，无真实用户。",
  },
  iterate: {
    goal: "版本路线与迭代节奏：砍低价值需求，聚焦留存与单位经济。",
    outputs: ["版本路线图", "迭代决策记录"],
    template: "路线图模板：版本目标、需求取舍依据、砍掉清单、复盘结论。",
    checklist: ["每版有明确目标", "低价值需求被砍且有记录", "迭代与指标挂钩"],
    gate: "版本路线有季度记录，取舍可复盘。",
    pitfalls: ["被单个用户需求牵着走", "只加功能不砍功能"],
    caseNote: "团长订单助手（演练）：迭代路线为假设推演。",
  },
  "finance-legal": {
    goal: "财务与合规边界算清：一人公司没有法务财务部门，清单就是防线。",
    outputs: ["月度财务表", "合规清单（隐私 / 税务 / 平台规则）", "储备金计划"],
    template: "合规清单模板：数据隐私、收款税务、平台规则、合同与发票、风险负责人。",
    checklist: ["单位经济算得清", "合规风险有清单与负责人", "储备金与止损线明确"],
    gate: "财务报表与合规清单按月更新，风险有人负责。",
    pitfalls: ["财务法务问题以最贵方式补课", "把演练假设数字当营收"],
    caseNote: "团长订单助手（演练）：无真实营收，财务为假设推演（非专业意见）。",
  },
  "scale-exit": {
    goal: "决定产品长大、转型还是体面关停，关停也是正当决策。",
    outputs: ["季度放大/关停决策记录", "规模化路径与成本测算"],
    template: "决策记录模板：单位经济、增长与留存证据、投入上限、止损条件、结论。",
    checklist: ["决策有数据依据", "止损条件事先写明", "结论可复盘"],
    gate: "放大/关停决策有季度记录，不靠情绪续命。",
    pitfalls: ["沉没成本绑架继续投入", "无止损线无限扩张"],
    caseNote: "团长订单助手（演练）：规模化路径为假设推演，无真实数据。",
  },
};

export const LIFECYCLE: LifecycleStep[] = [
  {
    num: "01", short: "发现机会", productSteps: ["idea", "interview", "competitor"], stages: "关口 0",
    gate: "选题卡 + 访谈记录 + 竞品矩阵齐备，不做清单明确，才进入规划。",
    node: node({
      id: "lc-1-discovery", title: "发现机会", subtitle: "需求洞察与验证", cat: "product",
      stageLabel: "产品全景 · 第 1 / 10 步", level: "必备",
      positioning: "回答「产品从哪里来」：先验证真实痛点，再写代码。下钻 19 步：idea / interview / competitor。",
      principle: "需求验证的本质是低成本证伪：用访谈、竞品拆解与落地页实验，在投入开发前确认有人愿意为结果付费。",
      why: "独立开发最大的浪费不是代码写错，而是做了一个没人要的产品。关口 0 把验证放在一切技术学习之前。",
      implementation: "选题卡记录目标用户与高频痛点；访谈提炼原话证据；竞品矩阵找差异化切口；明确不做清单。",
      techs: ["用户访谈", "竞品矩阵", "落地页验证", "选题卡"],
      knowledge: ["pf-k-idea", "pf-k-interview", "pf-k-competitor", "d10-k1", "biz-market-research"],
      caseNote: "团长订单助手（演练）：选题卡锁定社区团购团长、私房烘焙小商家「微信群接龙整理成表」的痛点，访谈与价格均为假设。",
      prereq: "无（起点）", next: "产品规划",
      practice: ["写一张选题卡：用户、场景、痛点、现有替代方案", "完成 5 次目标用户访谈并提炼原话", "做竞品矩阵并写明不做清单"],
      acceptance: ["能用一句话说清为谁解决什么问题", "有访谈原话而非想象支撑痛点", "不做清单明确且被后续环节引用"],
      deliverables: ["选题卡", "访谈记录", "竞品矩阵", "不做清单"],
      aiHow: "AI 辅助：访谈纪要提炼、竞品信息整理、需求价值评估；判断与取舍由人完成。",
    }),
  },
  {
    num: "02", short: "产品规划", productSteps: ["prd", "pricing"], stages: "Stage 2 / 8 / 9",
    gate: "PRD/SPEC 可被 AI 与人共同执行，免费额度边界与定价假设写清。",
    node: node({
      id: "lc-2-planning", title: "产品规划", subtitle: "定义与商业定价", cat: "product",
      stageLabel: "产品全景 · 第 2 / 10 步", level: "必备",
      positioning: "把验证过的痛点收敛成可执行的规格与商业假设。下钻 19 步：prd / pricing。",
      principle: "SPEC 是人机协作的契约：目标、边界、验收标准写在前面，AI 生成与人工审查才有共同依据。",
      why: "没有规格的 AI 编程会快速产出方向错误的代码；定价与额度边界决定后续支付与防刷设计。",
      implementation: "结构化 PRD/SPEC；价值主张与定价演练；功能优先级与 MVP 切分；免费/付费边界。",
      techs: ["PRD / SPEC", "Roadmap", "定价模型", "用户故事"],
      knowledge: ["pf-k-prd", "pf-k-pricing", "d10-k2", "d10-k3", "d4-k2", "d4-k3", "pf-c-positioning", "pf-c-breakeven", "tpl-1", "gh-k-spec-three"],
      caseNote: "团长订单助手（演练）：免费额度每月 3 团为假设；MVP 只做粘贴接龙解析、表格确认编辑、未付款名单三件事。",
      prereq: "发现机会", next: "产品设计",
      practice: ["用 SPEC 模板写一页规格：目标/边界/验收", "做定价演练并算盈亏平衡", "切分 MVP 与后续版本"],
      acceptance: ["规格含可测的验收标准", "定价假设与成本假设分开标注", "MVP 范围能在两周内交付"],
      deliverables: ["PRD / SPEC", "版本路线图", "定价演练表"],
      aiHow: "AI 辅助：需求澄清追问、用户故事拆解；规格定稿与定价决策由人拍板。",
    }),
  },
  {
    num: "03", short: "产品设计", productSteps: ["ux"], stages: "Stage 1 / 2",
    gate: "核心路径三步到结果，每页四状态（空/载/错/满）齐备，真机可达。",
    node: node({
      id: "lc-3-design", title: "产品设计", subtitle: "交互与视觉原型", cat: "frontend",
      stageLabel: "产品全景 · 第 3 / 10 步", level: "必备",
      positioning: "把规格翻译成用户能走通的界面与状态。下钻 19 步：ux。",
      principle: "信息架构先于视觉：先定页面类型、导航与状态机，再谈样式；移动端触控与无障碍是基本盘而非加分项。",
      why: "全栈产品的大部分失败发生在「用户走不通」而非「后端算不对」；状态设计缺失会让每个异常都变成投诉。",
      implementation: "信息架构与页面清单；线框到高保真；设计令牌；响应式与触控区；空/载/错/满四状态。",
      techs: ["信息架构", "线框原型", "Design System", "响应式设计"],
      knowledge: ["pf-k-ux", "d5-k3", "d5-k4", "d5-k5", "d5-k8", "soc-psych-trust"],
      caseNote: "团长订单助手（演练）：Web 形态、手机浏览器免安装；核心路径「粘贴接龙 → 确认表格 → 复制未付款名单」三步到结果。",
      prereq: "产品规划", next: "技术架构",
      practice: ["画信息架构与页面清单", "为核心页补齐四状态设计", "真机走查触控区与字号"],
      acceptance: ["核心任务三步内到达结果", "每页四状态都有设计稿", "移动端无横向滚动"],
      deliverables: ["交互原型", "设计规范", "多端响应式界面"],
      aiHow: "AI 辅助：原型速建、设计令牌生成、可用性走查；信息架构取舍由人定。",
    }),
  },
  {
    num: "04", short: "技术架构", productSteps: ["tech", "data-api"], stages: "Stage 0 / 3 / 4 / 6 / 8",
    gate: "选型一页纸、实体与 API 契约、权限矩阵三件套齐备。",
    node: node({
      id: "lc-4-architecture", title: "技术架构", subtitle: "选型与数据建模", cat: "backend",
      stageLabel: "产品全景 · 第 4 / 10 步", level: "必备",
      positioning: "在写代码前定下分层、数据模型与接口契约。下钻 19 步：tech / data-api。",
      principle: "架构是约束的集合：层与层之间只通过契约通信，数据归属与权限在模型层定死，后续功能才不会互相污染。",
      why: "AI 能快速生成代码，但生成不出一致性；契约与权限矩阵是防止越权、金额错误等事故的第一道防线。",
      implementation: "技术选型一页纸；五层架构划分；ER 建模与实体定义；OpenAPI 契约；权限矩阵（谁能读/写什么）。",
      techs: ["分层架构", "ER 建模", "OpenAPI 契约", "权限矩阵"],
      knowledge: ["pf-k-tech", "pf-k-data-api", "d6-k1", "d6-k2", "gh-k-harness-map"],
      caseNote: "团长订单助手（演练）：单页应用 + 后端 API + 关系数据库 + 模型 API 抽取 + 对象存储；金额以「分」整数存储，商家数据严格隔离。",
      prereq: "产品设计", next: "全栈开发",
      practice: ["写选型一页纸并记录退出路径", "画 ER 图并标注数据归属", "列 API 契约表与权限矩阵"],
      acceptance: ["每条 API 有鉴权与错误码约定", "实体归属字段明确", "选型理由可追溯到业务约束"],
      deliverables: ["系统架构图", "数据库 ER 模型", "API 契约表"],
      aiHow: "AI 辅助：架构评审、Schema 推导、成本估算；权限与金额规则必须人逐条定。",
    }),
  },
  {
    num: "05", short: "全栈开发", productSteps: ["mvp", "build", "payment"], stages: "Stage 2 / 3 / 7 / 8 / 9",
    gate: "MVP 三件事端到端跑通；支付沙箱 + 小额实付 + 退款对账全通，回调幂等有断言，才进入测试质保。",
    node: node({
      id: "lc-5-development", title: "全栈开发", subtitle: "核心功能与支付集成", cat: "backend",
      stageLabel: "产品全景 · 第 5 / 10 步", level: "必备",
      positioning: "把设计与契约变成可运行的前后端与 AI 链路，并在发布前接好支付闭环。下钻 19 步：mvp / build / payment。",
      principle: "AI 原生开发的纪律：澄清 → SPEC → 计划 → 实现 → 审查 → 交付六环节循环，AI 生成、人定标准并实测验收。支付的本质是状态机 + 幂等：下单、回调验签、权益开通、退款回收、每日对账，任何一步重复执行都不能重复扣费或重复开通。",
      why: "开发速度不再是瓶颈，一致性与可审查性才是；收费闭环在开发期接好，发布后才能直接获客变现，而不是上线了才补支付。",
      implementation: "MVP 切片开发；前端组件/状态/路由；后端 API 与业务逻辑；AI 结构化抽取集成；套餐与权益模型、支付下单与 Webhook、验签与幂等、订阅生命周期、退款与对账 SOP；端到端联调。",
      techs: ["React + TypeScript", "后端 API", "数据库", "LLM 结构化输出", "Agent 协作", "微信支付 / 支付宝", "Webhook 幂等"],
      knowledge: ["pf-k-mvp", "pf-k-build", "pf-k-payment", "gh-k-skill-writing", "gh-k-parallel-review", "gh-k-code-context", "gh-k-browser-verify", "d6-k5", "d10-k4", "biz-global-payment", "biz-mor", "tool-26", "tr-6", "sc-paid"],
      caseNote: "团长订单助手（演练）：AI 只做抽取结构，算账/汇总/状态流转全部确定性代码；解析先落草稿，用户确认后成正式团单。订阅权益与额度为设计稿，明确不做支付通道本身。",
      prereq: "技术架构", next: "测试质保",
      practice: ["按六环节推进一个功能切片", "为 Agent 写一份可复用 Skill/上下文", "端到端联调并记录问题清单", "沙箱跑通下单→回调→开通", "小额实付并完成一次退款", "写对账与退款 SOP"],
      acceptance: ["核心链路在真实浏览器跑通", "代码经审查且类型检查通过", "危险动作（鉴权/金额）有人工确认记录", "回调重放不重复开通", "验签失败不处理", "对账差异有处理流程"],
      deliverables: ["前后端源码仓库", "AI 工作流服务", "联调闭环记录", "支付闭环", "权益/额度系统", "退款对账 SOP"],
      aiHow: "AI 辅助：编码、重构、代码审查、回调处理与排错；人定标准、审危险路径、验签/幂等/金额规则逐条定并写成测试。",
    }),
  },
  {
    num: "06", short: "测试质保", productSteps: ["test"], stages: "Stage 7 / 8",
    gate: "30 样本 golden tasks 通过，越权与金额专项零容忍。",
    node: node({
      id: "lc-6-testing", title: "测试质保", subtitle: "自动化测试与安全", cat: "quality",
      stageLabel: "产品全景 · 第 6 / 10 步", level: "必备",
      positioning: "用自动化门禁证明产品「敢上线」。下钻 19 步：test。",
      principle: "测试分层：单元测逻辑、集成测契约、E2E 测路径、评测集测 AI 输出；门禁前置到提交与合并环节。",
      why: "AI 生成代码的错误率决定了审查不能只靠眼睛；金额与越权类错误一次就足以摧毁信任。",
      implementation: "单元/集成/E2E/API/数据库/安全/性能测试；LLM golden tasks 评测；类型检查与构建门禁；CI 审查分层。",
      techs: ["单元测试", "E2E 回归", "Golden Tasks", "CI 门禁"],
      knowledge: ["pf-k-test", "d8-k1", "d8-k2", "gh-k-golden-tasks", "gh-k-review-ci"],
      caseNote: "团长订单助手（演练）：30 份接龙样本 golden tasks，金额零容忍、解析准确率渐进，失败行标红手动补录。",
      prereq: "全栈开发", next: "部署上线",
      practice: ["为核心逻辑补单元测试", "建 30 样本 golden 评测集", "把类型检查与测试接进 CI"],
      acceptance: ["门禁红时无法合并", "越权用例 A 不能读 B 实测通过", "金额重算一致性有自动化断言"],
      deliverables: ["自动化测试套件", "评测报告", "安全与合规清单"],
      aiHow: "AI 辅助：测试用例生成、E2E 回归、评测执行；验收标准与零容忍项由人定。",
    }),
  },
  {
    num: "07", short: "部署上线", productSteps: ["launch"], stages: "Stage 6 / 9",
    gate: "构建、迁移、健康检查流水线可重复执行；域名/HTTPS/备份/监控/回滚五件套就绪后才对外宣布。",
    node: node({
      id: "lc-7-build-deploy", title: "部署上线", subtitle: "CI/CD 构建与正式发布", cat: "infra",
      stageLabel: "产品全景 · 第 7 / 10 步", level: "必备",
      positioning: "把代码变成可重复发布的生产制品，并让真实用户安全访问。下钻 19 步：launch（构建发布为其子环节）。",
      principle: "发布是流水线而非手工活：提交 → CI → 类型检查 → 测试 → 构建 → 迁移 → 健康检查，每一步可观测、可回滚。上线不是「能打开页面」，而是域名、证书、备份、监控、回滚同时就绪的系统状态。",
      why: "手工部署的不可重复性是线上事故的主要来源；没有监控与备份的上线等于裸奔，第一批用户的故障体验决定口碑起点。",
      implementation: "构建发布子环节：Docker 镜像与构建产物、CI/CD 流水线、数据库迁移、环境分离、灰度与回滚；正式发布：域名与 DNS、HTTPS/SSL、反向代理、日志与监控告警、异地备份与恢复演练、发布复盘。",
      techs: ["Docker", "CI/CD", "数据库迁移", "健康检查", "DNS / HTTPS", "Nginx / Caddy", "监控告警", "备份恢复"],
      knowledge: ["pf-k-launch", "ops-k-docker-prod", "ops-k-nginx-caddy", "ops-k-systemd", "d9-k1", "d9-k2", "tpl-6", "ops-k-monitoring", "ops-k-logs", "ops-k-backup-drill", "d9-k3", "d9-k6"],
      caseNote: "团长订单助手（演练）：尚未上线；部署形态未定版，BaaS/托管与独立云服务器两条路径在「开发交付」视图对比，上线清单按 tpl-6 逐项准备。",
      prereq: "测试质保", next: "推广增长",
      practice: ["把构建与测试接成一条流水线", "演练一次数据库迁移与回滚", "写上线检查清单并逐项打勾", "配置域名、HTTPS 与反向代理", "接通日志、监控与告警并实测", "做一次备份恢复演练"],
      acceptance: ["同一提交可重复构建出同一制品", "迁移失败有回滚路径", "健康检查不过不切流量", "告警能在故障时真实触达", "备份可恢复且演练有记录", "回滚路径演练过一次"],
      deliverables: ["Docker 镜像", "CI/CD 流水线", "上线检查清单", "生产环境", "监控大盘", "上线复盘记录"],
      aiHow: "AI 辅助：IaC/流水线生成、发布风险检查、日志异常归纳；生产变更与证书、防火墙等危险配置由人确认。",
    }),
  },
  {
    num: "08", short: "推广增长", productSteps: ["growth"], stages: "Stage 1",
    gate: "主渠道有转化记录，落地页与内容能持续带来目标用户。",
    node: node({
      id: "lc-10-growth", title: "推广增长", subtitle: "冷启动获客与渠道", cat: "business",
      stageLabel: "产品全景 · 第 8 / 10 步", level: "必备",
      positioning: "让对的人持续发现并开始使用产品。下钻 19 步：growth。",
      principle: "增长是渠道实验而非玄学：选一个主渠道、做可测的落地页与内容、用转化数据决定加码或放弃。",
      why: "没有获客的产品再好也只是自娱自乐；自有阵地（站点/名单）决定增长资产是否属于自己。",
      implementation: "主渠道选择；SEO 与内容；落地页转化；欢迎序列；渠道实验表与复盘。",
      techs: ["SEO", "内容获客", "落地页", "转化记录"],
      knowledge: ["pf-k-growth", "pf-tr-no-traffic", "soc-plat-owned", "soc-psych-proof", "auto-acquisition", "auto-content"],
      caseNote: "团长订单助手（演练）：增长渠道与转化数字均为假设，未真实投放。",
      prereq: "部署上线", next: "数据运营",
      practice: ["选一个主渠道并跑两周实验", "上线落地页并记录转化", "建渠道实验表"],
      acceptance: ["能说清每个新用户的来源", "转化率有真实记录而非感觉", "有自有阵地承接流量"],
      deliverables: ["主渠道实验记录", "落地页", "内容资产"],
      aiHow: "AI 辅助：内容大纲、落地页文案、数据归纳；渠道判断由人做。",
    }),
  },
  {
    num: "09", short: "数据运营", productSteps: ["analytics", "support"], stages: "Stage 9",
    gate: "北极星与周数据表在跑，客服退款 SOP 实测过。",
    node: node({
      id: "lc-11-operations", title: "数据运营", subtitle: "埋点分析、变现与客服", cat: "business",
      stageLabel: "产品全景 · 第 9 / 10 步", level: "必备",
      positioning: "用数据与服务把用户留下来，让已接好的支付持续变现。下钻 19 步：analytics / support。",
      principle: "运营是反馈系统：北极星指标定方向、漏斗定位流失、客服与退款处理信任损耗，三者构成周节奏。",
      why: "获客成本只会涨，留存决定生死；客服响应质量直接影响口碑与续费。",
      implementation: "北极星与漏斗分析；周数据表；留存与回访；三级客服；退款与口碑维护。",
      techs: ["数据分析", "漏斗", "客服体系", "周报自动化"],
      knowledge: ["pf-k-analytics", "pf-k-support", "pf-c-north-star", "pf-c-retention", "biz-support-3tier", "auto-analytics", "auto-support"],
      caseNote: "团长订单助手（演练）：经营统计与报表为部分设计，指标口径待补充（见知识地图缺口 P1）。",
      prereq: "推广增长", next: "迭代规模",
      practice: ["定义北极星并建周数据表", "画漏斗并定位最大流失点", "写客服与退款 SOP 并演练"],
      acceptance: ["每周能说清指标变化原因", "退款处理有时限与记录", "流失原因有分类统计"],
      deliverables: ["周数据表", "漏斗分析", "客服 SOP"],
      aiHow: "AI 辅助：周报生成、客服草稿、流失归纳；数字口径与承诺由人确认。",
    }),
  },
  {
    num: "10", short: "迭代规模", productSteps: ["iterate", "finance-legal", "scale-exit"], stages: "Stage 7 / 9",
    gate: "版本路线、财务合规、放大/关停决策有季度记录。",
    node: node({
      id: "lc-12-scale", title: "迭代规模", subtitle: "持续演进、合规与扩张", cat: "business",
      stageLabel: "产品全景 · 第 10 / 10 步", level: "常用",
      positioning: "决定产品长大、转型还是体面关停。下钻 19 步：iterate / finance-legal / scale-exit。",
      principle: "规模化是单位经济与可靠性的乘积：先算清账与合规边界，再决定投入；关停也是正当决策。",
      why: "一人公司的资源极有限，止损与聚焦比扩张更重要；财务与法务问题会以最贵的方式补课。",
      implementation: "版本路线与迭代节奏；财务报表与储备金；法务合规清单；规模化/接单/关停季度决策。",
      techs: ["版本管理", "财务报表", "合规清单", "决策记录"],
      knowledge: ["pf-k-iterate", "pf-k-finance-legal", "pf-k-scale-exit", "soc-personal-stoploss", "soc-fin-reserve"],
      caseNote: "团长订单助手（演练）：规模化路径为假设推演，无真实营收数据。",
      prereq: "数据运营", next: "回到发现机会（下一轮）",
      practice: ["排版本路线并砍掉低价值需求", "做月度财务表与合规清单", "写季度放大/关停决策记录"],
      acceptance: ["单位经济算得清", "合规风险有清单与负责人", "决策有记录可复盘"],
      deliverables: ["版本路线图", "财务与合规档案", "季度决策记录"],
      aiHow: "AI 辅助：路线整理、财务归纳、风险清单；投入与关停决策由人承担。",
    }),
  },
];

// 19 步 → 所属全景 10 步（唯一主归属，3+2+1+2+3+1+1+1+2+3=19）
export const lifecycleOfProductStep = (stepId: string): LifecycleStep | undefined =>
  LIFECYCLE.find((s) => s.productSteps.includes(stepId));

// ---------------------------------------------------------------- 八大知识领域（入口层）
export interface Domain { node: MapNode; icon: string; layerIds: string[] }
export const DOMAINS: Domain[] = [
  { icon: "monitor", layerIds: ["layer-infra"], node: node({
    id: "domain-1", title: "计算机与数字技术基础", subtitle: "理解底层，打好基础", cat: "infra",
    stageLabel: "八大知识领域 · 1", level: "必备",
    positioning: "Stage 0 主线：环境、目录、架构与运行原理，先能指挥 AI 并看懂它在干什么。",
    principle: "计算机基础决定判断力：文件、进程、网络、编码的模型清楚了，AI 的产出才可审查、报错才可定位。",
    why: "跳过地基直接 Vibe Coding，会在第一个环境问题上失去全部控制感。",
    implementation: "开发环境搭建与验证；命令行与目录结构；Git 存档与回滚；报错阅读方法。",
    techs: ["开发环境", "命令行", "Git", "运行原理"],
    knowledge: ["gh-k-harness-map", "d8-k2"],
    caseNote: "对应 Stage 0（0.1–0.7）；工具生态 13 类中的开发框架与基础设施在此打底。",
    prereq: "会用电脑和浏览器", next: "产品思维与需求工程 / Stage 1",
    practice: ["装好并验证开发环境", "完成一次 Git 提交与回滚", "独立看懂并修复一个报错"],
    acceptance: ["能跑项目、能提交回滚", "能解释一次程序运行过程"],
    deliverables: ["可用环境", "最小项目"],
  })},
  { icon: "lightbulb", layerIds: ["layer-frontend"], node: node({
    id: "domain-2", title: "产品思维与需求工程", subtitle: "发现需求，定义产品", cat: "product",
    stageLabel: "八大知识领域 · 2", level: "必备",
    positioning: "关口 0 + 产品 19 步前段：从写代码的人升级为创造产品的人。",
    principle: "需求工程把模糊愿望变成可验证假设与可执行规格：访谈证据、SPEC 契约、定价假设三件套。",
    why: "AI 放大了执行速度，也放大了做错方向的损失；定义问题的能力成为稀缺资源。",
    implementation: "选题与访谈；竞品与定位；PRD/SPEC；定价与 MVP 切分。",
    techs: ["用户访谈", "SPEC", "定价", "MVP"],
    knowledge: ["d10-k1", "d10-k2", "d10-k3", "d4-k2", "d4-k3", "pf-k-prd"],
    caseNote: "团长订单助手（演练）的选题、定价与 MVP 三件事都在此领域完成定义。",
    prereq: "领域 1 基础", next: "软件工程与系统架构",
    practice: ["写选题卡与访谈记录", "用 SPEC 模板定义一个功能"],
    acceptance: ["规格含验收标准", "不做清单明确"],
    deliverables: ["选题卡", "SPEC 文档"],
  })},
  { icon: "layers", layerIds: ["layer-backend", "layer-data"], node: node({
    id: "domain-3", title: "软件工程与系统架构", subtitle: "设计架构，构建系统", cat: "backend",
    stageLabel: "八大知识领域 · 3", level: "必备",
    positioning: "Stage 3–4 + 架构设计：分层、契约、数据模型与失败设计。",
    principle: "架构用约束换可维护性：层间契约、数据归属、事务与幂等在设计期定死，实现期才不失控。",
    why: "低耦合与可扩展不是审美，而是 AI 持续改代码时不互相打架的前提。",
    implementation: "五层架构划分；API 契约；ER 建模；权限矩阵；失败与重试设计。",
    techs: ["分层架构", "API 契约", "数据建模", "权限设计"],
    knowledge: ["pf-k-tech", "pf-k-data-api", "d6-k1", "d6-k2", "gh-k-harness-map"],
    caseNote: "案例五层架构与实体/API 设计见「实战项目」；均为演练设计稿。",
    prereq: "领域 2", next: "全栈软件开发技术",
    practice: ["画五层架构图并标注连线含义", "列权限矩阵"],
    acceptance: ["每层职责一句话说清", "数据归属无歧义"],
    deliverables: ["架构图", "契约表"],
  })},
  { icon: "code", layerIds: ["layer-frontend", "layer-backend", "layer-data"], node: node({
    id: "domain-4", title: "全栈软件开发技术", subtitle: "掌握技术，独立开发", cat: "frontend",
    stageLabel: "八大知识领域 · 4", level: "必备",
    positioning: "Stage 1–4 主线：打通前端交互、后端业务与数据存储的完整链路。",
    principle: "全栈的本质是一次请求穿透所有层：浏览器 → 前端状态 → API → 业务逻辑 → 数据库 → 返回渲染。",
    why: "能独立交付端到端产品，才有一人公司的完整生产能力。",
    implementation: "HTML/CSS/JS 与 HTTP；React + TypeScript 工程化；后端契约与鉴权；数据库建模迁移。",
    techs: ["React", "TypeScript", "后端 API", "SQL", "ORM"],
    knowledge: ["d5-k3", "d5-k4", "d6-k1", "d6-k3", "d6-k2"],
    caseNote: "案例的登录、导入、创建订单三条流完整穿透此领域（演练设计）。",
    prereq: "Stage 0–1", next: "AI 原生开发与智能体工程",
    practice: ["做一个多页面前端应用", "做带鉴权与权限的后端 API", "给数据库加迁移与备份"],
    acceptance: ["真机可用", "越权实测通过", "改单重算一致"],
    deliverables: ["前端应用", "后端 API", "数据库"],
  })},
  { icon: "bot", layerIds: ["layer-ai", "layer-infra"], node: node({
    id: "domain-5", title: "AI 原生开发与智能体工程", subtitle: "指挥 AI，高效开发", cat: "ai",
    stageLabel: "八大知识领域 · 5", level: "必备",
    positioning: "AI 方法论贯穿层：认知域 d1/d4 + Harness 七件套 + 治理六环节。",
    principle: "Harness 工程：方法、上下文、手脚、刹车、审查评测、并行、省钱七件套，让 Agent 产出可复现、可审查。",
    why: "单人生产力放大的关键不是提示词技巧，而是给 AI 装上工程护栏。",
    implementation: "SPEC 与上下文工程；Skills/AGENTS 写作；并行审查；供应链安全；模型路由与成本。",
    techs: ["Harness", "Skills", "上下文工程", "并行审查"],
    knowledge: ["gh-k-harness-map", "gh-k-skill-writing", "gh-k-spec-three", "gh-k-parallel-review", "gh-k-supply-chain", "d4-k3"],
    caseNote: "落地顺序：方法 → 刹车 → 审查 → 上下文 → 手脚 → 省钱 → 并行（并行最后）。",
    prereq: "领域 4", next: "AI 应用与智能产品工程",
    practice: ["为常用任务写一份 Skill", "跑一次并行审查", "给 Agent 设刹车（危险动作确认）"],
    acceptance: ["AI 产出可复现", "审查记录完整"],
    deliverables: ["Skills 库", "审查流程"],
  })},
  { icon: "sparkles", layerIds: ["layer-ai"], node: node({
    id: "domain-6", title: "AI 应用与智能产品工程", subtitle: "打造智能，创造价值", cat: "ai",
    stageLabel: "八大知识领域 · 6", level: "必备",
    positioning: "Stage 5 + 8：把大模型能力做成可评测、可控成本的产品功能。",
    principle: "AI 功能的工程化：结构化输出定契约、评测集定质量、限额降级定成本、安全边界定风险。",
    why: "Demo 与产品之间隔着评测、成本与失败处理；没有这三样，AI 功能上线即失控。",
    implementation: "LLM API 与流式；结构化输出与 Tool Calling；RAG 数据管线；Agent 编排；评测与注入防护。",
    techs: ["LLM API", "结构化输出", "RAG", "Agent", "评测集"],
    knowledge: ["d7-k1", "d7-k2", "d7-k3", "d7-k7", "d7-k8", "gh-k-golden-tasks", "d9-k4", "d9-k5"],
    caseNote: "案例导入订单的 AI 解析与 AI 经营报告在此领域；AI 只抽取结构，算账用确定性代码（演练）。",
    prereq: "Stage 3–5 + 7 门禁意识", next: "质量安全与可靠性工程",
    practice: ["做一个结构化输出功能并校验", "建 golden 评测集", "算清单用户 AI 成本"],
    acceptance: ["输出结构校验通过率可测", "失败有降级路径", "成本账可算"],
    deliverables: ["AI 功能", "评测集", "成本账"],
  })},
  { icon: "shield", layerIds: ["layer-infra"], node: node({
    id: "domain-7", title: "软件质量、安全与可靠性工程", subtitle: "保证质量，安全可靠", cat: "quality",
    stageLabel: "八大知识领域 · 7", level: "必备",
    positioning: "Stage 7 + 9：测试、门禁、审查、可观测与故障恢复。",
    principle: "可靠性来自护栏而非小心：自动化测试、构建门禁、日志约束与恢复演练共同兜底。",
    why: "AI 加速产出的同时加速产错；没有质量护栏，速度就是风险。",
    implementation: "测试分层；类型与构建门禁；代码审查分层 CI；密钥治理；日志监控告警；备份回滚。",
    techs: ["测试分层", "CI 门禁", "可观测性", "备份恢复"],
    knowledge: ["d8-k1", "d8-k2", "d8-k5", "d8-k6", "d8-k7", "gh-k-review-ci", "pf-k-test"],
    caseNote: "案例验收口径：30 样本 golden、金额零容忍、数据隔离实测（演练标准）。",
    prereq: "任一可运行项目", next: "云交付与持续运营",
    practice: ["把测试接进 CI 门禁", "做一次恢复演练", "给日志定脱敏规范"],
    acceptance: ["门禁红无法合并", "故障可定位", "恢复有记录"],
    deliverables: ["测试套件", "门禁流水线", "故障手册"],
  })},
  { icon: "cloud", layerIds: ["layer-infra"], node: node({
    id: "domain-8", title: "软件交付、云基础设施与持续运营", subtitle: "上线运行，长期发展", cat: "infra",
    stageLabel: "八大知识领域 · 8", level: "必备",
    positioning: "Stage 6 + 9 + 出海十系统：从本地代码到全球用户的最后一公里。",
    principle: "交付是长期状态：部署、域名、证书、监控、成本与合规构成持续运营系统，而非一次性动作。",
    why: "产品活在生产环境里；运维与成本能力决定它能活多久、走多远。",
    implementation: "Linux/Docker/Nginx/HTTPS；BaaS 与自建选型；监控告警与回滚；出海经营十系统。",
    techs: ["Linux", "Docker", "Nginx", "HTTPS", "云服务器"],
    knowledge: ["ops-k-server-selection", "ops-k-linux-daily", "ops-k-nginx-caddy", "d9-k2", "tool-24", "tool-25"],
    caseNote: "案例部署双方案对比见「开发交付」；出海十系统见「商业运营」。",
    prereq: "Stage 3", next: "回到产品发现（螺旋迭代）",
    practice: ["部署一个可公开访问的版本", "接通监控告警", "算月度云成本账"],
    acceptance: ["能回滚、有告警", "成本可控可解释"],
    deliverables: ["线上版本", "运维手册"],
  })},
];

// ---------------------------------------------------------------- 全栈系统架构五层
export interface Layer { node: MapNode; items: string[]; summary: string }
export const LAYERS: Layer[] = [
  { summary: "用户 / Web / 移动端 / 多端协同", items: ["用户与场景", "浏览器", "HTML / CSS", "JavaScript / TypeScript", "React 组件", "路由", "表单", "状态管理", "API 请求", "缓存", "性能优化", "响应式"], node: node({
    id: "layer-frontend", title: "用户与展示层", subtitle: "前端层", cat: "frontend",
    stageLabel: "全栈系统架构 · A 层", level: "必备", status: "已设计（演练）",
    positioning: "用户真正触摸到的部分：页面、组件、状态与请求。",
    principle: "前端是状态机：把服务端数据、用户输入、加载与错误状态组织成可预测的界面，四状态（空/载/错/满）缺一不可。",
    why: "用户对产品的全部判断来自这一层；触控、性能与无障碍直接决定留存。",
    implementation: "React + TypeScript 组件化；路由与表单；状态管理；API 请求与缓存；响应式与真机验证。",
    techs: ["React", "TypeScript", "组件化", "状态管理"],
    knowledge: ["d5-k3", "d5-k4", "d5-k5", "d5-k8", "pf-k-ux", "gh-k-browser-verify"],
    caseNote: "案例（演练）：单页应用、手机浏览器免安装；表格/图表/批量操作 UI 为待补充缺口（P1）。",
    prereq: "Stage 1 网页基础", next: "后端应用层",
    practice: ["做多页面应用并真机验证", "为核心页补四状态"],
    acceptance: ["核心路径三步到结果", "移动端无横向滚动"],
  })},
  { summary: "API 服务 + 业务逻辑 + 权限控制", items: ["HTTP / API", "REST / RPC", "路由与控制器", "参数验证", "业务逻辑 Service", "数据访问", "身份认证", "权限控制", "错误处理", "事务", "幂等", "并发控制", "限流 / 重试 / 超时", "后台任务"], node: node({
    id: "layer-backend", title: "后端应用层", subtitle: "应用层", cat: "backend",
    stageLabel: "全栈系统架构 · B 层", level: "必备", status: "已设计（演练）",
    positioning: "业务规则的唯一真相源：鉴权、校验、事务、幂等都在这里定死。",
    principle: "后端契约思维：每个请求先验身份、再验参数、再验归属，最后在事务里改数据；失败路径与成功路径同等重要。",
    why: "前端校验只是体验，后端校验才是安全；金额与权限规则放错层，事故只是时间问题。",
    implementation: "REST API 与契约；认证（你是谁）与授权（你能做什么）分离；事务与幂等键；限流超时重试；后台 Worker。",
    techs: ["REST API", "Session / Token", "事务", "幂等", "后台任务"],
    knowledge: ["d6-k1", "d6-k3", "d6-k5", "d6-k6", "d6-k7", "pf-k-data-api", "tr-10"],
    caseNote: "案例（演练）：POST /api/parse 带幂等键防重复扣额度；PATCH 改数量服务端重算金额。",
    prereq: "Stage 2 前端工程化", next: "数据工程层",
    practice: ["写 API 契约表与权限矩阵", "越权实测 A 不能读 B", "给写接口加幂等键"],
    acceptance: ["未授权请求全部被拒", "重复提交不重复生效"],
  })},
  { summary: "数据库 + 缓存 + 数据分析", items: ["关系型数据库", "SQL", "PostgreSQL / SQLite / MySQL", "数据建模 / ER 图", "主键与外键", "索引与约束", "ORM", "数据迁移", "事务", "Redis 缓存", "向量数据库", "RAG 存储", "备份与恢复"], node: node({
    id: "layer-data", title: "数据工程层", subtitle: "数据层", cat: "data",
    stageLabel: "全栈系统架构 · C 层", level: "必备", status: "已设计（演练）",
    positioning: "产品记忆的所在：建模、迁移、隔离、备份。",
    principle: "数据模型即业务模型：实体、关系、归属与约束在表结构里表达，金额用整数分、状态用枚举、删除用软删。",
    why: "代码可以重写，数据丢了就是事故；多租户隔离做错一处，全部用户数据互相可见。",
    implementation: "ER 建模与范式取舍；索引与约束；ORM 与迁移；多租户归属过滤；缓存与向量检索；异地备份恢复演练。",
    techs: ["PostgreSQL / SQLite", "SQL", "ORM", "迁移", "Redis", "向量检索"],
    knowledge: ["d6-k2", "d8-k6", "ops-k-db-ops", "ops-k-backup-drill", "tool-20", "tool-21"],
    caseNote: "案例（演练）：商家、团单、订单行、订阅与额度四类实体；金额以分存储；商品/客户表为蓝图扩展。",
    prereq: "Stage 3 后端", next: "AI 与外部服务层",
    practice: ["画 ER 图并标注归属", "写一次可回滚迁移", "做备份恢复演练"],
    acceptance: ["跨租户查询被过滤", "恢复演练有记录"],
  })},
  { summary: "大模型 + RAG + 智能体 + 工作流", items: ["LLM API", "Prompt", "结构化输出", "Tool Calling", "Agent", "RAG / Embedding", "模型评测", "支付服务", "邮件 / 短信", "OAuth", "Webhook", "文件存储", "CDN", "第三方 API"], node: node({
    id: "layer-ai", title: "AI 与外部服务层", subtitle: "AI 层", cat: "ai",
    stageLabel: "全栈系统架构 · D 层", level: "必备", status: "部分设计",
    positioning: "把智能与外部能力接入产品：模型、支付、存储、通知。",
    principle: "外部服务都是不可靠依赖：结构化输出定契约、Webhook 验签幂等、超时重试与降级定边界、成本账定上限。",
    why: "AI 与支付是价值放大器也是风险放大器；没有评测与降级，功能越强事故越大。",
    implementation: "LLM 结构化抽取；RAG 管线；支付下单与回调；对象存储与文件校验；额度与防刷；失败降级到确定性结果。",
    techs: ["LLM API", "结构化输出", "RAG", "Webhook", "对象存储"],
    knowledge: ["d7-k1", "d7-k2", "d7-k3", "d7-k7", "d7-k8", "d6-k4", "d6-k5", "tool-26", "d9-k4", "d9-k5"],
    caseNote: "案例（演练）：AI 只抽取结构、算账确定性代码；OAuth/短信/CDN 无确证条目，为待补充（P1）。",
    prereq: "Stage 3–5", next: "工程与基础设施层",
    practice: ["结构化输出加校验与重试", "Webhook 验签幂等实测", "算单用户 AI 成本并设限额"],
    acceptance: ["模型失败有降级", "回调重放不重复生效", "成本可算可限"],
  })},
  { summary: "云服务器 + Docker + 监控 + 安全", items: ["IDE / AI 编程工具", "Git / GitHub", "包管理器", "构建工具", "自动化测试", "代码审查", "CI/CD", "Linux / Docker / Nginx", "云服务器", "DNS / HTTPS / SSL", "日志 / 监控 / 告警", "安全", "备份 / 故障恢复"], node: node({
    id: "layer-infra", title: "工程与基础设施层", subtitle: "基础设施", cat: "infra",
    stageLabel: "全栈系统架构 · E 层", level: "必备", status: "已设计（演练）",
    positioning: "让产品被构建、发布、观测与恢复的工程底座。",
    principle: "基础设施即纪律：应用只绑 127.0.0.1 由反向代理对外、数据库不开公网、日志不打秘密、备份异地且演练。",
    why: "这一层决定产品活得稳不稳、故障时恢复快不快、成本是否可控。",
    implementation: "Git 与审查 CI；构建门禁；Docker/systemd；反向代理与证书；日志监控告警；备份与回滚。",
    techs: ["Git / GitHub", "CI/CD", "Docker", "Linux", "Nginx", "监控告警"],
    knowledge: ["ops-k-server-selection", "ops-k-linux-daily", "ops-k-ssh", "ops-k-users-firewall", "ops-k-nginx-caddy", "ops-k-logs", "ops-k-monitoring", "d8-k1", "d8-k2", "d8-k5", "d8-k7", "gh-k-review-ci", "gh-k-supply-chain", "tool-23", "tool-24", "tool-25"],
    caseNote: "案例（演练）：BaaS/托管 vs 独立云服务器双方案对比见「开发交付」，尚未定版部署。",
    prereq: "Stage 0 / 6", next: "回到产品全景迭代",
    practice: ["流水线加类型与测试门禁", "配置反向代理与 HTTPS", "告警实测触达"],
    acceptance: ["故障可定位可回滚", "秘密不进日志与仓库"],
  })},
];

export const GUARDS: MapNode[] = [
  node({ id: "guard-test", title: "工程保障 · 测试", cat: "quality", stageLabel: "全栈系统架构 · 工程保障", level: "必备",
    positioning: "单测、接口测试与 E2E 回归全覆盖，保障每次提交可靠。",
    principle: "测试分层与门禁前置：逻辑用单测、契约用集成、路径用 E2E、AI 输出用 golden 评测。",
    why: "AI 产出速度越快，自动化验证越是唯一能跟上的审查方式。",
    implementation: "单元/集成/E2E/API/安全/性能测试接入 CI，门禁红无法合并。",
    techs: ["单元测试", "E2E", "Golden Tasks"], knowledge: ["d8-k1", "pf-k-test", "gh-k-golden-tasks"],
    practice: ["给核心逻辑补单测", "建 golden 评测集"], acceptance: ["门禁生效", "回归自动跑"] }),
  node({ id: "guard-security", title: "工程保障 · 安全", cat: "quality", stageLabel: "全栈系统架构 · 工程保障", level: "必备",
    positioning: "权限校验、密钥隔离、数据脱敏与注入防护。",
    principle: "安全是默认拒绝：鉴权授权分离、最小权限、秘密不进代码与日志、输入永远不可信。",
    why: "一次越权或密钥泄漏足以终结一人公司产品。",
    implementation: "权限矩阵、越权实测、密钥治理、依赖供应链审查、AI 注入防护。",
    techs: ["RBAC", "密钥治理", "供应链安全"], knowledge: ["d6-k7", "d8-k5", "gh-k-supply-chain", "d7-k8", "tr-10"],
    practice: ["越权实测", "密钥轮换演练"], acceptance: ["A 不能读 B", "仓库无秘密"] }),
  node({ id: "guard-monitor", title: "工程保障 · 监控", cat: "quality", stageLabel: "全栈系统架构 · 工程保障", level: "必备",
    positioning: "日志、指标、告警三位一体可观测性。",
    principle: "先能看见问题，才谈得上修复：结构化日志、关键指标、告警触达、故障手册。",
    why: "用户报告的故障只是冰山一角；没有监控等于靠用户当传感器。",
    implementation: "日志规范与脱敏、监控大盘、告警阈值与触达、Runbook。",
    techs: ["日志", "指标", "告警"], knowledge: ["ops-k-logs", "ops-k-monitoring", "d8-k7", "ops-k-incident"],
    practice: ["接通告警并实测", "写故障 Runbook"], acceptance: ["故障先于用户被发现"] }),
  node({ id: "guard-cicd", title: "工程保障 · CI/CD", cat: "quality", stageLabel: "全栈系统架构 · 工程保障", level: "必备",
    positioning: "自动化构建、审查门禁、灰度发布与一键回滚。",
    principle: "发布流水线化：提交触发检查、合并需要门禁、上线可灰度、回滚有预案。",
    why: "手工发布不可重复、不可审计，是线上事故温床。",
    implementation: "CI 类型/测试/构建、审查分层、部署与迁移、健康检查、回滚。",
    techs: ["CI/CD", "构建门禁", "灰度回滚"], knowledge: ["gh-k-review-ci", "d8-k2", "d9-k6", "pf-k-launch"],
    practice: ["流水线加门禁", "演练回滚"], acceptance: ["发布可重复可回滚"] }),
  node({ id: "guard-standard", title: "工程保障 · 规范", cat: "quality", stageLabel: "全栈系统架构 · 工程保障", level: "常用",
    positioning: "强类型、Lint、提交约定与 API 契约等工程规范。",
    principle: "规范是给 AI 与未来自己的护栏：类型即文档、契约即边界、约定即审查基线。",
    why: "没有规范，AI 每次生成都是新风格，代码库迅速不可维护。",
    implementation: "TypeScript 强类型、Lint 规则、Commit 约定、契约表维护、Skills 写作规范。",
    techs: ["TypeScript", "Lint", "API 契约"], knowledge: ["d8-k2", "gh-k-skill-writing", "d6-k1"],
    practice: ["定类型与 Lint 门禁", "维护契约表"], acceptance: ["风格一致可审查"] }),
];

// ---------------------------------------------------------------- 团长订单助手案例（设计演练，虚构）
export const CASE_INTRO = {
  title: "团长订单助手 SaaS",
  badge: "设计演练案例（虚构）",
  desc: "帮社区团购团长、私房烘焙小商家把微信群接龙订单整理成表、算金额、列未付款名单。它是产品生产 19 步的贯穿演练案例，不是已实现、已上线的软件；人数、价格、转化均为假设。",
  mvp: ["粘贴接龙解析", "表格确认编辑", "未付款名单复制 + 导出"],
  notDo: ["商城", "支付通道", "配送", "库存", "自动催付发送（只生成可复制名单）"],
  decisions: [
    "Web 形态，手机浏览器免安装，暂不做小程序",
    "AI 只做抽取结构，算账 / 汇总 / 状态流转全部确定性代码",
    "金额以「分」整数存储，商家数据严格隔离",
    "解析先落草稿，用户确认后成正式团单",
    "免费额度每月 3 团（演练假设），手机号 / 邮箱验证码注册（设计）",
  ],
};

export interface CaseFeature { name: string; status: Status; anchor: string }
export const CASE_FEATURES: CaseFeature[] = [
  { name: "用户注册与登录", status: "已设计（演练）", anchor: "d6-k3 · 阶段 3.2" },
  { name: "用户工作台", status: "已设计（演练）", anchor: "pf-k-ux · d5-k3" },
  { name: "商品管理", status: "蓝图扩展", anchor: "d6-k2 建模（通用支撑）" },
  { name: "客户管理", status: "蓝图扩展", anchor: "d5-k3 页面类型（通用支撑）" },
  { name: "订单管理", status: "已设计（演练）", anchor: "pf-k-data-api" },
  { name: "微信群接龙文本导入", status: "已设计（演练）", anchor: "pf-k-mvp · d7-k3" },
  { name: "文件上传", status: "部分设计", anchor: "d6-k4 · 阶段 3.4" },
  { name: "AI 订单识别与结构化解析", status: "已设计（演练）", anchor: "d7-k3 · gh-k-golden-tasks" },
  { name: "订单数据校验", status: "已设计（演练）", anchor: "pf-k-test · d6-k1" },
  { name: "自动计算订单金额", status: "已设计（演练）", anchor: "确定性代码 · 金额以分存储" },
  { name: "未付款订单识别", status: "已设计（演练）", anchor: "GET /api/groups/:id/unpaid（设计）" },
  { name: "订单状态管理", status: "已设计（演练）", anchor: "状态机设计 · pf-k-data-api" },
  { name: "经营数据统计", status: "部分设计", anchor: "pf-k-analytics" },
  { name: "经营报表", status: "部分设计", anchor: "pf-k-analytics · auto-analytics" },
  { name: "支付和订阅", status: "已设计（演练）", anchor: "pf-k-payment · d6-k5" },
  { name: "用户通知", status: "部分设计", anchor: "阶段 3.6（原则提及）" },
  { name: "多用户数据隔离", status: "已设计（演练）", anchor: "阶段 4.4 · tr-10" },
  { name: "系统管理与后台任务", status: "部分设计", anchor: "阶段 3.6 · 后台 Worker 设计" },
];

export interface FlowStep { title: string; kind: "用户" | "前端" | "API" | "后端" | "数据" | "外部" | "Worker"; detail: string }
export interface CaseFlow {
  id: string; title: string; subtitle: string; goal: string; icon: string;
  steps: FlowStep[]; frontend: string[]; apis: string[]; tables: string[];
  external: string[]; errors: string[]; knowledge: string[]; acceptance: string[];
}
export const CASE_FLOWS: CaseFlow[] = [
  {
    id: "flow-login", title: "用户登录", subtitle: "身份认证与权限", icon: "user",
    goal: "让团长安全进入自己的工作台，且只能看到自己的数据。认证回答「你是谁」，授权回答「你能做什么」，两者不可混为一谈。",
    steps: [
      { title: "输入账号与验证码", kind: "用户", detail: "手机号/邮箱 + 验证码（演练设计）" },
      { title: "前端校验", kind: "前端", detail: "格式校验、四状态反馈、防重复提交" },
      { title: "登录 API", kind: "API", detail: "POST 登录/验证码接口（设计）" },
      { title: "身份验证", kind: "后端", detail: "校验验证码有效期与尝试次数，限流防刷" },
      { title: "用户数据查询", kind: "数据", detail: "users 表按账号查询，不存在则注册" },
      { title: "Session / Token 建立", kind: "后端", detail: "建立会话，设定过期与吊销策略" },
      { title: "权限确认", kind: "后端", detail: "按权限矩阵确定可访问资源范围" },
      { title: "返回用户信息", kind: "API", detail: "返回身份与权益摘要，不回敏感字段" },
      { title: "前端更新状态", kind: "前端", detail: "进入工作台，路由守卫接管未登录访问" },
    ],
    frontend: ["登录表单", "四状态（空/载/错/满）", "路由守卫"],
    apis: ["POST /api/auth/code（设计）", "POST /api/auth/login（设计）"],
    tables: ["users（设计）", "sessions（设计）"],
    external: ["短信/邮件服务（待补充，无确证条目）"],
    errors: ["验证码错误/过期：明确提示与重试间隔", "频繁尝试：限流锁定", "会话过期：无感刷新或回登录页"],
    knowledge: ["d6-k3", "pf-k-data-api", "tr-10", "soc-law-privacy"],
    acceptance: ["越权实测：A 不能读 B 的任何数据", "登录失败不泄漏账号是否存在", "会话过期行为符合设计"],
  },
  {
    id: "flow-import", title: "导入订单", subtitle: "接龙导入与 AI 解析", icon: "upload",
    goal: "把微信群接龙文本变成可确认的结构化订单草稿——案例核心链。AI 只抽取结构，金额与状态由确定性代码计算。",
    steps: [
      { title: "粘贴接龙 / 上传文件", kind: "用户", detail: "MVP 为粘贴文本，文件版为部分设计" },
      { title: "格式与大小校验", kind: "前端", detail: "长度、格式预检，失败即时提示" },
      { title: "上传 / 解析 API", kind: "API", detail: "POST /api/parse，带幂等键防重复扣额度" },
      { title: "身份与权限校验", kind: "后端", detail: "确认登录态与剩余额度" },
      { title: "创建解析任务", kind: "后端", detail: "任务落库，异步处理可重试" },
      { title: "Worker 解析", kind: "Worker", detail: "AI 结构化抽取 + 规则兜底，输出过结构校验" },
      { title: "数据校验", kind: "后端", detail: "数量/金额/重复校验，失败行标记" },
      { title: "草稿落库", kind: "数据", detail: "解析结果先成草稿，不直接成单" },
      { title: "用户确认编辑", kind: "用户", detail: "表格确认，失败行标红手动补录" },
      { title: "事务写入正式订单", kind: "数据", detail: "确认后事务写入 orders / order_items" },
      { title: "返回并展示结果", kind: "前端", detail: "汇总金额与未付款名单即时可见" },
    ],
    frontend: ["粘贴/上传区", "草稿确认表格", "失败行标红与补录"],
    apis: ["POST /api/parse（幂等键）", "POST /api/groups/:id/confirm（设计）"],
    tables: ["groups 团单（设计）", "orders / order_items（设计）", "parse_tasks（设计）"],
    external: ["LLM API（结构化输出）", "对象存储（文件版）"],
    errors: ["解析失败行：标红保留原文，手动补录", "重复提交：幂等键拦截，不重复扣额度", "额度不足：明确提示与升级路径", "模型超时：重试后降级为规则解析"],
    knowledge: ["d7-k3", "d6-k4", "pf-k-mvp", "pf-k-build", "pf-k-test", "gh-k-golden-tasks"],
    acceptance: ["30 样本 golden tasks 达标", "金额计算零容忍（以分断言）", "重复提交不重复扣额度"],
  },
  {
    id: "flow-create", title: "创建订单", subtitle: "计算与校验", icon: "calc",
    goal: "手动建单与改单时，金额永远由服务端按规则重算，数据归属永远被校验。",
    steps: [
      { title: "前端提交订单", kind: "前端", detail: "表单校验数量、单价、付款状态" },
      { title: "订单 API", kind: "API", detail: "POST / PATCH /api/orders/:id（设计）" },
      { title: "参数校验", kind: "后端", detail: "类型、范围、枚举合法性" },
      { title: "权限与归属验证", kind: "后端", detail: "订单必须属于当前商家" },
      { title: "业务规则检查", kind: "后端", detail: "金额服务端重算、状态机合法迁移" },
      { title: "数据库写入", kind: "数据", detail: "事务内写订单行与汇总" },
      { title: "事务提交", kind: "数据", detail: "全部成功才提交，失败回滚" },
      { title: "返回结果", kind: "API", detail: "返回重算后的金额与状态" },
      { title: "前端刷新", kind: "前端", detail: "列表与未付款名单同步更新" },
    ],
    frontend: ["订单表单", "订单列表", "未付款名单"],
    apis: ["PATCH /api/orders/:id（改数量自动重算）", "GET /api/groups/:id/unpaid"],
    tables: ["orders（设计）", "order_items（设计）"],
    external: ["无"],
    errors: ["并发改单：版本校验冲突提示", "非法状态迁移：拒绝并说明", "金额不一致：以服务端重算为准"],
    knowledge: ["pf-k-data-api", "d6-k1", "d6-k2", "tr-10"],
    acceptance: ["改单重算一致性有断言", "重复提交不产生重复订单", "跨商家改单被拒绝"],
  },
  {
    id: "flow-payment", title: "支付订阅", subtitle: "会员与权益", icon: "card",
    goal: "团长为额度与高级功能付费，权益开通准确、退款可回收、对账可追溯。案例不做支付通道本身。",
    steps: [
      { title: "选择套餐", kind: "用户", detail: "免费额度与付费套餐对比（假设定价）" },
      { title: "创建支付订单", kind: "后端", detail: "生成订单号与金额快照" },
      { title: "调用支付服务", kind: "外部", detail: "微信支付/支付宝或 MoR（选型设计）" },
      { title: "用户完成支付", kind: "用户", detail: "在支付渠道内完成付款" },
      { title: "Webhook 回调", kind: "外部", detail: "渠道服务端通知，而非前端跳转为准" },
      { title: "后端验签", kind: "后端", detail: "签名校验失败直接拒绝" },
      { title: "幂等处理", kind: "后端", detail: "同一回调重放不重复开通" },
      { title: "更新订阅权益", kind: "数据", detail: "额度与到期时间事务更新" },
      { title: "返回支付状态", kind: "前端", detail: "前端轮询/刷新确认权益生效" },
    ],
    frontend: ["套餐页", "支付状态页", "额度展示"],
    apis: ["POST /api/billing/orders（设计）", "POST /api/billing/webhook（设计）"],
    tables: ["subscriptions（设计）", "payment_orders（设计）", "quota_ledger（设计）"],
    external: ["微信支付 / 支付宝（tool-26）", "或 MoR 全球收款"],
    errors: ["回调重放：幂等拦截", "验签失败：拒绝并告警", "退款：回收权益并记录", "续费失败：宽限期后降级", "对账差异：每日对账处理"],
    knowledge: ["pf-k-payment", "d6-k5", "tr-6", "biz-global-payment", "biz-mor", "sc-paid"],
    acceptance: ["PAY_WEBHOOK_CHECKS 6 项全过", "小额实付与退款全通", "对账差异有 SOP"],
  },
  {
    id: "flow-report", title: "经营分析", subtitle: "AI 经营报告", icon: "chart",
    goal: "把经营数据变成可读报告：数字由确定性代码聚合，AI 只负责表达，失败时降级为纯统计。",
    steps: [
      { title: "发起报告请求", kind: "用户", detail: "选择时间范围生成经营报告" },
      { title: "权限检查", kind: "后端", detail: "确认身份、权益与额度" },
      { title: "读取业务数据", kind: "数据", detail: "按商家归属过滤订单数据" },
      { title: "数据整理聚合", kind: "后端", detail: "确定性代码算汇总、趋势、未付款率" },
      { title: "构建 Prompt", kind: "后端", detail: "只喂聚合结果，不喂原始敏感数据" },
      { title: "调用模型", kind: "外部", detail: "LLM 生成解读与建议" },
      { title: "结构化输出校验", kind: "后端", detail: "结构与数字引用校验，不过则重试/降级" },
      { title: "结果持久化", kind: "数据", detail: "报告与数据快照一并保存可追溯" },
      { title: "返回前端展示", kind: "前端", detail: "图表 + 解读，标注数据范围" },
    ],
    frontend: ["报表页", "图表组件", "报告展示"],
    apis: ["POST /api/reports（设计）", "GET /api/reports/:id（设计）"],
    tables: ["reports（设计）", "orders 聚合视图（设计）"],
    external: ["LLM API"],
    errors: ["模型失败：降级为确定性统计报告", "额度/成本超限：排队或拒绝并提示", "数字不可溯源：拦截展示"],
    knowledge: ["pf-k-analytics", "auto-analytics", "d7-k2", "d7-k3", "d7-k7", "d9-k4", "d9-k5", "sc-cost"],
    acceptance: ["报告数字可溯源到聚合结果", "失败降级可用", "单用户成本可算"],
  },
];

// ---------------------------------------------------------------- 开发交付
export const DELIVERY_STAGES: MapNode[] = [
  node({ id: "dl-1", title: "需求规划与设计", cat: "product", stageLabel: "开发交付 · 1 / 6", level: "必备",
    positioning: "将业务目标转化为清晰可执行的 Spec 规格书与组件设计稿，消除研发歧义。",
    principle: "规格先行：澄清 → SPEC → 计划，AI 与人共享同一份契约再动手。",
    why: "歧义在编码期放大十倍，在规格期消除最便宜。",
    implementation: "需求澄清、SPEC 写作、任务拆解、架构与组件设计。",
    techs: ["SPEC", "任务拆解", "架构设计"], knowledge: ["d4-k2", "d4-k3", "gh-k-spec-three", "tpl-1"],
    practice: ["写一页 SPEC 并评审"], acceptance: ["验收标准可测"] }),
  node({ id: "dl-2", title: "AI 辅助开发与编码", cat: "ai", stageLabel: "开发交付 · 2 / 6", level: "必备",
    positioning: "基于上下文工程驱动 AI 完成模块化编码、类型约束与代码评审。",
    principle: "Harness 七件套护航：方法、上下文、刹车、审查让 Agent 产出可复现。",
    why: "裸用 AI 编程的速度会被返工吃掉；工程化协作才是真加速。",
    implementation: "Skills/AGENTS 上下文、任务切片、并行审查、浏览器验证。",
    techs: ["AI Coding Agent", "Skills", "代码审查"], knowledge: ["pf-k-build", "gh-k-harness-map", "gh-k-skill-writing", "gh-k-parallel-review", "gh-k-browser-verify"],
    practice: ["写一份可复用 Skill", "跑一次并行审查"], acceptance: ["产出可复现可审查"] }),
  node({ id: "dl-3", title: "测试验证与质量保障", cat: "quality", stageLabel: "开发交付 · 3 / 6", level: "必备",
    positioning: "自动运行单元测试、浏览器回归及 AI 输出准确率评测，严把上线质量关。",
    principle: "测试分层 + golden 评测 + 构建门禁，质量靠系统不靠自觉。",
    why: "金额与越权类错误零容忍，必须自动化断言。",
    implementation: "单测/集成/E2E/API/安全/性能测试，LLM 评测集，CI 门禁。",
    techs: ["测试分层", "E2E", "评测集"], knowledge: ["pf-k-test", "d8-k1", "d8-k2", "gh-k-golden-tasks", "gh-k-review-ci"],
    practice: ["建 30 样本 golden 集"], acceptance: ["门禁红无法合并"] }),
  node({ id: "dl-4", title: "构建发布与部署", cat: "infra", stageLabel: "开发交付 · 4 / 6", level: "必备",
    positioning: "代码合并即触发自动化构建、迁移与健康检查，灰度发布可回滚。",
    principle: "发布流水线化：构建、迁移、健康检查、切流、回滚每步可观测。",
    why: "手工发布不可重复，是事故温床。",
    implementation: "CI 构建、Docker 镜像、数据库迁移、灰度与回滚、上线清单。",
    techs: ["CI/CD", "Docker", "迁移", "灰度"], knowledge: ["pf-k-launch", "ops-k-docker-prod", "ops-k-systemd", "tpl-6", "d9-k6"],
    practice: ["演练一次回滚"], acceptance: ["发布可重复可回滚"] }),
  node({ id: "dl-5", title: "监控运维与故障处理", cat: "infra", stageLabel: "开发交付 · 5 / 6", level: "必备",
    positioning: "追踪接口延迟、错误堆栈与 Token 消耗，异常告警并定位根因。",
    principle: "可观测性先行：日志、指标、告警、Runbook 构成故障响应系统。",
    why: "线上问题不可避免，恢复速度决定损失大小。",
    implementation: "日志规范、监控告警、备份恢复演练、安全更新、容量与成本管理。",
    techs: ["日志", "监控告警", "Runbook", "备份"], knowledge: ["ops-k-logs", "ops-k-monitoring", "ops-k-incident", "ops-k-backup-drill", "ops-k-cost-ledger", "d8-k7"],
    practice: ["告警实测触达", "恢复演练"], acceptance: ["故障可定位可恢复"] }),
  node({ id: "dl-6", title: "数据分析与迭代优化", cat: "business", stageLabel: "开发交付 · 6 / 6", level: "常用",
    positioning: "围绕留存、活跃与转化持续假设验证，形成产品演进飞轮。",
    principle: "数据驱动迭代：北极星定方向、漏斗找流失、实验定取舍。",
    why: "没有数据反馈的迭代只是换一种方式猜。",
    implementation: "指标体系、周数据表、漏斗分析、版本路线与决策记录。",
    techs: ["数据分析", "漏斗", "版本管理"], knowledge: ["pf-k-analytics", "pf-k-iterate", "pf-c-north-star", "pf-c-retention"],
    practice: ["建周数据表"], acceptance: ["迭代有数据依据"] }),
];

export const QA_ITEMS = ["单元测试", "集成测试", "E2E 测试", "API 测试", "数据库测试", "安全测试", "性能测试", "代码质量", "内容质量", "验收测试"];
export const PIPELINE_STEPS = [
  { title: "代码提交", log: "git push → 触发流水线" },
  { title: "GitHub 审查", log: "PR 审查分层：人工 + AI 并行审查" },
  { title: "CI 类型检查", log: "tsc --noEmit 通过" },
  { title: "自动化测试", log: "单测 / 集成 / E2E / golden 评测" },
  { title: "构建制品", log: "Docker 镜像构建与扫描" },
  { title: "部署", log: "灰度部署到生产环境" },
  { title: "数据库迁移", log: "迁移脚本执行（可回滚）" },
  { title: "健康检查", log: "健康端点与冒烟测试" },
  { title: "正式发布", log: "切流完成，监控告警就绪" },
];
export const OPS_ITEMS = ["服务器管理", "进程管理", "日志管理", "监控与告警", "数据库备份", "灾难恢复", "安全更新", "容量规划", "性能优化", "成本管理", "故障排查", "版本回滚"];

export const DEPLOY_COMPARE: { dim: string; baas: string; self: string }[] = [
  { dim: "代表方案", baas: "Supabase / CloudBase / 静态托管（tool-20/21/23）", self: "云服务器 + Docker + Nginx/Caddy（tool-24/25）" },
  { dim: "架构", baas: "托管数据库、鉴权、存储、函数，平台拼装", self: "自建全栈：反向代理、应用、数据库、备份全自理" },
  { dim: "成本", baas: "免费额度起步，按用量阶梯涨价", self: "固定月费为主，规模大时更可控" },
  { dim: "复杂度", baas: "低：免运维，专注业务", self: "高：Linux/SSH/防火墙/证书全要会" },
  { dim: "维护责任", baas: "平台负责可用性与升级", self: "自己负责安全更新、备份、故障恢复" },
  { dim: "数据可控性", baas: "受平台条款与区域限制", self: "完全自控，可异地备份" },
  { dim: "退出路径", baas: "需评估导出与迁移成本", self: "镜像与数据可整体搬走" },
  { dim: "适用场景", baas: "MVP 验证、小白路径、快速上线", self: "长期产品、成本敏感、合规要求高" },
];

// ---------------------------------------------------------------- 商业价值与增长
export const BUSINESS_PILLARS: MapNode[] = [
  node({ id: "biz-pillar-users", title: "获取用户", subtitle: "扩大影响", cat: "business", stageLabel: "商业价值与成长", level: "必备",
    positioning: "主渠道获客 + 自有阵地承接，让增长资产属于自己。",
    principle: "渠道实验而非玄学：一个主渠道、可测落地页、转化记录决定加码或放弃。",
    why: "没有获客就没有产品；流量租来的，自有名单才是资产。",
    implementation: "SEO 与内容、落地页、欢迎序列、渠道实验表。",
    techs: ["SEO", "内容", "落地页"], knowledge: ["pf-k-growth", "soc-plat-owned", "auto-acquisition"],
    practice: ["跑两周渠道实验"], acceptance: ["来源可追溯"] }),
  node({ id: "biz-pillar-revenue", title: "实现收入", subtitle: "商业变现", cat: "business", stageLabel: "商业价值与成长", level: "必备",
    positioning: "定价、支付、权益与对账构成收入闭环。",
    principle: "支付状态机 + 幂等：回调验签、权益开通、退款回收、每日对账。",
    why: "收费是产品成立的最终证据。",
    implementation: "套餐定价、支付下单、Webhook、订阅生命周期、退款 SOP。",
    techs: ["支付", "订阅", "对账"], knowledge: ["pf-k-payment", "d6-k5", "d10-k3", "d10-k4", "sc-paid"],
    practice: ["小额实付与退款全通"], acceptance: ["回调幂等有断言"] }),
  node({ id: "biz-pillar-global", title: "开拓全球", subtitle: "全球业务", cat: "business", stageLabel: "商业价值与成长", level: "常用",
    positioning: "出海经营十系统：从市场研究到财务合规的全球化经营框架。",
    principle: "全球业务是系统工程：获客、销售、支付交付、客服、自动化、合规环环相扣。",
    why: "全球市场放大一人公司的天花板，但合规与支付门槛必须先跨。",
    implementation: "市场研究、品牌网站、海外获客、全球收款/MoR、自动化运营、财务合规。",
    techs: ["全球收款", "MoR", "海外获客"], knowledge: ["biz-global-payment", "biz-mor", "biz-market-research", "d9-k3"],
    practice: ["做全球收款决策树评估"], acceptance: ["合规清单齐备"] }),
  node({ id: "biz-pillar-innovation", title: "持续创新", subtitle: "引领未来", cat: "business", stageLabel: "商业价值与成长", level: "常用",
    positioning: "迭代路线、单位经济与规模化/关停决策决定产品寿命。",
    principle: "创新是持续的假设验证与资源再分配，止损与聚焦同等重要。",
    why: "一人公司资源极有限，方向选择比努力程度更决定结果。",
    implementation: "版本路线、财务储备、季度决策、AI 生产力升级。",
    techs: ["版本管理", "单位经济", "决策记录"], knowledge: ["pf-k-iterate", "pf-k-scale-exit", "soc-personal-stoploss", "soc-fin-reserve"],
    practice: ["写季度决策记录"], acceptance: ["单位经济算得清"] }),
];

// ---------------------------------------------------------------- 知识体系：Stage 0–9 等
export interface StageInfo {
  no: number; title: string; goal: string; prereq: string; output: string;
  sections: string; aiHow: string; knowledge: string[];
}
export const STAGES: StageInfo[] = [
  { no: 0, title: "计算机与编程地基", goal: "环境/目录/架构/运行原理，装好并验证，能指挥 AI 且看懂它在干什么", prereq: "会用电脑和浏览器", output: "能跑项目、能提交回滚、能看懂报错的环境 + 最小项目", sections: "7 小节（0.1–0.7）", aiHow: "AI 解释与生成样板，人验证环境与回滚", knowledge: ["gh-k-harness-map", "d8-k2"] },
  { no: 1, title: "网页基础 HTML/CSS/JS/HTTP", goal: "看懂骨架/外观/行为/请求，能指挥 AI 改页面并在浏览器验证", prereq: "阶段 0", output: "响应式静态页面，能解释一次请求", sections: "6 小节（1.1–1.6）", aiHow: "AI 改页面，人浏览器验证", knowledge: ["d5-k3", "d5-k5", "pf-k-growth"] },
  { no: 2, title: "前端工程化 React + TypeScript", goal: "组件/状态/路由组织真实界面，类型与构建门禁兜底", prereq: "阶段 1", output: "多页面前端应用，真机可用", sections: "5 小节（2.1–2.5）", aiHow: "AI 生成组件，人定状态与契约", knowledge: ["d5-k3", "d5-k4", "d5-k8", "pf-k-ux"] },
  { no: 3, title: "后端契约、数据一致性与失败设计", goal: "鉴权授权、事务幂等、并发、超时重试限流、支付回调、文件上传、后台任务（Python + FastAPI 主线）", prereq: "阶段 0–2", output: "带契约/权限/幂等/失败设计的后端 API，沙箱支付与越权实测通过", sections: "6 小节（3.1–3.6）", aiHow: "鉴权、权限、支付回调与校验规则必须人逐条定并写成测试", knowledge: ["d6-k1", "d6-k3", "d6-k4", "d6-k5", "d6-k6", "d6-k7"] },
  { no: 4, title: "数据库与向量检索", goal: "建模、迁移、备份、向量检索，权限隔离", prereq: "阶段 3", output: "带迁移与备份的数据库 + 向量检索实测", sections: "5 小节（4.1–4.5）", aiHow: "AI 推导 Schema，人定归属与约束", knowledge: ["d6-k2", "d8-k6", "ops-k-db-ops"] },
  { no: 5, title: "文档与数据处理", goal: "文档/表格/网页 → 可检索、可引用、可评测的数据管线", prereq: "阶段 3–4", output: "解析 → 切块 → 入库 → 引用管线", sections: "5 小节（5.1–5.5）", aiHow: "AI 辅助解析，人定切块与引用标准", knowledge: ["d7-k3", "d6-k4"] },
  { no: 6, title: "服务部署 Linux/Docker/Nginx/HTTPS", goal: "选型、Linux/SSH/防火墙、Docker/systemd、反向代理与证书、域名备案、监控回滚", prereq: "阶段 3", output: "可公开访问、能回滚、有告警的线上版本", sections: "5 小节（6.1–6.5）", aiHow: "AI 生成配置，人逐项核对危险项", knowledge: ["ops-k-server-selection", "ops-k-linux-daily", "ops-k-ssh", "ops-k-users-firewall", "ops-k-nginx-caddy", "ops-k-docker-prod", "ops-k-systemd", "ops-k-ports-dns", "tool-24", "tool-25"] },
  { no: 7, title: "工程化 Git/测试/CI-CD/可观测", goal: "测试、门禁、审查、日志约束 AI 与自己", prereq: "阶段 0 的 Git + 任一可运行项目", output: "提交前自动检查、合并有门禁、线上问题可定位", sections: "5 小节（7.1–7.5）", aiHow: "AI 生成测试，人定门禁与零容忍项", knowledge: ["d8-k1", "d8-k2", "gh-k-review-ci", "gh-k-golden-tasks"] },
  { no: 8, title: "AI 产品工程 LLM/RAG/Agent/评测", goal: "选型成本、结构化输出、工具调用、检索记忆、流式、Agent、评测、注入安全、限额降级", prereq: "阶段 3–5 + 7 的门禁意识", output: "带评测集、限额降级与成本账的 AI 功能", sections: "11 小节（8.1–8.11）", aiHow: "用评测数据而不是感觉判断好坏", knowledge: ["d7-k1", "d7-k2", "d7-k3", "d7-k7", "d7-k8", "d4-k2", "d4-k3"] },
  { no: 9, title: "运营、成本与可靠性", goal: "看见问题、恢复数据、安全发布、算清账（K8s/VPC 选修）", prereq: "阶段 6–8", output: "监控告警、恢复演练、回滚、成本账、故障手册齐全", sections: "5 小节（9.1–9.5）", aiHow: "AI 归纳日志与账目，人做决策", knowledge: ["ops-k-logs", "ops-k-monitoring", "ops-k-backup-drill", "ops-k-incident", "ops-k-cost-ledger", "d9-k1", "d9-k2", "d9-k4", "d9-k5", "d9-k6"] },
];

export const stageNode = (s: StageInfo): MapNode => node({
  id: `stage-${s.no}`, title: `Stage ${s.no} · ${s.title}`, cat: s.no <= 2 ? "frontend" : s.no <= 4 ? "backend" : s.no === 5 || s.no === 8 ? "ai" : "infra",
  stageLabel: `知识体系 · Stage 0–9 主线`, level: "必备",
  positioning: s.goal, principle: `学习顺序 ≠ 产品生命周期：Stage 是「学什么」，产品全景是「产品怎么走」，两者多对多映射。`,
  why: `前置：${s.prereq}。跳过前置会在本阶段失去判断力。`,
  implementation: `小节结构：${s.sections}，每阶段含 aiHow 人机分工、工具引用、小节、代码示例、避坑、实践、清单与自测。`,
  techs: [s.sections], knowledge: s.knowledge,
  caseNote: `最终产出：${s.output}`,
  prereq: s.prereq, next: s.no < 9 ? `Stage ${s.no + 1}` : "扩展篇：产品与一人公司",
  practice: [`完成 ${s.sections} 的阶段清单与自测`, `交付阶段产出：${s.output}`],
  acceptance: ["阶段清单打卡完成", "产出可演示可复现"],
  aiHow: s.aiHow,
});

export const HARNESS: { name: string; desc: string }[] = [
  { name: "方法", desc: "澄清 → SPEC → 计划 → 实现 → 审查 → 交付六环节" },
  { name: "上下文", desc: "Skills / AGENTS / 代码上下文工程" },
  { name: "手脚", desc: "工具调用、浏览器验证、MCP 扩展" },
  { name: "刹车", desc: "危险动作确认、权限与供应链安全" },
  { name: "审查评测", desc: "并行审查、golden tasks、审查分层 CI" },
  { name: "并行", desc: "多 Agent 并行（落地顺序最后）" },
  { name: "省钱", desc: "模型路由与 Token 成本治理" },
];
export const harnessNode: MapNode = node({
  id: "harness", title: "AI 方法论 · Harness 七件套", cat: "ai", stageLabel: "知识体系 · AI 方法论贯穿层", level: "必备",
  positioning: "方法 / 上下文 / 手脚 / 刹车 / 审查评测 / 并行 / 省钱，让 Agent 产出可复现、可审查。",
  principle: "落地顺序：方法 → 刹车 → 审查 → 上下文 → 手脚 → 省钱 → 并行。并行最后，因为没有护栏的并行只是加速产错。",
  why: "AI 方法论决定「每一步谁做、怎么验」，是贯穿全部 Stage 与全景 10 步的横切层。",
  implementation: "认知层（d1/d4）+ 阶段 aiHow + 治理六环节三门禁（git/test/security）+ Harness 增量层 35 条 gh-*。",
  techs: HARNESS.map((h) => h.name),
  knowledge: ["gh-k-harness-map", "gh-k-skill-writing", "gh-k-spec-three", "gh-k-parallel-review", "gh-k-supply-chain", "gh-k-golden-tasks", "gh-k-review-ci", "d4-k2", "d4-k3"],
  practice: ["按落地顺序逐件补齐 Harness", "为常用任务写 Skill"], acceptance: ["危险动作有刹车", "审查记录完整"],
});

export const TOOL_CATS = ["零代码建站", "AI 编辑器", "CLI 智能体", "模型与聊天", "设计原型", "BaaS 后端", "部署域名", "支付商业", "获客数据", "自动化扩展", "开发框架与基础设施", "服务器与运维", "Harness 与评测"];
export const toolsNode: MapNode = node({
  id: "tool-ecosystem", title: "工具生态 · 13 类", cat: "infra", stageLabel: "知识体系 · 工具生态支撑层", level: "常用",
  positioning: "工具决定「用什么做、成本与退出路径」，全部属易变层、月度复核。",
  principle: "选型纪律：先定约束、查官网当日价格、用免费额度跑真实任务、记录替代方案。价格/费率为 2026-12-21 快照，以官网为准。",
  why: "工具选错的代价是迁移成本；退出路径要在选型时就想好。",
  implementation: "13 类工具分散挂方法节点 + 阶段 toolIds 引用；每工具含适合/不适合/价格/国内可用性/难度/替代/风险。",
  techs: TOOL_CATS,
  knowledge: ["tool-20", "tool-21", "tool-23", "tool-24", "tool-25", "tool-26", "d9-k2"],
  practice: ["为当前项目做工具选型一页纸并记录替代方案"], acceptance: ["每个关键工具都有退出路径"],
});

export interface ProductStep { id: string; no: number; phase: string; stages: string }
export const PRODUCT_STEPS: ProductStep[] = [
  { id: "idea", no: 1, phase: "发现与验证", stages: "关口 0" },
  { id: "interview", no: 2, phase: "发现与验证", stages: "关口 0" },
  { id: "competitor", no: 3, phase: "发现与验证", stages: "关口 0" },
  { id: "pricing", no: 4, phase: "发现与验证", stages: "Stage 8/9" },
  { id: "prd", no: 5, phase: "设计与定义", stages: "Stage 2" },
  { id: "ux", no: 6, phase: "设计与定义", stages: "Stage 1/2" },
  { id: "tech", no: 7, phase: "设计与定义", stages: "Stage 0/3/4/6/8" },
  { id: "data-api", no: 8, phase: "设计与定义", stages: "Stage 3/4" },
  { id: "mvp", no: 9, phase: "构建与交付", stages: "Stage 2/8" },
  { id: "build", no: 10, phase: "构建与交付", stages: "Stage 2/3/7/8" },
  { id: "test", no: 11, phase: "构建与交付", stages: "Stage 7/8" },
  { id: "launch", no: 12, phase: "构建与交付", stages: "Stage 6/9" },
  { id: "payment", no: 13, phase: "收费与增长", stages: "Stage 3/9" },
  { id: "growth", no: 14, phase: "收费与增长", stages: "Stage 1" },
  { id: "analytics", no: 15, phase: "收费与增长", stages: "Stage 9" },
  { id: "iterate", no: 16, phase: "运营与演进", stages: "Stage 7/9" },
  { id: "support", no: 17, phase: "运营与演进", stages: "Stage 9" },
  { id: "finance-legal", no: 18, phase: "运营与演进", stages: "Stage 6/9" },
  { id: "scale-exit", no: 19, phase: "运营与演进", stages: "Stage 9" },
];
export const productStepNode = (p: ProductStep): MapNode => node({
  id: `pf-step-${p.id}`, title: `产品生产 ${p.no} · ${PRODUCT_STEP_TITLES[p.id] ?? p.id}`,
  cat: "product", stageLabel: `产品生产 19 步（${p.phase}）· 全景第 ${lifecycleOfProductStep(p.id)?.num ?? "?"} 步 ${lifecycleOfProductStep(p.id)?.short ?? ""}`,
  level: p.no <= 15 ? "必备" : "常用",
  positioning: `19 步第 ${p.no} 步（id: ${p.id}），下钻自全景第 ${lifecycleOfProductStep(p.id)?.num ?? "?"} 步「${lifecycleOfProductStep(p.id)?.short ?? ""}」，关联 ${p.stages}。目标：${PRODUCT_STEP_SOP[p.id]?.goal ?? ""}`,
  principle: "19 步是「产品怎么走」的骨架：5 阶段 × 19 步，步 1–3 无 Stage 挂载是正常现象，由关口 0 补位。",
  why: "把产品过程拆成有产出、有验收的步，独立开发才不会迷失在代码里。",
  implementation: "按步内模板产出交付物，过关口验收再进下一步；团长订单助手在每步以 caseDo/caseArtifact/caseDecision 演练（虚构）。",
  techs: [p.phase, p.stages],
  knowledge: [`pf-k-${p.id}`],
  caseNote: PRODUCT_STEP_SOP[p.id]?.caseNote ?? "团长订单助手在本步的演练做法见产品全景对应步（数字为假设）。",
  practice: [`完成本步 4 项打卡清单（pf-check-${p.id}-1..4 口径）`],
  acceptance: [PRODUCT_STEP_SOP[p.id]?.gate ?? "本步产出物齐备，关口验收通过"],
  deliverables: PRODUCT_STEP_SOP[p.id]?.outputs ?? [],
  sourceTags: [`19步·${p.no} ${PRODUCT_STEP_TITLES[p.id] ?? p.id}`, `全景10步·${lifecycleOfProductStep(p.id)?.num ?? "?"} ${lifecycleOfProductStep(p.id)?.short ?? ""}`],
});

export interface BizSystem { id: string; no: number; name: string; stages: string; steps: string; lifecycle: string }
export const BIZ_SYSTEMS: BizSystem[] = [
  { id: "research", no: 1, name: "市场研究", stages: "Stage 1", steps: "19 步 1–3", lifecycle: "全景第 1 步" },
  { id: "product", no: 2, name: "产品研发", stages: "Stage 2/3/4/7", steps: "19 步 5–12", lifecycle: "全景第 2–7 步" },
  { id: "ai", no: 3, name: "AI 生产力", stages: "Stage 8", steps: "19 步 10/16", lifecycle: "全景第 5/10 步" },
  { id: "brand", no: 4, name: "品牌与网站", stages: "Stage 2/6", steps: "19 步 6/12/14", lifecycle: "全景第 3/7/8 步" },
  { id: "acquisition", no: 5, name: "海外获客", stages: "Stage 2/9", steps: "19 步 14/15", lifecycle: "全景第 8 步" },
  { id: "sales", no: 6, name: "销售转化", stages: "Stage 9", steps: "19 步 4/14", lifecycle: "全景第 2/8 步" },
  { id: "payment", no: 7, name: "支付与交付", stages: "Stage 3/9", steps: "19 步 13/17", lifecycle: "全景第 5/9 步" },
  { id: "support", no: 8, name: "客户服务", stages: "Stage 9", steps: "19 步 17", lifecycle: "全景第 9 步" },
  { id: "automation", no: 9, name: "自动化运营", stages: "Stage 7/8/9", steps: "19 步 15/16", lifecycle: "全景第 9/10 步" },
  { id: "finance", no: 10, name: "财务与合规", stages: "Stage 9", steps: "19 步 18/19", lifecycle: "全景第 10 步" },
];
export const bizSystemNode = (b: BizSystem): MapNode => node({
  id: `biz-sys-${b.id}`, title: `出海系统 ${b.no} · ${b.name}`, cat: "business",
  stageLabel: "知识体系 · 出海经营十系统", level: "常用",
  positioning: `十系统第 ${b.no} 个（id: ${b.id}），同时带 stageNos 与 productSteps，是现成的三方映射：${b.stages} · ${b.steps} · 产品全景${b.lifecycle}。`,
  principle: "出海经营是系统而非技巧：每系统含目标/输入/产出/最小版/动作/工具/模板/避坑/验收/清单。",
  why: "全球市场放大天花板，但支付、合规、获客任一环缺失都会卡死。",
  implementation: "先做最小版跑通，再按清单补齐；价格/资格/法规为易变层，复核日期 2026-12-21，下次 2027-01-21，以官网为准。",
  techs: [b.stages, b.steps],
  knowledge: b.id === "payment" ? ["biz-global-payment", "biz-mor", "pf-k-payment"] : b.id === "research" ? ["biz-market-research"] : b.id === "support" ? ["biz-support-3tier", "pf-k-support"] : [],
  practice: [`完成本系统 3 项打卡（ops-sys-${b.id}-1..3 口径）`],
  acceptance: ["最小版跑通", "验收清单通过"],
});

export const SOCIAL_TOPICS: { id: string; name: string; lifecycle: string; knowledge: string[] }[] = [
  { id: "unit-economics", name: "单位经济", lifecycle: "全景第 2/5/10 步", knowledge: ["pf-c-breakeven"] },
  { id: "consumer-psychology", name: "消费心理", lifecycle: "全景第 3/8 步", knowledge: ["soc-psych-trust", "soc-psych-proof"] },
  { id: "communication", name: "沟通表达", lifecycle: "全景第 1/9 步", knowledge: [] },
  { id: "law-institutions", name: "法律与制度", lifecycle: "全景第 5/10 步", knowledge: ["soc-law-privacy", "pf-k-finance-legal"] },
  { id: "finance-basics", name: "财务基础", lifecycle: "全景第 10 步", knowledge: ["soc-fin-reserve"] },
  { id: "org-outsourcing", name: "组织与外包", lifecycle: "全景第 10 步", knowledge: [] },
  { id: "platform-rules", name: "平台规则", lifecycle: "全景第 7/8 步", knowledge: ["soc-plat-owned"] },
  { id: "personal-ops", name: "个人运营", lifecycle: "全景第 9/10 步", knowledge: ["soc-personal-stoploss"] },
];
export const socialNode = (t: (typeof SOCIAL_TOPICS)[number]): MapNode => node({
  id: `soc-topic-${t.id}`, title: `社会通识 · ${t.name}`, cat: "business",
  stageLabel: "知识体系 · 社会与商业通识八主题", level: "常用",
  positioning: `支撑独立开发者与一人公司经营的通识主题，映射产品全景${t.lifecycle}。soc-* 共 32 条，打卡 24 独立口径。`,
  principle: "技术之外的经营常识决定产品能走多远：单位经济、心理、法律、财务都是硬约束。",
  why: "一人公司没有法务财务部门，通识就是风险防线（非专业意见）。",
  implementation: "按主题条目学习并完成打卡清单，与全景 10 步对照应用。",
  techs: [t.lifecycle], knowledge: t.knowledge,
  practice: ["完成本主题打卡清单"], acceptance: ["能把通识映射到当前产品决策"],
});

// ---------------------------------------------------------------- 知识地图映射与缺口
export interface MappingRow {
  task: string; lifecycle: string; steps: string; stage: string;
  knowledge: string[]; practice: string; level: string; depth: "强" | "中" | "弱" | "缺"; status: Status;
}
export const MAPPING_ROWS: MappingRow[] = [
  { task: "准备开发环境", lifecycle: "全景第 4/5 步", steps: "tech/build", stage: "Stage 0", knowledge: [], practice: "环境配置 + Git 存档验收", level: "必备", depth: "强", status: "已映射" },
  { task: "需求验证", lifecycle: "全景第 1 步", steps: "idea/interview/competitor", stage: "关口 0", knowledge: ["d10-k1", "pf-k-idea", "pf-k-interview", "pf-k-competitor"], practice: "选题卡、访谈记录、竞品矩阵", level: "必备", depth: "强", status: "已映射" },
  { task: "规格与定价", lifecycle: "全景第 2 步", steps: "prd/pricing", stage: "Stage 2/8/9", knowledge: ["d4-k2", "d4-k3", "d10-k2", "d10-k3", "pf-k-prd", "pf-k-pricing", "tpl-1"], practice: "SPEC 模板、定价演练", level: "必备", depth: "强", status: "已映射" },
  { task: "页面设计", lifecycle: "全景第 3 步", steps: "ux", stage: "Stage 1–2", knowledge: ["d5-k3", "d5-k4", "d5-k5", "d5-k8", "pf-k-ux"], practice: "四状态设计、真机验证", level: "必备", depth: "中", status: "已映射" },
  { task: "用户认证", lifecycle: "全景第 5 步", steps: "build", stage: "Stage 3", knowledge: ["d6-k3", "pf-k-data-api"], practice: "越权实测", level: "必备", depth: "中", status: "已映射" },
  { task: "API 与契约", lifecycle: "全景第 4/5 步", steps: "data-api/build", stage: "Stage 3", knowledge: ["d6-k1", "d6-k6", "d6-k7", "pf-k-data-api"], practice: "契约表、权限矩阵", level: "必备", depth: "强", status: "已映射" },
  { task: "数据建模", lifecycle: "全景第 4 步", steps: "data-api", stage: "Stage 4", knowledge: ["d6-k2"], practice: "ER 设计、迁移", level: "必备", depth: "中", status: "已映射" },
  { task: "多租户隔离", lifecycle: "全景第 5 步", steps: "build", stage: "Stage 4", knowledge: ["tr-10"], practice: "A 不能读 B 实测", level: "必备", depth: "中", status: "已映射" },
  { task: "文件上传", lifecycle: "全景第 5 步", steps: "build", stage: "Stage 3", knowledge: ["d6-k4"], practice: "上传校验", level: "常用", depth: "中", status: "已映射" },
  { task: "AI 解析", lifecycle: "全景第 5 步", steps: "mvp/build", stage: "Stage 5/8", knowledge: ["d7-k3", "d7-k1", "d7-k2", "gh-k-golden-tasks"], practice: "30 样本 golden tasks", level: "必备", depth: "中", status: "已映射" },
  { task: "AI 评测与安全", lifecycle: "全景第 6 步", steps: "test", stage: "Stage 8", knowledge: ["d7-k7", "d7-k8", "gh-k-golden-tasks"], practice: "评测集、注入测试", level: "必备", depth: "强", status: "已映射" },
  { task: "后台任务/通知", lifecycle: "全景第 5/9 步", steps: "build/support", stage: "Stage 3", knowledge: [], practice: "异步解析、提醒", level: "常用", depth: "弱", status: "部分映射" },
  { task: "支付订阅", lifecycle: "全景第 5 步", steps: "payment", stage: "Stage 3/9", knowledge: ["pf-k-payment", "d6-k5", "biz-global-payment", "tool-26"], practice: "沙箱+小额实付、退款对账", level: "必备", depth: "强", status: "已映射" },
  { task: "测试与门禁", lifecycle: "全景第 6 步", steps: "test", stage: "Stage 7/8", knowledge: ["d8-k1", "d8-k2", "pf-k-test", "gh-k-review-ci"], practice: "CI 门禁、验收报告", level: "必备", depth: "强", status: "已映射" },
  { task: "部署上线", lifecycle: "全景第 7 步", steps: "launch", stage: "Stage 6", knowledge: ["pf-k-launch", "d9-k1", "d9-k2", "d9-k6", "tpl-6"], practice: "上线清单、回滚演练", level: "必备", depth: "强", status: "已映射" },
  { task: "监控与故障", lifecycle: "全景第 7/9 步", steps: "launch/support", stage: "Stage 9", knowledge: ["ops-k-logs", "ops-k-monitoring", "ops-k-incident"], practice: "Runbook、告警实测", level: "必备", depth: "强", status: "已映射" },
  { task: "备份恢复", lifecycle: "全景第 7 步", steps: "launch", stage: "Stage 4/9", knowledge: ["d8-k6", "ops-k-backup-drill"], practice: "恢复演练", level: "必备", depth: "强", status: "已映射" },
  { task: "增长获客", lifecycle: "全景第 8 步", steps: "growth", stage: "Stage 1", knowledge: ["pf-k-growth", "pf-tr-no-traffic", "soc-plat-owned"], practice: "渠道实验表", level: "必备", depth: "中", status: "已映射" },
  { task: "数据分析", lifecycle: "全景第 9 步", steps: "analytics", stage: "Stage 9", knowledge: ["pf-k-analytics", "pf-c-north-star", "pf-c-retention"], practice: "周数据表、漏斗", level: "必备", depth: "中", status: "已映射" },
  { task: "客服退款", lifecycle: "全景第 9 步", steps: "support", stage: "Stage 9", knowledge: ["pf-k-support", "biz-support-3tier", "pf-tr-refund-dispute"], practice: "退款 SOP 实测", level: "常用", depth: "中", status: "已映射" },
  { task: "财务合规", lifecycle: "全景第 10 步", steps: "finance-legal", stage: "Stage 9", knowledge: ["pf-k-finance-legal", "soc-fin-reserve", "soc-law-privacy"], practice: "月度财务表、合规清单", level: "常用", depth: "中", status: "已映射" },
  { task: "规模化/关停", lifecycle: "全景第 10 步", steps: "scale-exit", stage: "Stage 9", knowledge: ["pf-k-scale-exit", "soc-personal-stoploss"], practice: "季度决策记录", level: "常用", depth: "中", status: "已映射" },
  { task: "经营报表/AI 报告", lifecycle: "全景第 9 步", steps: "analytics", stage: "Stage 8/9", knowledge: ["pf-k-analytics", "auto-analytics", "d7-k2", "d7-k3"], practice: "周报自动化", level: "常用", depth: "弱", status: "部分映射" },
  { task: "商品/客户管理", lifecycle: "全景第 5 步", steps: "build", stage: "Stage 2/4", knowledge: ["d6-k2", "d5-k3"], practice: "—（蓝图扩展）", level: "选修", depth: "缺", status: "待补充" },
  { task: "OAuth/短信/CDN", lifecycle: "全景第 5/7 步", steps: "build/launch", stage: "Stage 3", knowledge: [], practice: "—", level: "进阶", depth: "缺", status: "待补充" },
  { task: "表格/图表/批量操作 UI", lifecycle: "全景第 3/5 步", steps: "ux/build", stage: "Stage 2", knowledge: ["d5-k3", "d5-k4"], practice: "节点讲解 + 阶段 2 支撑", level: "常用", depth: "弱", status: "待补充" },
];

export const GAPS: { priority: "P0" | "P1" | "P2"; title: string; fix: string; status: "已补齐" | "部分补齐" | "待补" }[] = [
  { priority: "P0", title: "团长领域知识：接龙文本格式、订单状态机、未付款识别与金额校验规则、解析评测集设计", fix: "已补写「解析评测集设计（golden 样本）」节点（新增提炼，标注来源）；案例层其余规则见五业务流，标注演练、样本脱敏", status: "已补齐" },
  { priority: "P0", title: "认证 vs 授权、Session/Token 选型成套讲解", fix: "节点详情拼装 d6-k3 + 阶段 3.2，不编造 ID", status: "已补齐" },
  { priority: "P0", title: "五条业务流时序 / API / 表结构 / 错误分支成套材料", fix: "由本全景图案例层承载，标注设计演练", status: "已补齐" },
  { priority: "P1", title: "商品/客户管理、经营报表口径、通知触达规则", fix: "已补写「商品与客户管理」「经营报表口径与通知触达规则」节点（新增提炼）；18 功能状态仍为蓝图扩展/部分设计，不冒充已实现", status: "已补齐" },
  { priority: "P1", title: "BaaS/托管 vs 独立云服务器独立对比", fix: "节点层整合表（本页开发交付视图），标注整合来源", status: "已补齐" },
  { priority: "P1", title: "OAuth、短信、CDN、邮件送达", fix: "已补写「OAuth / 短信验证码 / CDN 接入」节点（新增提炼，易变层带复核日期）", status: "已补齐" },
  { priority: "P1", title: "数据表格/筛选/批量操作/图表报表 UI", fix: "已补写「数据表格 / 筛选 / 批量操作 / 图表报表 UI」节点（新增提炼）+ 阶段 2 支撑", status: "已补齐" },
  { priority: "P2", title: "异步队列选型、文件解析管线、向量/RAG 在本案例的适用边界", fix: "已补写「异步队列选型与 AI 适用边界」选修节点（新增提炼，可选扩展）", status: "已补齐" },
  { priority: "P2", title: "导入层条目（mig-*/q-*/sys-* 等）标题逐条核对", fix: "以原体系条目库校验后补标题，本页只引用确证 ID", status: "已补齐" },
];

// ---------------------------------------------------------------- 节点注册表与搜索
export const ALL_NODES: MapNode[] = [
  ...LIFECYCLE.map((s) => s.node),
  ...DOMAINS.map((d) => d.node),
  ...LAYERS.map((l) => l.node),
  ...GUARDS,
  ...DELIVERY_STAGES,
  ...BUSINESS_PILLARS,
];
export const NODE_BY_ID = new Map(ALL_NODES.map((n) => [n.id, n]));
export let TOTAL_PRACTICE = ALL_NODES.reduce((sum, n) => sum + n.practice.length, 0);

export type SearchGroup = "节点" | "条目" | "案例" | "模板";
export interface SearchHit { nodeId: string; title: string; type: string; hint: string; group: SearchGroup }
export function searchAll(query: string): SearchHit[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const hits: SearchHit[] = [];
  for (const n of ALL_NODES) {
    const drill = LIFECYCLE.find((s) => s.node.id === n.id)?.productSteps.join(" ") ?? "";
    const hay = `${n.title} ${n.subtitle ?? ""} ${n.positioning} ${n.knowledge.join(" ")} ${n.techs.join(" ")} ${(n.sourceTags ?? []).join(" ")} ${n.form ?? ""} ${drill}`.toLowerCase();
    if (hay.includes(q)) hits.push({ nodeId: n.id, title: n.title, type: n.stageLabel.split("·")[0]?.trim() ?? "节点", hint: n.positioning, group: "节点" });
  }
  for (const [id, title] of Object.entries(KNOWLEDGE_TITLES)) {
    if (id.toLowerCase().includes(q) || title.includes(query.trim())) {
      const owner = ALL_NODES.find((n) => n.knowledge.includes(id));
      if (owner && !hits.some((h) => h.nodeId === owner.id && h.type === "知识条目")) {
        hits.push({ nodeId: owner.id, title: `${id} · ${title}`, type: "知识条目", hint: `关联节点：${owner.title}`, group: "条目" });
      }
    }
  }
  for (const f of CASE_FLOWS) {
    if (`${f.title} ${f.subtitle} ${f.goal}`.toLowerCase().includes(q)) {
      hits.push({ nodeId: `case:${f.id}`, title: `案例流 · ${f.title}`, type: "实战项目", hint: f.subtitle, group: "案例" });
    }
  }
  // 431 条目索引全覆盖 + 同义词别名扩展（原体系 SYNONYMS 合并表）
  const aliasTerms = new Set<string>([q]);
  for (const [alias, targets] of Object.entries(SEARCH_ALIASES)) {
    if (alias.toLowerCase().includes(q) || q.includes(alias.toLowerCase())) {
      for (const t of targets) aliasTerms.add(t.toLowerCase());
    }
  }
  const itemHits: SearchHit[] = [];
  for (const r of ITEM_INDEX) {
    const hay = `${r[0]} ${r[1]} ${r[4]} ${r[6]}`.toLowerCase();
    if ([...aliasTerms].some((t) => t.length >= 2 && hay.includes(t))) {
      itemHits.push({
        nodeId: `item:${r[0]}`, title: `${r[0]} · ${r[1]}`, type: "431条目",
        hint: `领域${["一","二","三","四","五","六","七","八"][r[5] - 1]} · ${r[6]} · ${r[3]}`,
        group: "条目",
      });
    }
  }
  for (const f of CASE_FEATURES) {
    if (`${f.name} ${f.anchor}`.toLowerCase().includes(q)) {
      hits.push({ nodeId: "case:features", title: `案例功能 · ${f.name}`, type: f.status, hint: `知识锚：${f.anchor}`, group: "案例" });
    }
  }
  for (const t of BIZ_TEMPLATES_FULL) {
    if (`${t.id} ${t.title} ${t.category} ${t.purpose}`.toLowerCase().includes(q)) {
      hits.push({ nodeId: `template:${t.id}`, title: `经营模板 · ${t.title}`, type: t.category, hint: t.purpose, group: "模板" });
    }
  }
  for (const t of TEMPLATE_ITEMS_FULL) {
    if (`${t.id} ${t.title}`.toLowerCase().includes(q)) {
      hits.push({ nodeId: `template:${t.id}`, title: `模板条目 · ${t.title}`, type: "模板", hint: t.id, group: "模板" });
    }
  }
  // 精确 ID 命中排最前，其余按标题匹配优先
  itemHits.sort((a, b) =>
    Number(b.title.toLowerCase().startsWith(q)) - Number(a.title.toLowerCase().startsWith(q)));
  const groupOrder: SearchGroup[] = ["节点", "条目", "案例", "模板"];
  return [...hits, ...itemHits]
    .sort((a, b) => groupOrder.indexOf(a.group) - groupOrder.indexOf(b.group))
    .slice(0, 60);
}

// ---------------------------------------------------------------- AI 原生软件创造与工程能力体系（八大领域骨架）
export const SYSTEM_NAME = "AI 原生软件创造与工程能力体系";
export const SYSTEM_NAME_EN = "AI-Native Software Creation & Engineering";
export const FUNDAMENTAL_QUESTION =
  "一个没有深厚计算机背景的人，如何借助 AI 从想法出发独立完成软件产品的设计、开发、测试、部署、运营与持续演进；有基础的人如何从传统程序员转变为能设计、指挥、验证和管理 AI 开发系统的工程师。";
export const TRADITIONAL_FLOW = ["学语言", "掌握框架", "编写程序", "调试测试", "部署上线"];
export const AI_NATIVE_FLOW = ["理解问题", "定义目标与需求", "设计系统", "准备项目上下文", "指挥 AI 规划执行", "验证结果", "交付产品", "监控迭代"];

export interface DomainModule { name: string; subs: string[]; knowledge: string[]; gap?: string }
export interface Domain8 {
  no: number; name: string; tagline: string; goal: string; outcome: string;
  modules: DomainModule[]; sources: string; stages: number[]; gaps: string[];
  cat: CatKey; layerIds: string[];
  outputs: string[]; pitfalls: string[]; boundary: string; gapFix: string;
}
export const DOMAIN8: Domain8[] = [
  { no: 1, name: "计算机与数字技术基础", tagline: "理解底层，打好基础", cat: "infra", layerIds: ["layer-infra"],
    goal: "理解软件、计算机和互联网如何工作",
    outcome: "能解释程序为何运行、看懂基本代码与报错、理解客户端/服务器/网络、独立配置环境、理解 AI 生成代码的运行环境。",
    sources: "Stage 0（0.1–0.7）· Stage 1.4 HTTP · 知识域 d2 计算机基础",
    stages: [0, 1], gaps: ["CPU/内存/指令、算法与数据结构原理层偏弱 — 待补充（原理层）"],
    outputs: ["可用开发环境", "最小可运行项目", "Git 存档与回滚记录"], pitfalls: ["跳过地基直接 Vibe Coding，第一个环境报错就失去控制感", "把报错整段丢给 AI 却不看懂，越修越乱"], boundary: "与领域五的边界：本领域讲计算机如何运行，领域五讲如何指挥 AI；与领域八的边界：本领域是本地环境，领域八是生产环境。", gapFix: "补法：以「程序如何运行」原理卡片占位，先补 CPU/内存/进程与算法思维的最小原理层，再挂 Stage 0 小节。",
    modules: [
      { name: "计算机原理", subs: ["CPU/内存/存储", "程序如何运行"], knowledge: [], gap: "原理层待补充" },
      { name: "操作系统", subs: ["文件与目录", "进程概念", "命令行"], knowledge: ["ops-k-linux-daily"] },
      { name: "网络基础", subs: ["客户端/服务器", "HTTP 请求链路", "浏览器验证"], knowledge: ["d6-k1"] },
      { name: "编程基础与思维", subs: ["变量/条件/循环", "分解问题", "看懂报错"], knowledge: [], gap: "算法与数据结构原理层待补充" },
      { name: "开发环境", subs: ["环境配置与验证", "Git 存档与回滚"], knowledge: ["d8-k2"] },
      { name: "开放互联网与数据基础", subs: ["域名与访问", "数据如何存储"], knowledge: ["tool-25", "d6-k2"] },
    ] },
  { no: 2, name: "产品思维与需求工程", tagline: "发现需求，定义产品", cat: "product", layerIds: ["layer-frontend"],
    goal: "知道要做什么、为什么做",
    outcome: "把模糊想法转成可执行规格——输入/输出/业务规则/状态转换/异常边界/可验证验收标准，并能交给 AI 智能体执行。",
    sources: "关口 0（d10-k1..k4）· 19 步 1–6 · d4-k2/k3 · 十系统 research · 通识单位经济/消费心理",
    stages: [1, 2], gaps: ["状态机建模、非功能需求量化分散 — 部分覆盖，节点层拼装"],
    outputs: ["选题卡与访谈记录", "AI 可执行规格（SPEC）", "MVP 切分与定价假设"], pitfalls: ["需求不明确就让 AI 高速生产错误产品", "把定价/转化假设当真实数据", "规格只有功能清单、没有异常与验收"], boundary: "与领域三的边界：本领域定「做什么、为什么」，领域三定「系统如何组织」；与领域八商业化子层的边界：定价假设在此定义，收费执行在领域八。", gapFix: "补法：状态机建模与非功能需求量化以节点拼装补齐，规格模板中强制状态转换与异常边界字段。",
    modules: [
      { name: "问题发现", subs: ["选题卡", "用户访谈", "竞品矩阵"], knowledge: ["d10-k1", "pf-k-idea", "pf-k-interview", "pf-k-competitor", "biz-market-research"] },
      { name: "产品思维与市场分析", subs: ["价值主张", "定位", "定价假设"], knowledge: ["pf-k-pricing", "d10-k3", "pf-c-positioning", "pf-c-breakeven"] },
      { name: "需求工程与建模", subs: ["需求澄清", "业务规则", "状态转换"], knowledge: ["d4-k2"], gap: "状态机建模部分覆盖" },
      { name: "AI 可执行规格设计", subs: ["SPEC 结构", "验收标准", "异常边界"], knowledge: ["d4-k3", "tpl-1", "gh-k-spec-three", "pf-k-prd"] },
      { name: "产品规划与设计", subs: ["MVP 切分", "信息架构", "四状态设计"], knowledge: ["d10-k2", "pf-k-ux", "d5-k3", "d5-k4", "d5-k5"] },
      { name: "产品验证", subs: ["落地页实验", "关口验收"], knowledge: ["d10-k1", "d10-k4"] },
    ] },
  { no: 3, name: "软件工程与系统架构", tagline: "设计架构，构建系统", cat: "backend", layerIds: ["layer-backend", "layer-data"],
    goal: "理解完整软件系统如何设计",
    outcome: "能判断单体 vs 微服务、划模块边界、设计数据库与 API、处理并发/事务/一致性、避免过度设计、让 AI 生成代码符合整体架构。",
    sources: "Stage 0.4 五层分工 · Stage 2/3.1/4 · 19 步 7–8 · 治理六环节与三门禁",
    stages: [0, 2, 3, 4], gaps: ["分布式（缓存/队列/一致性）偏入门 — 进阶", "GraphQL/RPC 对比弱 — 待补充"],
    outputs: ["五层架构图", "API 契约表", "权限矩阵", "选型一页纸（含退出路径）"], pitfalls: ["过度设计：单人产品先上微服务", "让 AI 自由发挥生成不一致的模块边界", "金额与权限规则散落在各层"], boundary: "与领域四的边界：本领域是设计判断，领域四是技术实现；同一技术（如数据库）在本领域讲建模取舍、在领域四讲操作。", gapFix: "补法：分布式与 GraphQL/RPC 以进阶卡片占位，先补缓存/队列/一致性的判断框架，不追求成体系深度。",
    modules: [
      { name: "软件工程基础", subs: ["治理六环节", "三门禁 git/test/security"], knowledge: ["gh-k-harness-map"] },
      { name: "系统分析与架构", subs: ["五层分工", "模块边界", "单体 vs 微服务"], knowledge: ["pf-k-tech"] },
      { name: "前端架构", subs: ["组件化", "状态管理", "路由"], knowledge: ["d5-k3", "d5-k4"] },
      { name: "后端架构", subs: ["分层与契约", "失败设计"], knowledge: ["d6-k1", "d6-k6", "d6-k7"] },
      { name: "数据架构", subs: ["建模", "事务一致性", "多租户隔离"], knowledge: ["d6-k2", "pf-k-data-api"] },
      { name: "API 架构与系统集成", subs: ["REST 契约", "第三方集成"], knowledge: ["d6-k1", "pf-k-data-api"] },
      { name: "分布式系统", subs: ["缓存", "队列", "一致性"], knowledge: [], gap: "进阶 / 待补充" },
      { name: "架构决策", subs: ["选型一页纸", "退出路径", "避免过度设计"], knowledge: ["pf-k-tech", "d9-k2"] },
    ] },
  { no: 4, name: "全栈软件开发技术", tagline: "掌握技术，独立开发", cat: "frontend", layerIds: ["layer-frontend", "layer-backend", "layer-data"],
    goal: "真正掌握构建软件所需的技术——不把学框架当目标，把理解一类技术问题当目标",
    outcome: "能独立交付端到端功能：组件化解决什么、状态管理为何存在、前端如何调后端并处理异步/错误/加载/安全/性能。",
    sources: "Stage 1 网页基础 · Stage 2 React+TS · Stage 3 Python+FastAPI 主线 · Stage 4 数据库 · d5-*/d6-k1..k7",
    stages: [1, 2, 3, 4], gaps: ["桌面与移动端弱 — 待补充", "实时通信 WebSocket/SSE 弱 — 待补充", "Node/Java 路线与 FastAPI 主线并存，须标注路线选择"],
    outputs: ["多页面前端应用", "带鉴权与权限的后端 API", "带迁移与备份的数据库"], pitfalls: ["把学某个框架 API 当学习目标，技术栈一变就归零", "前端校验代替后端校验", "金额用浮点、删除不留痕"], boundary: "与领域六的边界：普通业务功能在此，含模型能力的智能功能在领域六；与领域七的边界：实现在此，独立验证在领域七。", gapFix: "补法：实时通信与桌面/移动端以待补充卡片占位，标注路线选择（FastAPI 主线 vs Node/Java），补时先补判断框架。",
    modules: [
      { name: "Web 前端", subs: ["HTML/CSS/JS", "HTTP", "响应式与触控"], knowledge: ["d5-k3", "d5-k5", "d5-k8"] },
      { name: "前端框架与工程化", subs: ["React 组件", "状态管理", "类型门禁"], knowledge: ["d5-k4", "d8-k2"] },
      { name: "后端开发", subs: ["Python+FastAPI 主线", "业务逻辑", "失败设计"], knowledge: ["d6-k6", "d6-k7"] },
      { name: "API 开发", subs: ["REST", "参数验证", "错误处理"], knowledge: ["d6-k1"] },
      { name: "数据库与数据访问", subs: ["建模/ORM/迁移", "多租户", "备份"], knowledge: ["d6-k2", "d8-k6"] },
      { name: "身份与权限", subs: ["登录会话", "认证 vs 授权", "越权防护"], knowledge: ["d6-k3", "tr-10"] },
      { name: "文件系统与后台任务", subs: ["文件上传", "对象存储", "任务队列"], knowledge: ["d6-k4"] },
      { name: "第三方集成", subs: ["支付", "BaaS", "外部 API"], knowledge: ["tool-20", "tool-21", "tool-26", "d6-k5"] },
      { name: "实时通信 / 桌面与移动端", subs: ["WebSocket/SSE", "桌面端", "移动端"], knowledge: [], gap: "待补充" },
    ] },
  { no: 5, name: "AI 原生开发与智能体工程", tagline: "指挥 AI，高效开发", cat: "ai", layerIds: ["layer-ai", "layer-infra"],
    goal: "掌握如何让 AI 参与完整软件开发（核心差异化领域）",
    outcome: "不是写好一个 Prompt，而是组织一套能持续完成复杂软件任务的 AI 开发系统；知道什么可自主、什么须人工审核、什么须授权。",
    sources: "知识域 d1 AI 认知 · d4 提示/上下文/规格 · 每阶段 aiHow · gh-* 35 条 · 19 步 10",
    stages: [7, 8], gaps: ["工具层为易变知识，分散挂方法节点并标注复核日期，不绑定课程结构"],
    outputs: ["项目上下文包（规则/Skills）", "任务拆分与审查记录", "Agent 刹车与授权清单"], pitfalls: ["把写好一个 Prompt 当 AI 编程能力", "没有护栏就多智能体并行，加速产错", "把工具知识当长期知识，绑定单一工具"], boundary: "与领域六的边界：本领域是用 AI 开发软件，领域六是开发含 AI 的产品；与领域七的边界：审查评测的方法在此，独立验证体系在领域七。", gapFix: "补法：工具层为易变知识，分散挂到方法节点并标注复核日期；原理与方法沉淀为长期节点。",
    modules: [
      { name: "AI 编程基础", subs: ["四层范式 Vibe/Spec/Agentic/Harness", "能力边界与幻觉"], knowledge: ["gh-k-harness-map"] },
      { name: "AI 编程工具", subs: ["工具知识库 13 类", "易变层复核"], knowledge: ["tool-20", "tool-24"] },
      { name: "提示词工程", subs: ["需求澄清", "任务表达"], knowledge: ["d4-k2"] },
      { name: "上下文工程 ★", subs: ["项目上下文准备", "代码上下文"], knowledge: ["gh-k-code-context", "d4-k3"] },
      { name: "规格驱动开发 ★", subs: ["SPEC 三选一", "验收先行"], knowledge: ["d4-k3", "gh-k-spec-three", "tpl-1"] },
      { name: "智能体工作机制", subs: ["Harness 七件套", "刹车与授权"], knowledge: ["gh-k-harness-map", "gh-k-supply-chain"] },
      { name: "智能体协作 ★", subs: ["多智能体并行", "并行审查"], knowledge: ["gh-k-parallel-review"] },
      { name: "开发自动化", subs: ["Skills", "MCP", "Hooks", "浏览器验证"], knowledge: ["gh-k-skill-writing", "gh-k-browser-verify"] },
      { name: "AI 工程管理 ★", subs: ["人机协同控制", "审查分层 CI", "成本治理"], knowledge: ["gh-k-review-ci", "pf-k-build"] },
    ] },
  { no: 6, name: "AI 应用与智能产品工程", tagline: "打造智能，创造价值", cat: "ai", layerIds: ["layer-ai"],
    goal: "开发把 AI 作为核心功能的软件",
    outcome: "能把大模型做成可评测、可控成本、有安全边界的产品功能：AI 搜索、助手/Copilot、内容生产、自动化业务、AI SaaS、垂直应用。",
    sources: "Stage 5 文档与数据处理 · Stage 8 AI 产品工程 11 小节 · d7-k1/k2/k3/k7/k8 · d9-k4/k5",
    stages: [5, 8], gaps: ["Transformer 原理偏弱 — 原理待补充，应用层已覆盖", "AI 数据标注工程偏弱 — 待补充"],
    outputs: ["结构化输出的 AI 功能", "golden 评测集", "AI 成本账与限额降级"], pitfalls: ["Demo 能跑就当产品，缺评测/成本/失败处理", "让 AI 算账与定状态，确定性规则交给模型", "不设限额，成本失控（sc-cost）"], boundary: "与领域五的边界见领域五；与领域四的边界：模型调用是外部不可靠依赖，须按失败设计接入。", gapFix: "补法：Transformer 原理与数据标注工程以原理卡片占位，应用层已覆盖，先补评测与数据质量。",
    modules: [
      { name: "大模型基础", subs: ["模型选型", "计费与成本"], knowledge: ["d7-k1", "d9-k4"], gap: "Transformer 原理待补充" },
      { name: "模型使用与 Prompt 应用", subs: ["API 调用与流式", "结构化输出"], knowledge: ["d7-k2", "d7-k3"] },
      { name: "知识库工程与 RAG", subs: ["解析/切块", "混合检索", "引用与合规"], knowledge: ["d7-k3"] },
      { name: "Agent 应用与工作流", subs: ["工具调用", "多步编排"], knowledge: ["d7-k2"] },
      { name: "多模态", subs: ["图文理解与生成"], knowledge: [], gap: "多模态成体系内容待补充" },
      { name: "AI 数据工程", subs: ["数据管线", "标注"], knowledge: [], gap: "待补充" },
      { name: "AI 评测", subs: ["golden tasks", "回归评测"], knowledge: ["d7-k7", "gh-k-golden-tasks"] },
      { name: "AI 安全与成本优化", subs: ["注入防护", "限额降级", "防刷"], knowledge: ["d7-k8", "d9-k5", "sc-cost"] },
    ] },
  { no: 7, name: "软件质量、安全与可靠性工程", tagline: "保证质量，安全可靠", cat: "quality", layerIds: ["layer-infra"],
    goal: "确保 AI 做出的软件可用、安全、可靠——建立独立于代码生成的验证体系",
    outcome: "禁止 AI 自生成、自测试、自判断即视为合格；用测试分层、门禁、审查与可观测性独立验证交付。",
    sources: "Stage 7 工程化 · d8-k1/k2/k5/k7 · pf-k-test · gh-k-golden-tasks/review-ci/supply-chain · 排错体系",
    stages: [7, 9], gaps: ["SBOM、性能压测成体系内容弱 — 进阶待补充"],
    outputs: ["测试分层套件", "CI 门禁流水线", "故障手册与恢复演练记录"], pitfalls: ["AI 自生成、自测试、自判断即视为合格", "只测成功路径，不测越权与金额", "秘密进仓库与日志"], boundary: "与领域五的边界：AI 代码验证方法与领域五共享，独立验证的责任与门禁在本领域；合规风险（通识法律）主归属在此。", gapFix: "补法：SBOM 与性能压测以进阶卡片占位，先补依赖审查与容量判断，再补工具链。",
    modules: [
      { name: "软件测试", subs: ["测试分层", "Mock", "E2E"], knowledge: ["d8-k1", "pf-k-test"] },
      { name: "AI 代码验证", subs: ["golden 评测", "浏览器验证"], knowledge: ["gh-k-golden-tasks", "gh-k-browser-verify"] },
      { name: "软件质量与工程治理", subs: ["类型与构建门禁", "审查分层 CI", "内容门禁先例"], knowledge: ["d8-k2", "gh-k-review-ci"] },
      { name: "性能工程", subs: ["性能压测", "容量"], knowledge: [], gap: "进阶待补充" },
      { name: "安全工程与数据安全", subs: ["密钥治理", "权限", "脱敏"], knowledge: ["d8-k5", "d6-k7"] },
      { name: "AI 安全", subs: ["注入防护", "Agent 权限"], knowledge: ["d7-k8"] },
      { name: "可靠性工程", subs: ["可观测性", "故障恢复", "备份回滚"], knowledge: ["d8-k7", "d8-k6"] },
      { name: "供应链安全", subs: ["依赖审查", "SBOM"], knowledge: ["gh-k-supply-chain"], gap: "SBOM 进阶待补充" },
    ] },
  { no: 8, name: "软件交付、云基础设施与持续运营", tagline: "上线运行，长期发展", cat: "infra", layerIds: ["layer-infra"],
    goal: "交付给用户并长期稳定运行，含持续运营与商业化子层",
    outcome: "能完成版本、构建、部署、监控、故障恢复与成本管理；托管式与自主云两种部署模式能对比选型；商业化经营不丢失。",
    sources: "Stage 6 服务部署 · Stage 9 运营可靠性 · ops-* 38 条 · 19 步 12–19 · 出海十系统 · 通识八主题 · 经营模板",
    stages: [6, 9], gaps: ["商业化内容安放在本领域子层 + 商业运营视图，不硬塞进技术领域"],
    outputs: ["可公开访问的线上版本", "监控告警与 Runbook", "成本账与商业化经营记录"], pitfalls: ["能打开页面就宣布上线，缺备份/监控/回滚", "数据库与面板开公网", "把经营假设数字当营收"], boundary: "与领域一的边界：生产环境在此，本地地基在领域一；商业化子层承接收费/增长/客服/财务，不硬塞进技术领域。", gapFix: "补法：商业化内容以子层组织（19 步 13–19、十系统经营部分、通识经营主题），与技术节点以关系链接。",
    modules: [
      { name: "版本管理与构建发布", subs: ["Git 协作", "CI/CD", "灰度回滚"], knowledge: ["gh-k-review-ci", "d9-k6", "pf-k-launch", "tpl-6"] },
      { name: "服务器与容器化", subs: ["Linux/SSH/防火墙", "Docker/systemd"], knowledge: ["ops-k-server-selection", "ops-k-linux-daily", "ops-k-ssh", "ops-k-users-firewall", "ops-k-docker-prod", "ops-k-systemd"] },
      { name: "云平台与网络域名", subs: ["反向代理", "DNS/HTTPS", "备案与海外"], knowledge: ["ops-k-nginx-caddy", "ops-k-ports-dns", "tool-23", "tool-24", "tool-25", "d9-k3"] },
      { name: "环境管理", subs: ["环境分离", "部署选型"], knowledge: ["d9-k1", "d9-k2", "tool-20", "tool-21"] },
      { name: "监控运维与故障恢复", subs: ["日志/监控/告警", "备份演练", "Runbook"], knowledge: ["ops-k-logs", "ops-k-monitoring", "ops-k-backup-drill", "ops-k-incident", "d8-k6"] },
      { name: "成本管理与持续演进", subs: ["成本账", "安全更新", "迭代路线"], knowledge: ["ops-k-cost-ledger", "ops-k-patching", "pf-k-iterate"] },
      { name: "持续运营与商业化（子层）", subs: ["收费/增长/分析（19 步 13–15）", "十系统销售/支付/客服/获客", "通识八主题", "经营模板与自动化蓝图"], knowledge: ["pf-k-payment", "pf-k-growth", "pf-k-analytics", "biz-global-payment"] },
    ] },
];

export const domainModuleNode = (d: Domain8, m: DomainModule, idx: number): MapNode => node({
  // knowledge 在下方合并 431 索引中主归属本领域本模块的真实条目 ID
  id: `domain${d.no}-module-${idx}`, title: m.name, cat: d.cat,
  stageLabel: `领域 ${["一","二","三","四","五","六","七","八"][d.no - 1]} · ${d.name}`,
  level: "必备", status: m.gap ? "待补充" : "已映射",
  positioning: `${d.goal}。本模块二级内容：${m.subs.join("、")}。`,
  principle: `原有内容已溶解进本领域：${d.sources}。来源只是溯源标签，学习在本领域内完成。`,
  why: d.outcome,
  implementation: `按二级内容逐项学习并实践：${m.subs.join(" → ")}。${m.gap ? `缺口诚实标注：${m.gap}，不假装已覆盖。` : ""}`,
  techs: m.subs,
  knowledge: [...new Set([...m.knowledge,
    ...ITEM_INDEX.filter((r) => r[5] === d.no && r[6] === m.name).map((r) => r[0])])].slice(0, 24),
  caseNote: "团长订单助手（设计演练）在本模块的对照见完整软件创造流程十步。",
  practice: [`完成「${m.name}」的二级内容实践：${m.subs[0] ?? m.name}`],
  acceptance: [d.outcome],
  sourceTags: [`领域${["一","二","三","四","五","六","七","八"][d.no - 1]}模块`, ...d.stages.map((n) => `Stage ${n}`)],
  relations: [{ type: "组成", target: `领域${["一","二","三","四","五","六","七","八"][d.no - 1]} · ${d.name}` }],
  meta: [m.gap ? "待补充占位" : "方法层 · 长期", ...(m.knowledge.length ? ["canonical 主条目引用"] : [])],
  form: "知识", primaryDomain: d.no,
});

// 完整软件创造流程十步（贯穿主线，带质量门回路）
export interface CreationStep {
  no: string; title: string; domains: string; tools: string; output: string;
  acceptance: string; align: string; caseNote: string;
}
export const CREATION_FLOW: CreationStep[] = [
  { no: "01", title: "发现问题与机会", domains: "领域二", tools: "访谈、竞品矩阵", output: "选题卡、访谈记录、不做清单", acceptance: "痛点有原话证据", align: "19 步 1–3 + 关口 0", caseNote: "团长接龙整理痛点（假设）" },
  { no: "02", title: "需求分析与产品定义", domains: "领域二", tools: "PRD、定价演练", output: "价值主张、MVP 切分", acceptance: "免费/付费边界写清", align: "19 步 4–6", caseNote: "MVP 三件事、每月 3 团免费额度（假设）" },
  { no: "03", title: "规格设计与验收标准", domains: "领域二 / 五", tools: "SPEC 模板、验收清单", output: "AI 可执行规格", acceptance: "输入/输出/规则/异常/验收齐备", align: "19 步 5 + d4-k3", caseNote: "接龙解析规则与金额零容忍标准" },
  { no: "04", title: "系统架构与技术方案", domains: "领域三 / 四", tools: "架构图、ER、API 契约", output: "五层架构、权限矩阵", acceptance: "数据归属无歧义", align: "19 步 7–8", caseNote: "Web + API + 数据库 + 模型抽取（设计）" },
  { no: "05", title: "项目上下文与 AI 任务规划", domains: "领域五", tools: "Skills、AGENTS、上下文工程", output: "任务拆分、上下文包", acceptance: "AI 能按规格自主推进小步", align: "治理六环节前三步 + gh-k-harness-map", caseNote: "解析链任务拆分与刹车设置" },
  { no: "06", title: "AI 辅助开发与工程实现", domains: "领域四 / 五 / 六", tools: "AI 编程工具、并行审查", output: "可运行功能切片", acceptance: "核心链路浏览器跑通", align: "19 步 9–10 + 13（支付在开发步集成）", caseNote: "AI 抽取 + 确定性算账（设计）" },
  { no: "07", title: "测试、安全与质量验证", domains: "领域七", tools: "测试分层、golden 评测、CI 门禁", output: "测试套件、评测报告", acceptance: "质量门：不满足回 06（实现）或 03（规格）", align: "19 步 11 + Stage 7", caseNote: "30 样本 golden、越权实测" },
  { no: "08", title: "构建、部署与发布", domains: "领域八", tools: "CI/CD、Docker、托管/云服务器", output: "线上版本、上线清单", acceptance: "健康检查过、可回滚", align: "19 步 12 + Stage 6", caseNote: "双部署方案对比后定版（未上线）" },
  { no: "09", title: "监控、运营与用户反馈", domains: "领域八", tools: "日志监控、周数据表、客服 SOP", output: "指标与反馈闭环", acceptance: "故障先于用户被发现", align: "19 步 14/15/17 + Stage 9", caseNote: "增长/分析/客服均为演练假设（收费已在开发步接好）" },
  { no: "10", title: "维护、优化与持续演进", domains: "领域八 / 二", tools: "版本路线、财务合规、决策记录", output: "迭代或关停决策", acceptance: "单位经济算得清", align: "19 步 16/18/19", caseNote: "规模化路径假设推演" },
];
export const creationStepNode = (s: CreationStep): MapNode => node({
  id: `creation-${s.no}`, title: `创造流程 ${s.no} · ${s.title}`, cat: "product",
  stageLabel: "完整软件创造流程（贯穿主线）", level: "必备",
  positioning: `需要知识：${s.domains}；对齐原有体系：${s.align}。`,
  principle: s.no === "07"
    ? "质量门回路：是否满足交付标准？否 → 回 06 重新实现，或回 03 修订规格。禁止 AI 自生成、自测试、自判断即视为合格。"
    : "软件创造全过程 + 工程能力成长是核心组织方式，而非技术目录。",
  why: `成果：${s.output}。没有这一步的成果，下一步只能靠猜。`,
  implementation: `工具：${s.tools}。按成果清单推进，过验收再进入下一步。`,
  techs: s.tools.split("、"), knowledge: [],
  caseNote: `团长订单助手（设计演练）：${s.caseNote}`,
  practice: [`产出本步成果：${s.output}`],
  acceptance: [s.acceptance],
  sourceTags: [`创造流程 ${s.no}`, s.align],
  relations: [{ type: "应用", target: s.domains }],
  meta: ["贯穿主线"],
  form: "方法",
});

// 五级能力模型（由真实学习状态派生，初始为空）
export const ABILITY_LEVELS = [
  { level: "L1", name: "理解认知", desc: "能解释概念、原理、用途", evidence: "收藏/清单节点 + 原文测验答对" },
  { level: "L2", name: "工具应用", desc: "能用工具完成单项任务", evidence: "实践打卡 + 阶段互动练习答对" },
  { level: "L3", name: "独立实现", desc: "能独立完成具体功能", evidence: "节点标记已掌握 + 条目练习答对 / 领域结业测评通过" },
  { level: "L4", name: "系统构建", desc: "能设计、构建、验证完整系统", evidence: "跨领域掌握 + 案例流实践 / 多领域结业通过" },
  { level: "L5", name: "工程治理", desc: "能优化、维护、管理复杂系统", evidence: "质量/交付领域实践与掌握" },
];

// 对照卡
export const CONTRASTS: { title: string; left: [string, string]; right: [string, string] }[] = [
  { title: "用 AI 开发 ≠ 开发含 AI 的产品",
    left: ["领域五 · AI 原生开发", "让 AI 参与软件开发：上下文、规格、Harness、多智能体、人机协同。产出是软件本身。"],
    right: ["领域六 · AI 应用工程", "把 AI 作为产品核心功能：RAG、Agent 应用、评测、成本与安全。产出是智能功能。"] },
  { title: "AI 工具知识 ≠ AI 编程知识",
    left: ["工具（易变层）", "13 类工具分散挂到它支撑的方法节点下，标注复核日期（2026-12-21），价格以官网为准；工具库只作跨领域检索索引。"],
    right: ["编程知识（长期体系）", "原理、规格、架构、验证等长期能力归八大领域，工具更替不影响体系骨架。"] },
  { title: "AI 生成能力 ≠ 软件交付能力",
    left: ["生成", "AI 快速产出代码与内容，门槛被大幅降低。"],
    right: ["交付（领域七独立验证）", "需求定义、架构判断、结果验证、风险控制的重要性上升；独立验证体系决定能否交付。"] },
  { title: "托管部署 vs 自主云基础设施",
    left: ["托管式（BaaS/平台）", "Supabase / CloudBase / 静态托管：免运维、快速上线，受平台条款与用量计价约束。"],
    right: ["自主云基础设施", "云服务器 + Docker + 反向代理：数据自控、成本可控，但安全/备份/故障全自理。详见开发交付对比表。"] },
];

// 实战项目递进体系
export const PROJECT_LADDER: { no: number; name: string; domains: string; status: Status; desc: string }[] = [
  { no: 1, name: "静态网站与内容管理系统", domains: "领域一 / 二 / 四", status: "蓝图扩展", desc: "从页面、内容与部署入门，跑通创造流程 01–08 的最小闭环。" },
  { no: 2, name: "用户登录与数据管理 SaaS", domains: "领域四 / 七", status: "蓝图扩展", desc: "鉴权、权限、多租户隔离与数据管理，越权实测为验收核心。" },
  { no: 3, name: "订单管理与业务自动化系统", domains: "领域二 / 四 / 五 / 六 / 七", status: "已设计（演练）", desc: "团长订单助手（设计演练）：接龙导入、AI 解析、金额计算、未付款名单。" },
  { no: 4, name: "AI 知识库与 RAG 应用", domains: "领域六", status: "蓝图扩展", desc: "解析、切块、混合检索、引用与评测，数据管线完整闭环。" },
  { no: 5, name: "AI Agent 工作流系统", domains: "领域五 / 六", status: "蓝图扩展", desc: "多智能体协作、工具调用、刹车与授权、人机协同控制。" },
  { no: 6, name: "带支付、权限、监控、部署的完整 SaaS", domains: "八领域综合", status: "蓝图扩展", desc: "支付订阅、权限体系、监控告警、双部署方案与持续运营的完整产品。" },
];

// 映射表 → 八大领域归属（人工映射）
export const MAPPING_DOMAIN: Record<string, number> = {
  "准备开发环境": 1, "需求验证": 2, "规格与定价": 2, "页面设计": 2,
  "用户认证": 4, "API 与契约": 3, "数据建模": 3, "多租户隔离": 4,
  "文件上传": 4, "AI 解析": 6, "AI 评测与安全": 6, "后台任务/通知": 4,
  "支付订阅": 8, "测试与门禁": 7, "部署上线": 8, "监控与故障": 8,
  "备份恢复": 7, "增长获客": 8, "数据分析": 8, "客服退款": 8,
  "财务合规": 8, "规模化/关停": 8, "经营报表/AI 报告": 6,
  "商品/客户管理": 4, "OAuth/短信/CDN": 4, "表格/图表/批量操作 UI": 4,
};

// ---------------------------------------------------------------- 原有体系有机融入：统一节点注册表
// 原则：一个节点一个主归属、多条关联；Stage/19步/十系统/通识/工具/模板/排错
// 降级为来源标签与筛选视角，不再是与八大领域并列的目录。不复制正文、不重复计数。
export type ContentForm = "知识" | "方法" | "工具" | "模板" | "排错" | "场景" | "经营" | "通识" | "概念";
export const DOMAIN_CN = ["一", "二", "三", "四", "五", "六", "七", "八"];
export interface IntegratedNode {
  key: string; title: string; domain: number; form: ContentForm;
  sourceTags: string[]; stages: number[]; creation: string[]; ability: string;
  status: Status; knowledge: string[]; summary: string; node: MapNode;
}
const CREATION_BY_DOMAIN: Record<number, string[]> = {
  1: ["04", "05"], 2: ["01", "02", "03"], 3: ["04"], 4: ["06"],
  5: ["05", "06"], 6: ["06"], 7: ["07"], 8: ["08", "09", "10"],
};
interface IntegratedSeed {
  key: string; title: string; domain: number; form: ContentForm; sourceTags: string[];
  stages?: number[]; creation?: string[]; ability?: string; status?: Status;
  knowledge?: string[]; summary: string; principle?: string; why?: string;
  implementation?: string; techs?: string[]; practice?: string[]; acceptance?: string[];
  aiHow?: string; relations?: { type: string; target: string }[]; meta?: string[];
  deliverables?: string[]; caseNote?: string;
  sceneNote?: string; toolNote?: string; errorNote?: string;
}
function integrated(seed: IntegratedSeed): IntegratedNode {
  const d = DOMAIN8[seed.domain - 1];
  const domainName = d?.name ?? "";
  const meta = seed.meta ?? [
    seed.form === "工具" || seed.form === "经营" ? "易变层 · 复核 2026-12-21" : "原理/方法层 · 长期",
    ...((seed.knowledge?.length ?? 0) > 0 ? ["canonical 主条目引用"] : []),
  ];
  const n = node({
    id: seed.key, title: seed.title, cat: d?.cat ?? "product",
    stageLabel: `领域${DOMAIN_CN[seed.domain - 1]} · ${domainName}（主归属）`,
    level: seed.ability === "L5" || seed.ability === "L4" ? "进阶" : "必备",
    status: seed.status ?? "已映射",
    positioning: seed.summary,
    principle: seed.principle ?? "一个节点一个主归属：本内容按它回答的工程能力归入本领域，跨领域部分以关系链接，不复制正文、不重复计数；来源标签只作溯源与筛选视角。",
    why: seed.why ?? (d ? d.outcome : ""),
    implementation: seed.implementation ?? "在本领域内按模块顺序学习并完成实践；模板、排错、工具、测验随节点呈现。",
    techs: seed.techs ?? [], knowledge: seed.knowledge ?? [],
    caseNote: seed.caseNote, practice: seed.practice ?? [`完成「${seed.title}」的实践并打卡`],
    acceptance: seed.acceptance ?? ["实践打卡完成，产出可演示可复现"],
    aiHow: seed.aiHow, deliverables: seed.deliverables,
    sourceTags: seed.sourceTags, meta, form: seed.form, primaryDomain: seed.domain,
    sceneNote: seed.sceneNote, toolNote: seed.toolNote, errorNote: seed.errorNote,
    relations: [
      { type: "组成", target: `领域${DOMAIN_CN[seed.domain - 1]} · ${domainName}` },
      ...(seed.relations ?? []),
    ],
  });
  return {
    key: seed.key, title: seed.title, domain: seed.domain, form: seed.form,
    sourceTags: seed.sourceTags, stages: seed.stages ?? [],
    creation: seed.creation ?? CREATION_BY_DOMAIN[seed.domain] ?? [],
    ability: seed.ability ?? "L3", status: n.status,
    knowledge: seed.knowledge ?? [], summary: seed.summary, node: n,
  };
}

// Stage 0–9 溶解：每 Stage 按能力拆入领域，Stage 成为节点属性与学习路径视角。
// 每 Stage 的第一个拆分节点沿用旧 id（stage-N），保留既有学习标记。
const STAGE_SPLITS: { stage: number; domain: number; title: string; focus: string; knowledge: string[] }[] = [
  { stage: 0, domain: 1, title: "计算机与环境地基", focus: "环境/目录/架构/运行原理，装好并验证", knowledge: [] },
  { stage: 0, domain: 5, title: "指挥 AI 的地基", focus: "能指挥 AI 且看懂它在干什么", knowledge: ["gh-k-harness-map"] },
  { stage: 0, domain: 8, title: "Git 存档与回滚", focus: "提交、回滚与版本纪律", knowledge: ["d8-k2"] },
  { stage: 1, domain: 4, title: "Web 前端基础", focus: "HTML/CSS/JS 骨架、外观与行为", knowledge: ["d5-k3", "d5-k5"] },
  { stage: 1, domain: 1, title: "HTTP 与浏览器原理", focus: "请求链路、客户端/服务器、浏览器验证", knowledge: ["d6-k1"] },
  { stage: 2, domain: 4, title: "前端框架与工程化", focus: "React + TypeScript 组件/状态/路由", knowledge: ["d5-k3", "d5-k4", "d5-k8"] },
  { stage: 2, domain: 3, title: "前端架构", focus: "组件边界、状态归属与数据请求组织", knowledge: ["pf-k-ux"] },
  { stage: 3, domain: 4, title: "后端 API、权限、文件与任务", focus: "鉴权授权、支付回调、文件上传、后台任务（Python + FastAPI 主线）", knowledge: ["d6-k1", "d6-k3", "d6-k4", "d6-k5"] },
  { stage: 3, domain: 3, title: "后端架构与契约", focus: "分层、契约、事务与幂等设计", knowledge: ["pf-k-data-api"] },
  { stage: 3, domain: 7, title: "失败设计与后端安全", focus: "并发、超时重试限流、越权防护", knowledge: ["d6-k6", "d6-k7", "tr-10"] },
  { stage: 4, domain: 4, title: "数据库与数据访问", focus: "建模、迁移、备份、权限隔离", knowledge: ["d6-k2", "d8-k6", "ops-k-db-ops"] },
  { stage: 4, domain: 3, title: "数据架构", focus: "实体关系、归属与一致性取舍", knowledge: ["pf-k-data-api"] },
  { stage: 4, domain: 6, title: "向量检索", focus: "Embedding 入库与检索实测", knowledge: [] },
  { stage: 5, domain: 6, title: "文档解析与数据管线", focus: "文档/表格/网页 → 可检索、可引用、可评测的数据管线", knowledge: ["d7-k3", "d6-k4"] },
  { stage: 6, domain: 8, title: "部署、服务器、反向代理与 HTTPS", focus: "Linux/SSH/防火墙、Docker/systemd、域名备案、监控回滚", knowledge: ["ops-k-server-selection", "ops-k-linux-daily", "ops-k-ssh", "ops-k-users-firewall", "ops-k-nginx-caddy", "ops-k-docker-prod", "ops-k-systemd", "ops-k-ports-dns", "tool-24", "tool-25"] },
  { stage: 7, domain: 7, title: "测试、门禁、审查与供应链", focus: "测试、门禁、审查、日志约束 AI 与自己", knowledge: ["d8-k1", "d8-k2", "gh-k-review-ci", "gh-k-golden-tasks"] },
  { stage: 7, domain: 5, title: "Agent 权限治理", focus: "刹车、授权与供应链安全", knowledge: ["gh-k-supply-chain"] },
  { stage: 8, domain: 6, title: "AI 产品工程主体", focus: "选型成本、结构化输出、工具调用、检索记忆、流式、Agent、评测、注入安全、限额降级", knowledge: ["d7-k1", "d7-k2", "d7-k3", "d7-k7", "d7-k8"] },
  { stage: 8, domain: 5, title: "Harness 四件套落地", focus: "上下文/规格/Skills/审查在 AI 功能开发中的落地", knowledge: ["d4-k2", "d4-k3"] },
  { stage: 9, domain: 8, title: "监控、恢复、成本与 Runbook", focus: "看见问题、恢复数据、安全发布、算清账", knowledge: ["ops-k-logs", "ops-k-monitoring", "ops-k-backup-drill", "ops-k-incident", "ops-k-cost-ledger", "d9-k1", "d9-k2", "d9-k4", "d9-k5", "d9-k6"] },
  { stage: 9, domain: 7, title: "可靠性工程", focus: "容错、降级与故障恢复的验证体系", knowledge: ["d8-k6", "d8-k7"] },
];
const stageSplitNodes: IntegratedNode[] = STAGE_SPLITS.map((sp, i) => {
  const s = STAGES[sp.stage];
  const isFirst = STAGE_SPLITS.findIndex((x) => x.stage === sp.stage) === i;
  return integrated({
    key: isFirst ? `stage-${sp.stage}` : `stage-${sp.stage}-d${sp.domain}`,
    title: sp.title, domain: sp.domain, form: "知识",
    sourceTags: [`Stage ${sp.stage}`, s?.sections ?? ""].filter(Boolean),
    stages: [sp.stage], ability: sp.stage === 0 ? "L2" : "L3",
    knowledge: sp.knowledge,
    summary: `${sp.focus}。Stage ${sp.stage}「${s?.title ?? ""}」按能力溶解进本领域，Stage 只作学习路径视角。`,
    principle: `学习顺序 ≠ 产品生命周期：Stage 是「学什么」的路径视角，领域是「哪种能力」的主归属。前置：${s?.prereq ?? ""}。`,
    implementation: `阶段小节（${s?.sections ?? ""}）中属于本领域的部分在此学习；阶段产出、checklist 与 selfTest 随节点呈现，产出成为 L3/L4 能力证据。`,
    practice: [`完成 Stage ${sp.stage} 本领域部分的阶段清单与自测`, `交付阶段产出：${s?.output ?? ""}`],
    acceptance: ["阶段清单打卡完成", `产出可演示：${s?.output ?? ""}`],
    aiHow: s?.aiHow,
    relations: [{ type: "前置依赖", target: s?.prereq ?? "无" }],
    deliverables: [s?.output ?? "阶段产出"],
  });
});

// AI 方法论 → 领域五主体；治理六环节进创造流程；三门禁进领域七
const methodNodes: IntegratedNode[] = [
  ...HARNESS.map((h, i) => integrated({
    key: `harness-${i}`, title: `Harness · ${h.name}`, domain: 5, form: "方法",
    sourceTags: ["AI 方法论", "Harness 七件套"], stages: [7, 8], ability: "L4",
    knowledge: ["gh-k-harness-map"],
    summary: `${h.desc}。落地顺序：方法 → 刹车 → 审查 → 上下文 → 手脚 → 省钱 → 并行（并行最后）。`,
    aiHow: "方法论决定每一步谁做、怎么验：AI 执行，人定标准并实测验收。",
  })),
  integrated({
    key: "governance-six", title: "治理六环节（澄清→SPEC→计划→实现→审查→交付）", domain: 5, form: "方法",
    sourceTags: ["AI 方法论", "治理六环节"], creation: ["03", "05", "06", "07"], ability: "L4",
    knowledge: ["gh-k-harness-map", "d4-k3"],
    summary: "创造流程 03/05/06/07 的执行纪律：先澄清与规格，再计划实现，审查后交付。",
    relations: [{ type: "应用", target: "创造流程 03/05/06/07" }],
  }),
  integrated({
    key: "three-gates", title: "三门禁（git / test / security）", domain: 7, form: "方法",
    sourceTags: ["AI 方法论", "三门禁"], stages: [7], creation: ["07"], ability: "L4",
    knowledge: ["gh-k-review-ci", "d8-k2"],
    summary: "提交、测试、安全三道门禁独立于代码生成：门禁红无法合并。",
    relations: [{ type: "风险", target: "AI 自生成自判断即视为合格" }],
  }),
  integrated({
    key: "content-governance", title: "内容治理（时效四层 / canonical / 时代注脚）", domain: 7, form: "方法",
    sourceTags: ["内容治理"], ability: "L5", knowledge: ["gh-k-review-ci"],
    summary: "治理规则本身作为教学内容：时效分层、canonical 主条目、精简登记、旧写法注脚；节点上的元数据徽标即其呈现。check-content 门禁是真实先例。",
    meta: ["工程治理 · L5"],
  }),
];

// 工具 13 类 → 分散挂到方法节点；工具库只作跨领域检索索引
const TOOL_DOMAIN: Record<string, { domain: number; knowledge: string[]; method: string }> = {
  "零代码建站": { domain: 2, knowledge: [], method: "产品验证与原型" },
  "AI 编辑器": { domain: 5, knowledge: [], method: "AI 辅助开发" },
  "CLI 智能体": { domain: 5, knowledge: [], method: "智能体工作机制" },
  "模型与聊天": { domain: 6, knowledge: ["d7-k1"], method: "模型使用" },
  "设计原型": { domain: 2, knowledge: ["pf-k-ux"], method: "产品设计" },
  "BaaS 后端": { domain: 4, knowledge: ["tool-20", "tool-21"], method: "后端与数据访问" },
  "部署域名": { domain: 8, knowledge: ["tool-23", "tool-25"], method: "构建部署与域名" },
  "支付商业": { domain: 8, knowledge: ["tool-26"], method: "收费与商业化" },
  "获客数据": { domain: 8, knowledge: ["pf-k-growth"], method: "用户增长" },
  "自动化扩展": { domain: 5, knowledge: [], method: "开发自动化" },
  "开发框架与基础设施": { domain: 4, knowledge: [], method: "全栈开发" },
  "服务器与运维": { domain: 8, knowledge: ["tool-24"], method: "服务器与容器化" },
  "Harness 与评测": { domain: 5, knowledge: ["gh-k-golden-tasks"], method: "审查评测" },
};
const toolNodes: IntegratedNode[] = TOOL_CATS.map((cat, i) => {
  const m = TOOL_DOMAIN[cat] ?? { domain: 5, knowledge: [], method: "方法节点" };
  return integrated({
    key: `tool-cat-${i}`, title: `工具 · ${cat}`, domain: m.domain, form: "工具",
    sourceTags: ["工具", cat], ability: "L2", knowledge: m.knowledge,
    summary: `工具是方法的实现载体，挂在「${m.method}」方法节点下，不单独成领域。选型纪律：先定约束、查官网当日价格、用免费额度跑真实任务、记录替代方案与退出路径。`,
    relations: [{ type: "实现", target: m.method }, ...(cat === "Harness 与评测" ? [{ type: "应用", target: "领域七 · AI 代码验证" }] : [])],
    practice: [`为当前项目做「${cat}」选型一页纸并记录替代方案`],
    acceptance: ["每个关键工具都有退出路径", "价格以官网当日为准（易变层）"],
  });
});

// 产品生产 19 步 → 创造流程十步的执行细化 + 领域主归属
const STEP_DOMAIN: Record<string, { domain: number; creation: string[] }> = {
  idea: { domain: 2, creation: ["01"] }, interview: { domain: 2, creation: ["01"] },
  competitor: { domain: 2, creation: ["01"] }, pricing: { domain: 2, creation: ["02"] },
  prd: { domain: 2, creation: ["03"] }, ux: { domain: 2, creation: ["02"] },
  tech: { domain: 3, creation: ["04"] }, "data-api": { domain: 3, creation: ["04"] },
  mvp: { domain: 4, creation: ["06"] }, build: { domain: 5, creation: ["06"] },
  test: { domain: 7, creation: ["07"] }, launch: { domain: 8, creation: ["08"] },
  payment: { domain: 8, creation: ["06"] }, growth: { domain: 8, creation: ["09"] },
  analytics: { domain: 8, creation: ["09"] }, iterate: { domain: 8, creation: ["10"] },
  support: { domain: 8, creation: ["09"] }, "finance-legal": { domain: 8, creation: ["10"] },
  "scale-exit": { domain: 8, creation: ["10"] },
};
export const CREATION_STEP_DETAIL: Record<string, { steps: string[]; discipline?: string }> = {
  "01": { steps: ["idea", "interview", "competitor"] },
  "02": { steps: ["pricing", "ux"] },
  "03": { steps: ["prd"], discipline: "治理六环节：澄清 → SPEC，验收标准先行" },
  "04": { steps: ["tech", "data-api"] },
  "05": { steps: [], discipline: "治理六环节：计划与上下文准备。本步无独立 19 步节点——build 的计划半段在此完成、实现半段在 06，不重复计数；payment 在 06 开发步集成，09 只做运营变现。" },
  "06": { steps: ["mvp", "build", "payment"], discipline: "治理六环节：实现，危险动作须授权；支付在开发步集成、发布前接好" },
  "07": { steps: ["test"], discipline: "治理六环节：审查；三门禁 git/test/security 在领域七" },
  "08": { steps: ["launch"] },
  "09": { steps: ["growth", "analytics", "support"] },
  "10": { steps: ["iterate", "finance-legal", "scale-exit"] },
};
const stepNodes: IntegratedNode[] = PRODUCT_STEPS.map((p) => {
  const m = STEP_DOMAIN[p.id] ?? { domain: 2, creation: ["01"] };
  const lc = lifecycleOfProductStep(p.id);
  const sop = PRODUCT_STEP_SOP[p.id];
  return integrated({
    key: `pf-step-${p.id}`, title: PRODUCT_STEP_TITLES[p.id] ?? p.id, domain: m.domain, form: "知识",
    sourceTags: [`19步·${p.no} ${PRODUCT_STEP_TITLES[p.id] ?? p.id}`, `全景10步·${lc?.num ?? "?"} ${lc?.short ?? ""}`, p.phase],
    stages: p.stages.startsWith("关口") ? [] : (p.stages.match(/\d+/g) ?? []).map(Number), creation: m.creation, ability: "L4",
    knowledge: [`pf-k-${p.id}`],
    summary: `全景第 ${lc?.num ?? "?"} 步「${lc?.short ?? ""}」的 19 步下钻 SOP（${p.phase}，关联 ${p.stages}；创造流程 ${m.creation.join("/")} 执行细化）。目标：${sop?.goal ?? ""}模板：${sop?.template ?? ""}避坑：${(sop?.pitfalls ?? []).join("；")}。`,
    implementation: `清单：${(sop?.checklist ?? []).join("；")}。按步内模板产出交付物，过关口验收再进入下一步；团长订单助手在本步以 caseDo/caseArtifact/caseDecision 演练（虚构）。`,
    practice: [`完成本步 4 项打卡清单（pf-check-${p.id}-1..4 口径）`],
    acceptance: [sop?.gate ?? "本步产出物齐备，关口验收通过"],
    deliverables: sop?.outputs ?? ["步内产出物模板", "关口验收记录"],
    caseNote: sop?.caseNote ?? "本步演练做法见产品全景对应步，数字为假设。",
    relations: [{ type: "组成", target: `全景第 ${lc?.num ?? "?"} 步 · ${lc?.short ?? ""}` }, { type: "应用", target: `创造流程 ${m.creation.join("/")}` }],
  });
});

// 出海十系统 → 领域二 + 领域八商业化子层（逐系统定制：目标/最小版/动作/验收取自原体系全字段）
const BIZ_DOMAIN: Record<string, number> = {
  research: 2, product: 3, ai: 5, brand: 2, acquisition: 8,
  sales: 8, payment: 8, support: 8, automation: 5, finance: 8,
};
const ITEM_ID_SET = new Set(ITEM_INDEX.map((r) => r[0]));
const bizNodes: IntegratedNode[] = BIZ_SYSTEMS.map((b) => {
  const detail = BIZ_SYSTEMS_DETAIL.find((x) => x.id === b.id);
  const domain = BIZ_DOMAIN[b.id] ?? 8;
  return integrated({
    key: `biz-sys-${b.id}`, title: b.name, domain, form: "经营",
    sourceTags: [`十系统·${b.name}`],
    stages: detail?.stageNos ?? (b.stages.match(/\d+/g) ?? []).map(Number), ability: "L4",
    knowledge: [...new Set([
      ...(detail?.itemIds ?? []).filter((id) => ITEM_ID_SET.has(id)),
      ...(b.id === "payment" ? ["biz-global-payment", "biz-mor", "pf-k-payment"]
        : b.id === "research" ? ["biz-market-research"]
        : b.id === "support" ? ["biz-support-3tier", "pf-k-support"] : []),
    ])],
    summary: detail
      ? `${detail.question}目标：${detail.goal}（主归属领域${DOMAIN_CN[domain - 1]}${domain === 8 ? "商业化子层" : ""}，${b.stages} · ${b.steps} 为关联视角）`
      : `经营系统「${b.name}」按能力归入本领域。`,
    principle: detail
      ? `输入：${detail.inputs.join("、")}。产出：${detail.outputs.join("、")}。避坑：${detail.pitfalls.join("；")}。`
      : "先做最小版跑通，再按清单补齐。",
    implementation: detail
      ? `最小版：${detail.minimal} 动作：${detail.actions.map((a, i) => `${i + 1}. ${a}`).join(" ")} 模板：${detail.template}。价格/资格/法规为易变层，以官网为准。`
      : "每系统含目标/输入/产出/最小版/动作/工具/模板/避坑/验收/清单。",
    techs: detail?.tools ?? [],
    practice: detail?.checklist.map((c) => `打卡：${c}`) ?? [`完成本系统 3 项打卡（ops-sys-${b.id}-1..3 口径）`],
    acceptance: detail?.acceptance ?? ["最小版跑通", "验收清单通过"],
    deliverables: detail?.outputs,
    sceneNote: detail ? `一人公司经营场景：${detail.question}最小版先行——${detail.minimal}` : undefined,
    toolNote: detail ? `本系统工具：${detail.tools.join("、")}。工具为易变层（复核 2026-12-21），先定约束再选型，保留替代与退出路径。` : undefined,
    errorNote: detail ? `本系统常见错误：${detail.pitfalls.join("；")}。` : undefined,
    relations: b.id === "product" ? [{ type: "应用", target: "领域四 · 全栈开发（引用不复制）" }] : [],
  });
});

// 通识八主题 → 按能力归属拆入（personal-ops 为贯穿层个人维度，主归属领域八）
const SOCIAL_DOMAIN: Record<string, number> = {
  "unit-economics": 2, "consumer-psychology": 2, communication: 2,
  "law-institutions": 7, "finance-basics": 8, "org-outsourcing": 5,
  "platform-rules": 8, "personal-ops": 8,
};
const socialNodes: IntegratedNode[] = SOCIAL_TOPICS.map((t) => integrated({
  key: `soc-topic-${t.id}`, title: t.name, domain: SOCIAL_DOMAIN[t.id] ?? 8, form: "通识",
  sourceTags: [`通识·${t.name}`], ability: t.id === "personal-ops" ? "L5" : "L3",
  knowledge: t.knowledge,
  summary: t.id === "personal-ops"
    ? "贯穿层：个人经营系统，作为 L5 工程治理的个人维度；主归属领域八，关系链接全部领域。soc-* 共 32 条、打卡 24 独立口径随节点走。"
    : `通识主题按能力归入本领域（映射产品全景${t.lifecycle} 为关联视角）。soc-* 共 32 条、打卡 24 独立口径随节点走，不新建平行分母。`,
  why: "一人公司没有法务财务部门，通识就是风险防线（非专业意见）。",
  practice: ["完成本主题打卡清单"], acceptance: ["能把通识映射到当前产品决策"],
  relations: t.id === "personal-ops" ? [{ type: "应用", target: "全部领域（贯穿）" }] : [],
}));

// 模板 / 排错 / 场景 / 概念 / 自动化蓝图 → 挂到节点十字段
const attachedNodes: IntegratedNode[] = [
  integrated({ key: "tpl-1-node", title: "SPEC 模板", domain: 2, form: "模板", sourceTags: ["模板", "tpl-1"], knowledge: ["tpl-1"], ability: "L2",
    summary: "挂在规格设计任务节点的产出物模板：目标/边界/输入输出/规则/异常/验收。", deliverables: ["SPEC 文档"] }),
  integrated({ key: "tpl-6-node", title: "上线检查清单", domain: 8, form: "模板", sourceTags: ["模板", "tpl-6"], knowledge: ["tpl-6"], ability: "L2",
    summary: "挂在部署发布任务节点的产出物模板：域名/HTTPS/备份/监控/回滚逐项打勾。", deliverables: ["上线清单记录"] }),
  integrated({ key: "biz-templates", title: "经营模板（32 个）", domain: 8, form: "模板", sourceTags: ["模板", "经营模板"], ability: "L2",
    summary: "商业化子层的经营模板，变量填充能力保留在子层内；19 步步内模板随各步节点呈现。", deliverables: ["经营文档"] }),
  integrated({ key: "tr-6-node", title: "支付回调排错", domain: 8, form: "排错", sourceTags: ["排错", "tr-6"], knowledge: ["tr-6", "d6-k5"], ability: "L3",
    summary: "挂在支付节点的「错误」字段：验签、幂等、状态机与对账排查。", relations: [{ type: "风险", target: "领域四 · 后端回调处理" }] }),
  integrated({ key: "tr-10-node", title: "越权排错", domain: 7, form: "排错", sourceTags: ["排错", "tr-10"], knowledge: ["tr-10", "d6-k3"], ability: "L3",
    summary: "挂在安全节点的「错误」字段：A 不能读 B 的隔离失效排查。", relations: [{ type: "风险", target: "领域四 · 身份与权限" }] }),
  integrated({ key: "pf-tr-no-traffic-node", title: "没流量排错", domain: 8, form: "排错", sourceTags: ["排错", "pf-tr-no-traffic"], knowledge: ["pf-tr-no-traffic", "pf-k-growth"], ability: "L3",
    summary: "挂在增长节点的「错误」字段：渠道、落地页与转化排查。" }),
  integrated({ key: "pf-tr-refund-node", title: "退款纠纷排错", domain: 8, form: "排错", sourceTags: ["排错", "pf-tr-refund-dispute"], knowledge: ["pf-tr-refund-dispute", "pf-k-support"], ability: "L3",
    summary: "挂在客服节点的「错误」字段：退款时限、记录与口碑维护。" }),
  integrated({ key: "sc-paid-node", title: "场景 · 付费产品最小闭环", domain: 8, form: "场景", sourceTags: ["场景", "sc-paid"], knowledge: ["sc-paid"], ability: "L4",
    summary: "实战项目 6（完整 SaaS）的入口节点：收费闭环的场景演练。", relations: [{ type: "应用", target: "实战项目 P6" }] }),
  integrated({ key: "sc-cost-node", title: "场景 · AI 成本失控", domain: 6, form: "场景", sourceTags: ["场景", "sc-cost"], knowledge: ["sc-cost", "d9-k4", "d9-k5"], ability: "L4",
    summary: "挂在 AI 成本节点的场景：限额、降级与防刷的失控推演。" }),
  integrated({ key: "pf-c-positioning-node", title: "概念 · 定位", domain: 2, form: "概念", sourceTags: ["概念", "pf-c-positioning"], knowledge: ["pf-c-positioning"], ability: "L1",
    summary: "挂在产品思维节点的「概念」字段：为谁、解决什么、凭什么选你。" }),
  integrated({ key: "pf-c-breakeven-node", title: "概念 · 盈亏平衡", domain: 2, form: "概念", sourceTags: ["概念", "pf-c-breakeven"], knowledge: ["pf-c-breakeven"], ability: "L1",
    summary: "挂在定价节点的「概念」字段：单位经济与 LTV/CAC 的判断基础。", relations: [{ type: "应用", target: "领域八 · 经营账" }] }),
  integrated({ key: "pf-c-north-star-node", title: "概念 · 北极星指标", domain: 8, form: "概念", sourceTags: ["概念", "pf-c-north-star"], knowledge: ["pf-c-north-star"], ability: "L1",
    summary: "挂在运营节点的「概念」字段：一个指标定方向，周数据表跟进。" }),
  integrated({ key: "pf-c-retention-node", title: "概念 · 留存", domain: 8, form: "概念", sourceTags: ["概念", "pf-c-retention"], knowledge: ["pf-c-retention"], ability: "L1",
    summary: "挂在运营节点的「概念」字段：获客成本只会涨，留存决定生死。" }),
  integrated({ key: "soc-law-privacy-node", title: "隐私与数据合规", domain: 7, form: "通识", sourceTags: ["通识·法律与制度", "soc-law-privacy"], knowledge: ["soc-law-privacy"], ability: "L3",
    summary: "合规风险主归属领域七，经营执行在领域八（非专业意见）。", relations: [{ type: "应用", target: "领域八 · 财务与合规" }] }),
  integrated({ key: "soc-psych-trust-node", title: "信任心理", domain: 2, form: "通识", sourceTags: ["通识·消费心理", "soc-psych-trust"], knowledge: ["soc-psych-trust"], ability: "L3",
    summary: "挂在产品设计节点的通识：信任信号与四状态设计共同决定转化。" }),
  integrated({ key: "soc-psych-proof-node", title: "社会证明", domain: 2, form: "通识", sourceTags: ["通识·消费心理", "soc-psych-proof"], knowledge: ["soc-psych-proof"], ability: "L3",
    summary: "挂在增长与落地页节点的通识：证明材料须真实，演练数字不得冒充。" }),
  integrated({ key: "soc-fin-reserve-node", title: "财务储备金", domain: 8, form: "通识", sourceTags: ["通识·财务基础", "soc-fin-reserve"], knowledge: ["soc-fin-reserve"], ability: "L3",
    summary: "挂在财务节点的通识：储备金与止损是一人公司的生存纪律。" }),
  // 自动化工作流节点化（融合第 4 批）：6 条 auto-* 工作流转为领域节点，
  // 触发/步骤/人工关口/边界/验收完整呈现；旧 4 个蓝图节点 key 保留以承接学习标记。
  ...AUTOMATION_WORKFLOWS.map((w) => integrated({
    key: `${w.id}-node`, title: w.name, domain: w.domain, form: "方法",
    sourceTags: ["自动化工作流", w.id], knowledge: [w.id], ability: "L4",
    summary: `${w.goal}触发：${w.trigger}。输入：${w.inputs.join("、")}。`,
    principle: `自动化边界：${w.boundaries.join("；")}。平台细节易变，流程定义与人工关口长青。`,
    implementation: `步骤：${w.steps.map((st, i) => `${i + 1}. ${st}`).join(" ")} 失败处理：${w.failures.join("；")}。`,
    practice: [`最小版先行：${w.minimal}`],
    acceptance: w.acceptance,
    deliverables: w.outputs,
    relations: w.approvals.map((a) => ({ type: "人工关口", target: a })),
    meta: ["方法层 · 平台细节易变"],
  })),
];


// ---------------------------------------------------------------- 薄领域增补 + QA/运维节点（全面补齐①）
// 领域一/三/四/六此前承载节点与条目量级不匹配：按 431 索引的「主领域 × 所属模块」
// 聚合条目群为提炼节点（真实 ID、唯一主归属），节点数与条目量级匹配。
const MODULE_AGGREGATE_DOMAINS = [1, 3, 4, 6];
const moduleAggregateNodes: IntegratedNode[] = (() => {
  const groups = new Map<string, { domain: number; module: string; ids: string[]; titles: string[]; kinds: Set<string> }>();
  for (const r of ITEM_INDEX) {
    if (!MODULE_AGGREGATE_DOMAINS.includes(r[5])) continue;
    const key = `${r[5]}|${r[6]}`;
    const g = groups.get(key) ?? { domain: r[5], module: r[6], ids: [], titles: [], kinds: new Set<string>() };
    g.ids.push(r[0]); g.titles.push(r[1]); g.kinds.add(r[2]);
    groups.set(key, g);
  }
  const perDomainCount = new Map<number, number>();
  return [...groups.values()]
    .sort((a, b) => a.domain - b.domain || b.ids.length - a.ids.length)
    .map((g) => {
      const idx = perDomainCount.get(g.domain) ?? 0;
      perDomainCount.set(g.domain, idx + 1);
      const d = DOMAIN8[g.domain - 1];
      const moduleDef = d?.modules.find((m) => m.name === g.module);
      const top = g.titles.slice(0, 4).join("、");
      return integrated({
        key: `mod-d${g.domain}-${idx}`,
        title: `${g.module} · 条目群（${g.ids.length} 条）`,
        domain: g.domain, form: "知识",
        sourceTags: [`条目群聚合`, `领域${DOMAIN_CN[g.domain - 1]}模块`],
        stages: d?.stages ?? [], ability: "L3",
        knowledge: g.ids.slice(0, 24),
        summary: `领域${DOMAIN_CN[g.domain - 1]}「${g.module}」模块的 ${g.ids.length} 条原体系条目聚合提炼：${top}${g.titles.length > 4 ? " 等" : ""}。条目逐条主归属见 431 索引，正文提炼进本节点十字段。`,
        principle: moduleDef
          ? `本模块二级内容：${moduleDef.subs.join("、")}。${d?.goal ?? ""}。条目群按能力聚合，不按来源文件分堆。`
          : `${d?.goal ?? ""}。条目群按能力聚合。`,
        why: d?.outcome ?? "",
        implementation: `按条目群顺序学习：先必备后常用，每条完成其实践与验收；概念条目进「概念」字段、排错进「错误」字段、模板作产出物、场景作项目入口。${moduleDef?.gap ? `缺口诚实标注：${moduleDef.gap}。` : ""}`,
        techs: moduleDef?.subs ?? [],
        practice: [
          `完成「${g.module}」条目群中必备条目的实践（${g.ids.slice(0, 3).join("、")} 起）`,
          `用一句话复述「${g.module}」解决什么问题、边界在哪`,
        ],
        acceptance: [`能独立完成「${g.module}」的典型任务并给出验证证据`, d?.outcome ?? ""],
        deliverables: [`「${g.module}」学习笔记与实践产出`],
        sceneNote: `在团长订单助手（设计演练）与完整软件创造流程中，「${g.module}」出现在${(CREATION_BY_DOMAIN[g.domain] ?? []).join("/")} 步：${top} 是本步要真正用到的知识，不是目录装饰。`,
        toolNote: `「${g.module}」的工具实现分散挂在方法节点下（13 类工具索引可跨领域筛选）；先掌握原理与判断，再选工具，工具为易变层标注复核日期。`,
        errorNote: `「${g.module}」常见错误：只收藏条目不做实践（看过≠学会）；跳过必备直接啃进阶；把条目群当目录背诵而非在项目里用。排错类条目已挂到对应风险节点的「错误」字段。`,
        status: moduleDef?.gap ? "部分映射" : "已映射",
      });
    });
})();

// QA / 运维芯片展开为有内容节点（领域七质量 / 领域八运维，逐项定制）
const QA_DETAIL: Record<string, { desc: string; knowledge: string[]; practice: string; error: string }> = {
  "单元测试": { desc: "最小可测单元的规则验证：金额计算、状态转换、权限判断等确定性逻辑先写测试再写实现。", knowledge: ["d8-k1"], practice: "为金额计算写边界用例（0、负数、超限、重复）", error: "只测成功路径；用 AI 生成测试又用 AI 判断通过（自证循环）。" },
  "集成测试": { desc: "模块间契约验证：API 与数据库、支付回调与权益开通、文件上传与解析链的真实协作。", knowledge: ["d8-k1", "d6-k5"], practice: "沙箱支付回调全链路集成测试（含重复回调）", error: "全 Mock 掉外部依赖，集成问题上线才暴露。" },
  "E2E 测试": { desc: "用户视角核心流程：注册→导入→解析→算账→付款在真实浏览器跑通，含四状态。", knowledge: ["d8-k1", "gh-k-browser-verify"], practice: "核心流程浏览器实测并留截图/日志证据", error: "只测桌面端；手机触控与溢出没验。" },
  "API 测试": { desc: "契约、参数校验、鉴权与错误码矩阵：每个接口的未登录/越权/非法参数都有预期响应。", knowledge: ["d6-k1", "d6-k3", "tr-10"], practice: "普通账号越权实测 A 不能读 B", error: "只在前端藏入口，后端不验权。" },
  "数据库测试": { desc: "迁移可逆、约束生效、事务回滚、备份可恢复：数据层验证与功能验证同等重要。", knowledge: ["d6-k2", "d8-k6"], practice: "备份恢复演练并校验行数与金额合计", error: "只备份不演练恢复，备份等于不存在。" },
  "安全测试": { desc: "OWASP 视角：注入、越权、密钥泄露、上传滥用、AI 注入与越权调用的专项验证。", knowledge: ["d6-k7", "d7-k8", "d8-k5"], practice: "仓库密钥扫描 + 注入用例 + 越权矩阵", error: "把安全当上线前 checklist 的最后一项。" },
  "性能测试": { desc: "容量与延迟的量化验证：核心接口 P95、并发上限、AI 调用超时与降级路径。", knowledge: ["d6-k6", "d9-k5"], practice: "核心接口压测到预期峰值 2 倍并记录拐点", error: "无数据谈优化；只测空库不测真实数据量。" },
  "代码质量": { desc: "可维护性门禁：类型检查、构建、审查分层与技术债登记，红灯无法合并。", knowledge: ["d8-k2", "gh-k-review-ci"], practice: "CI 门禁跑通且故意引入类型错误验证拦截", error: "用 any/忽略注释绕过护栏。" },
  "内容质量": { desc: "知识内容本身的门禁：ID 唯一、引用可达、时效复核、精简登记——check-content 是真实先例。", knowledge: ["gh-k-review-ci"], practice: "给自己的知识/文档库加一条自动校验", error: "内容过期无人复核，旧口径误导决策。" },
  "验收测试": { desc: "对照 SPEC 验收标准逐条验证：规格是合同，验收是履约检查，不满足回实现或回规格。", knowledge: ["pf-k-test", "d4-k3"], practice: "按验收清单逐条打勾并留证据链接", error: "验收标准写成感觉词（流畅、好看），无法判定。" },
};
const OPS_DETAIL: Record<string, { desc: string; knowledge: string[]; practice: string; error: string }> = {
  "服务器管理": { desc: "选型、初始化加固与资源盘点：账号、密钥、防火墙、更新，没打勾完不放业务流量。", knowledge: ["ops-k-server-selection", "ops-tpl-server-init"], practice: "照初始化清单加固一台练习机并留证据", error: "root 直登 + 密码登录 + 全端口开放。" },
  "进程管理": { desc: "systemd/容器守护进程：自启、重启策略、日志归属与优雅停机。", knowledge: ["ops-k-systemd", "ops-k-docker-prod"], practice: "杀掉进程验证自动拉起与告警", error: "nohup 裸跑，机器重启服务消失。" },
  "日志管理": { desc: "结构化日志、轮转、脱敏与检索：故障时先看证据，日志不打秘密。", knowledge: ["ops-k-logs"], practice: "按 trace_id 串起一次请求全链路日志", error: "日志打 token/密码；无轮转撑爆磁盘。" },
  "监控与告警": { desc: "外部探活、指标与告警分级：故障先于用户被发现，告警要可行动不噪声。", knowledge: ["ops-k-monitoring", "d8-k7"], practice: "停服务验证告警在时限内到达", error: "只监控进程存活，不监控业务结果。" },
  "数据库备份": { desc: "自动备份、异地保存、失败告警与恢复演练四件套。", knowledge: ["ops-k-backup-drill", "d8-k6"], practice: "恢复到新实例并校验金额合计", error: "备份与生产同盘；从未恢复验证。" },
  "灾难恢复": { desc: "RPO/RTO 先定义再演练：整机丢失、误删、勒索场景的恢复路径与决策顺序。", knowledge: ["ops-k-incident", "d8-k6"], practice: "桌面推演整机丢失并计时恢复", error: "恢复步骤只存在脑子里，故障时现想。" },
  "安全更新": { desc: "系统与依赖补丁节奏：自动安全更新、依赖漏洞扫描与升级窗口。", knowledge: ["ops-k-patching", "gh-k-supply-chain"], practice: "依赖审计并升级高危项，跑回归", error: "怕升级出事永远不打补丁。" },
  "容量规划": { desc: "磁盘/内存/带宽/模型额度的增长预估与扩容触发线。", knowledge: ["ops-k-resource-trouble", "ops-k-cost-ledger"], practice: "算出当前资源可撑的用户量与触发线", error: "磁盘满/额度耗尽才发现，无提前告警。" },
  "性能优化": { desc: "先测量后优化：慢查询、缓存、CDN 与 AI 调用延迟的证据驱动优化。", knowledge: ["ops-k-resource-trouble"], practice: "定位最慢接口并给出优化前后数据", error: "无测量就上缓存，掩盖根因。" },
  "成本管理": { desc: "成本账：固定/变动/单用户成本与预算告警，超支先止血再复盘。", knowledge: ["ops-k-cost-ledger", "d9-k4"], practice: "做月度成本账并设 80% 预算告警", error: "订阅与调用无告警，账单来了才知道。" },
  "故障排查": { desc: "分层定位：DNS→端口→代理→应用→数据库，逐层证据不跳步乱重启。", knowledge: ["ops-k-incident", "ops-k-ports-dns"], practice: "按 Runbook 处理一次模拟 502", error: "没定位就重启，证据销毁问题重演。" },
  "版本回滚": { desc: "版本标签、灰度与一键回滚：发布可逆是敢于频繁发布的前提。", knowledge: ["d9-k6", "tpl-6"], practice: "发布后回滚演练并验证数据兼容", error: "迁移不可逆且无回滚预案就上线。" },
};
const qaOpsNodes: IntegratedNode[] = [
  ...QA_ITEMS.map((name, i) => {
    const d = QA_DETAIL[name];
    return integrated({
      key: `qa-${i}`, title: `质量保证 · ${name}`, domain: 7, form: "方法",
      sourceTags: ["开发交付", "质量保证"], stages: [7], creation: ["07"], ability: "L4",
      knowledge: d?.knowledge ?? [], summary: d?.desc ?? name,
      principle: "独立于代码生成的验证体系：AI 生成能力不等于交付能力，验证者与生成者分离。",
      implementation: d ? `实践：${d.practice}。过质量门（创造流程 07）才进入构建发布。` : "",
      practice: d ? [d.practice] : [], acceptance: [`「${name}」有可复现的验证证据（报告/日志/截图）`],
      sceneNote: `团长订单助手（设计演练）的${name}场景：解析金额零容忍、越权实测、golden 样本回归都在此验证。`,
      toolNote: `「${name}」工具随方法选型（测试框架/CI/浏览器验证），工具为易变层，验证标准长青。`,
      errorNote: d?.error,
    });
  }),
  ...OPS_ITEMS.map((name, i) => {
    const d = OPS_DETAIL[name];
    return integrated({
      key: `ops-node-${i}`, title: `运维体系 · ${name}`, domain: 8, form: "方法",
      sourceTags: ["开发交付", "运维体系"], stages: [6, 9], creation: ["08", "09"], ability: "L4",
      knowledge: d?.knowledge ?? [], summary: d?.desc ?? name,
      principle: "长期运行的工程系统：能打开页面不等于上线，监控/备份/回滚齐全才算交付。",
      implementation: d ? `实践：${d.practice}。纪律：应用只绑 127.0.0.1 由反向代理对外，数据库/面板不开公网。` : "",
      practice: d ? [d.practice] : [], acceptance: [`「${name}」演练有记录，故障时照 Runbook 可执行`],
      sceneNote: `团长订单助手（设计演练）上线后的${name}：收费产品对可用性与数据安全的承诺在此兑现。`,
      toolNote: `「${name}」工具为易变层（复核 2026-12-21），先定纪律与验收，再选托管或自建实现。`,
      errorNote: d?.error,
    });
  }),
];

// ---------------------------------------------------------------- P0/P1 缺口补写节点（工程实践层）
// 来源纪律：以下为新增提炼内容——体系内已有知识（锚点 ID）+ 通用工程实践，
// 与原 431 条目明确区分（来源标签标注），不冒充原条目、不新增伪 ID。
const GAP_SOURCE = "新增提炼 · 体系内知识+通用工程实践（非原条目）";
const gapNodes: IntegratedNode[] = [
  integrated({
    key: "gap-goods-customer", title: "商品与客户管理（案例蓝图补写）", domain: 4, form: "知识",
    sourceTags: [GAP_SOURCE, "案例蓝图扩展"], stages: [3, 4], ability: "L3", status: "部分映射",
    knowledge: ["d6-k2", "pf-k-data-api", "d5-k3"],
    summary: "团长订单助手的商品/客户两项蓝图功能补写为可执行设计：商品（名称/规格/单价/上下架）与客户（昵称/联系方式/累计订单）的数据模型、归属隔离与订单快照原则。",
    principle: "订单行必须保存商品名与单价快照：商品改价或下架不能改写历史订单金额；客户以团长工作区为归属边界，跨团长不可见（多租户隔离同 d6-k2 建模纪律）。",
    why: "接龙文本里的商品名千变万化，没有商品主数据就无法做金额校验与复购统计；客户主数据是未付款识别与催付的前提。",
    implementation: "表设计（演练）：products(id, workspace_id, name, spec, price_cents, status, created_at)；customers(id, workspace_id, nickname, phone_masked, note)；order_items 保存 product_name_snapshot 与 price_cents_snapshot。解析导入时按名称模糊匹配商品，匹配不上进待确认队列由团长一键建档，不自动猜价。客户合并：同昵称+同手机号尾号提示合并，合并保留订单归属不变。",
    techs: ["关系建模", "快照字段", "模糊匹配+人工确认", "软删除/上下架状态"],
    practice: ["画出 products/customers/order_items 三表关系并标出快照字段", "设计商品改价后历史订单金额不变的验证用例"],
    acceptance: ["商品改价/下架后历史订单金额与报表不变（快照验证）", "A 团长查不到 B 团长的商品与客户（越权实测）"],
    deliverables: ["商品/客户数据模型图", "导入匹配与待确认队列规格"],
    sceneNote: "团长订单助手（设计演练）：接龙里「土鸡蛋30枚」匹配到商品库「土鸡蛋/30枚装」，单价取商品库而非文本猜测；新客户自动建档但标记待确认。",
    toolNote: "实现载体与订单管理同栈（表单+表格+搜索），不引入独立 PIM/CRM 系统；客户经营动作走商业运营的 CRM 工作台，产品内客户主数据与经营 CRM 分开。",
    errorNote: "常见错误：订单行只存 product_id 不存快照，改价后历史金额漂移；客户按昵称全局唯一，不同团长的同名客户串数据；删除商品级联删订单。",
    relations: [
      { type: "应用", target: "订单管理与业务自动化系统（实战项目 3）" },
      { type: "风险", target: "越权排错" },
    ],
  }),
  integrated({
    key: "gap-oauth-sms-cdn", title: "OAuth / 短信验证码 / CDN 接入", domain: 4, form: "知识",
    sourceTags: [GAP_SOURCE, "第三方集成"], stages: [3, 6], ability: "L3", status: "部分映射",
    knowledge: ["d6-k3", "q-k-notifications", "concept-36", "tool-43"],
    summary: "第三方身份与触达的接入判断：OAuth 授权码流程、短信验证码的防刷与成本、CDN 缓存策略与回源；平台规则与价格为易变层，只留判断框架。",
    principle: "OAuth 是授权委托不是登录本身：授权码+PKCE、state 防 CSRF、回调地址白名单、token 只存服务端；短信是付费且可被刷的资源，先限流后发送；CDN 只缓存可公开的静态资源，带身份的响应禁止共享缓存。",
    why: "登录摩擦、通知触达与访问速度是产品可用性的三道门；接错任何一个都会变成安全或成本事故（短信轰炸、token 泄露、缓存串号）。",
    implementation: "OAuth：授权码流程、最小 scope、refresh token 轮换与撤销、账号合并策略（同邮箱多渠道）。短信：图形/行为验证前置、同号频控（分钟/日上限）、验证码有效期与尝试次数、模板报备与签名、发送失败降级邮件。CDN：静态资源长缓存+文件名哈希、HTML 短缓存、API 不缓存或私有缓存、回源鉴权与防盗链、缓存失效（purge）路径演练。邮件送达：SPF/DKIM/DMARC 配置与退信处理（q-k-notifications）。",
    techs: ["OAuth 2.0 授权码+PKCE", "短信频控", "CDN 缓存策略", "SPF/DKIM/DMARC"],
    practice: ["画 OAuth 授权码时序并标出 state/PKCE 校验点", "给短信接口写频控矩阵（同号/同 IP/全局）并压测触发"],
    acceptance: ["伪造 state 的回调被拒绝（CSRF 实测）", "同号 1 分钟内第 2 条短信被频控拦截且有日志", "CDN 上带 Cookie 的响应不进共享缓存（响应头验证）"],
    deliverables: ["第三方接入决策表（渠道/成本/防刷/降级）"],
    sceneNote: "团长订单助手（设计演练）：微信内打开优先 OAuth 静默授权，短信只作找回与重要通知；订单导入页静态资源走 CDN，订单数据接口永不缓存。",
    toolNote: "渠道与价格为易变层（复核 2026-12-21，以官网为准）：短信与 CDN 按量计费，先算单用户成本再选型，保留可替换的适配层。",
    errorNote: "常见错误：把 access token 放前端 localStorage；短信接口无频控被刷爆账单；CDN 缓存了带登录态的页面导致串号；回调地址通配符放行。",
    relations: [
      { type: "对比", target: "登录会话与权限" },
      { type: "风险", target: "越权排错" },
    ],
  }),
  integrated({
    key: "gap-table-chart-ui", title: "数据表格 / 筛选 / 批量操作 / 图表报表 UI", domain: 4, form: "方法",
    sourceTags: [GAP_SOURCE, "前端工程"], stages: [2], ability: "L3", status: "部分映射",
    knowledge: ["d5-k3", "d5-k4", "pf-k-analytics"],
    summary: "运营型产品的核心界面模式：服务端分页/排序/筛选、批量操作的安全边界、图表口径标注与空/加载/错误四状态。",
    principle: "表格状态（筛选/排序/页码）进 URL 可分享可回退；批量操作必须二次确认+影响行数预览+可撤销或留痕；图表必须标口径（时间范围/统计定义/数据更新时间），没有口径的图表是装饰。",
    why: "订单、客户、报表类页面占运营产品大半界面；前端全量拉数据再分页、批量删除无确认，是最常见的性能与事故来源。",
    implementation: "服务端分页契约（page/pageSize/total/sort/filter 白名单字段）；列配置与密度切换；行选择跨页语义明确（仅本页/全部筛选结果二选一并明示）；批量导出走后台任务生成文件而非浏览器拼装；图表选型：趋势折线、构成堆叠、排行条形，金额轴从 0 起，悬停显示口径与原始值；移动端表格转卡片列表，不横滚挤压。",
    techs: ["服务端分页契约", "URL 状态同步", "批量操作确认", "图表口径标注"],
    practice: ["为订单列表写分页/筛选 API 契约并实现四状态", "批量标记已付款：影响预览+确认+操作日志全链路"],
    acceptance: ["筛选条件刷新页面不丢失（URL 状态）", "批量操作前能看到影响行数，操作后有日志可查", "图表标注时间范围与统计口径，空数据有明确空状态"],
    deliverables: ["列表页模式规格（契约/状态/批量/图表口径）"],
    sceneNote: "团长订单助手（设计演练）：未付款名单批量催付、按团筛选订单、经营报表按日趋势——三处都用本模式，金额合计与数据库对账一致。",
    toolNote: "组件库/图表库为易变层：先定契约与口径再选库，表格虚拟滚动只在行数确需时引入，不为炫技加复杂度。",
    errorNote: "常见错误：前端拉全量数据分页（数据量一涨就崩）；批量删除无确认无日志；图表截断纵轴夸大差异；筛选状态只存内存刷新即丢。",
    relations: [{ type: "应用", target: "经营数据统计与报表" }],
  }),
  integrated({
    key: "gap-parse-eval-set", title: "解析评测集设计（golden 样本）", domain: 6, form: "方法",
    sourceTags: [GAP_SOURCE, "AI 评测"], stages: [5, 8], ability: "L4", status: "部分映射",
    knowledge: ["gh-k-golden-tasks", "d7-k7", "d7-k3"],
    summary: "为 AI 订单解析建 golden 评测集：样本采集与脱敏、标注规范、字段级指标（商品/数量/金额/客户）、回归门禁与失败样本回流。",
    principle: "没有评测集就没有解析质量：每次改 prompt/模型/规则先跑评测集，字段级准确率不达标不发布；金额字段零容忍——解析金额必须与确定性计算复核，不一致进人工确认。",
    why: "接龙文本格式千变万化，靠感觉调 prompt 必然越调越偏；评测集把「好像更准了」变成可比较的数字。",
    implementation: "样本分层：标准格式/口语缩写/多商品一行/改单取消/金额歧义/恶意注入各占配额；脱敏：昵称与手机号替换为占位符保留格式特征；标注：期望结构化 JSON 双人复核；指标：字段级 precision/recall、整单完全正确率、金额错误率（单独红线）；门禁：CI 跑评测，整单正确率或金额红线退化即拦截；回流：线上人工修正的订单脱敏后进样本池，定期扩充。",
    techs: ["golden 样本", "字段级指标", "脱敏规范", "CI 回归门禁"],
    practice: ["采集 30 条脱敏接龙样本并标注期望 JSON", "跑一次评测并写出字段级指标报告"],
    acceptance: ["评测集覆盖六类格式分层且样本全部脱敏", "改 prompt 前后有可比较的指标报告，金额错误率单独成行"],
    deliverables: ["golden 样本集（脱敏）", "评测报告模板"],
    sceneNote: "团长订单助手（设计演练）：解析评测是 AI 功能上线的质量门（创造流程 07），样本来自演练构造与脱敏格式，不含真实用户数据。",
    toolNote: "评测脚本与模型为易变层；样本与指标定义是长期资产，随产品一起版本化管理。",
    errorNote: "常见错误：只用自己写的标准格式样本自测；用整单正确率掩盖金额字段错误；样本含真实手机号未脱敏就进仓库。",
    relations: [
      { type: "风险", target: "AI 成本失控（场景）" },
      { type: "应用", target: "AI 知识库与 RAG 应用（实战项目 4）" },
    ],
  }),
  integrated({
    key: "gap-auth-teaching", title: "认证与授权教学包（Session / Token 选型）", domain: 7, form: "知识",
    sourceTags: [GAP_SOURCE, "安全工程"], stages: [3], ability: "L3", status: "部分映射",
    knowledge: ["d6-k3", "d6-k7", "tr-10"],
    summary: "认证（你是谁）与授权（你能做什么）成套讲解：Session 与 Token 的取舍、RBAC 权限矩阵、越权防护与审计日志。",
    principle: "认证只解决身份，授权必须在服务端每个接口逐个校验资源归属；前端藏按钮不是权限。Session 可撤销、Token 易扩展但撤销难——选型看撤销需求与多端形态，不看流行。",
    why: "越权是单人产品最常见的高危漏洞（tr-10）：登录做对了、授权漏了，A 用户改个 ID 就能读 B 的订单。",
    implementation: "选型表：同域 Web 优先服务端 Session+HttpOnly Cookie；多端/API 优先短期 access token+refresh 轮换；权限模型：角色（团长/成员/管理员）× 资源归属（workspace_id）双重校验；密码：强哈希+限速+找回流程防枚举；审计：登录、权限变更、批量操作留痕。教学顺序：先做越权实测再写修复，让学习者亲手复现 A 读 B。",
    techs: ["Session / JWT", "RBAC 权限矩阵", "资源归属校验", "审计日志"],
    practice: ["用普通账号越权实测并记录修复前后响应", "画角色×资源权限矩阵并逐格写测试"],
    acceptance: ["未登录/越权/跨工作区三类请求全部被服务端拒绝", "权限矩阵每格有对应自动化测试"],
    deliverables: ["权限矩阵表", "越权实测报告"],
    sceneNote: "团长订单助手（设计演练）：团长只能看自己工作区的订单与客户，成员只读，管理员操作全留痕。",
    toolNote: "BaaS 自带 Auth 降低实现成本但权限规则仍要自己设计与实测；自建则 Session 存储与撤销路径先设计再编码。",
    errorNote: "常见错误：只验登录不验归属；token 永不过期；密码找回可枚举账号；把权限判断写在前端路由守卫里。",
    relations: [
      { type: "对比", target: "OAuth / 短信验证码 / CDN 接入" },
      { type: "风险", target: "越权排错" },
    ],
  }),
  integrated({
    key: "gap-report-metrics", title: "经营报表口径与通知触达规则", domain: 8, form: "经营",
    sourceTags: [GAP_SOURCE, "商业运营"], stages: [9], ability: "L3", status: "部分映射",
    knowledge: ["pf-k-analytics", "pf-k-support", "q-k-notifications"],
    summary: "报表先定口径再做图表：营收/退款/未付款的统计定义、时间归属与对账；通知分级、频控与退订规则。",
    principle: "同一指标全产品一个定义：营收按支付成功时间还是下单时间、退款冲减哪一期，写进口径表并在图表标注；通知是打扰预算：重要（支付/安全）必达，运营类限频可退订。",
    why: "口径不一致时报表数字互相打架，用户不再信任产品；通知无节制则被拉黑，重要通知也送不到。",
    implementation: "口径表字段：指标名/定义/时间归属/排除项/对账方式（与支付流水、订单表三方核对）；日报/周报自动生成走后台任务，生成失败告警而非静默缺失；通知分级：交易必达、状态提醒限频合并、运营推广需订阅且可一键退订；触达失败（退信/拒收）记录并降级渠道。",
    techs: ["指标口径表", "三方对账", "通知分级与频控"],
    practice: ["为营收/退款/未付款三指标写口径表并与订单数据对账", "设计通知分级表并实现运营类退订"],
    acceptance: ["报表营收与支付流水对账差异为 0（或差异有解释行）", "退订后运营通知不再发送，交易通知不受影响"],
    deliverables: ["指标口径表", "通知分级与频控表"],
    sceneNote: "团长订单助手（设计演练）：团长日报含接单额/已收款/未付款三数，口径与未付款名单同源；催付通知限频合并，避免骚扰客户。",
    toolNote: "报表与通知工具为易变层；口径表与分级规则是长期资产，先于工具选型确定。",
    errorNote: "常见错误：营收含未付款订单虚增；退款不冲减；通知全量推送被拉黑；报表生成失败无人知晓。",
    relations: [{ type: "应用", target: "数据表格 / 筛选 / 批量操作 / 图表报表 UI" }],
  }),
  integrated({
    key: "gap-async-queue-boundary", title: "异步队列选型与 AI 适用边界（案例）", domain: 6, form: "方法",
    sourceTags: [GAP_SOURCE, "可选扩展"], stages: [5, 8], ability: "L4", status: "可选扩展",
    knowledge: ["d6-k6", "d7-k3", "sc-cost"],
    summary: "何时需要队列、队列选型的判断顺序，以及向量/RAG 在订单案例中的适用边界：确定性业务不用 AI，语义检索才用向量。",
    principle: "先问任务是否可重试、是否需削峰、是否长耗时——三者皆否就同步做；AI 边界：金额计算/状态判定用确定性代码，文本理解/语义匹配才用模型，模型输出必须经结构校验与规则复核。",
    why: "过早引入队列与向量库是单人产品最常见的过度设计；把确定性逻辑交给模型则直接产生金额与状态错误。",
    implementation: "队列阶梯：进程内异步→数据库任务表轮询→专用队列（按量级与运维能力升级，每级写退出条件）；任务设计：幂等键、重试退避、死信与人工处理入口、进度可查。RAG 边界：订单查询是结构化条件检索不用向量；商品名模糊匹配先规则后向量；知识库问答才需要完整 RAG 管线（实战项目 4）。",
    techs: ["任务幂等与重试", "死信处理", "确定性/AI 边界"],
    practice: ["为导入解析任务写幂等与重试规格并模拟重复投递", "列出案例中三处不用 AI 的确定性逻辑并说明理由"],
    acceptance: ["同一任务重复投递不产生重复订单", "金额与状态判定代码中无模型调用（边界可审计）"],
    deliverables: ["队列选型阶梯表", "AI 适用边界清单"],
    sceneNote: "团长订单助手（设计演练）：导入解析走后台任务（可重试），算账与未付款判定纯确定性代码，AI 只做文本结构化抽取。",
    toolNote: "队列与向量产品为易变层；阶梯判断与边界原则长青，先证明需要再引入。",
    errorNote: "常见错误：第一天就上消息队列+向量库；任务无幂等重试产生重复数据；让模型算金额定状态。",
    relations: [{ type: "对比", target: "解析评测集设计（golden 样本）" }],
  }),
];

export const INTEGRATED_NODES: IntegratedNode[] = [
  ...stageSplitNodes, ...methodNodes, ...toolNodes, ...stepNodes,
  ...bizNodes, ...socialNodes, ...attachedNodes,
  ...moduleAggregateNodes, ...qaOpsNodes, ...gapNodes,
];
export const integratedByDomain = (no: number) => INTEGRATED_NODES.filter((n) => n.domain === no);

// 注册进全局节点表（搜索 / 学习清单 / 进度共用同一批节点，不重复计数）
for (const n of INTEGRATED_NODES) {
  ALL_NODES.push(n.node);
  NODE_BY_ID.set(n.node.id, n.node);
}
TOTAL_PRACTICE = ALL_NODES.reduce((sum, n) => sum + n.practice.length, 0);


// 十字段 bespoke 生成：场景/工具/错误逐节点定制（节点自带字段优先），
// 其余按节点标题、形态、主领域、知识条目与验收标准拼装，禁止全节点同一文案。
const DOMAIN_SCENE: Record<number, string> = {
  1: "本地开发环境与运行原理", 2: "产品定义与规格", 3: "系统设计与架构判断",
  4: "端到端功能实现", 5: "指挥 AI 完成开发", 6: "把模型做成产品功能",
  7: "独立验证与风险控制", 8: "交付上线与持续运营",
};
const KEYWORD_ERROR: [RegExp, string][] = [
  [/支付|收款|订阅|退款/, "以支付成功页开通权益、回调不验签不幂等、退款不回收权益——钱与权益必须以服务端通知为准。"],
  [/权限|登录|认证|越权|租户/, "只在前端藏入口、后端不验权；查询不带归属过滤，A 能读 B。"],
  [/数据库|数据模型|迁移|备份/, "金额用浮点、删除不留痕、迁移不可逆、只备份不演练恢复。"],
  [/RAG|检索|知识库|Embedding|向量/, "先全库检索再靠模型自觉不泄露；无引用无评测就上线。"],
  [/Agent|智能体|多智能体/, "无刹车无授权就让 Agent 自主执行删除/外发/付款类动作。"],
  [/部署|上线|发布|Docker|服务器/, "能打开页面就宣布上线，缺监控、备份与回滚；数据库开公网。"],
  [/测试|质量|门禁|审查/, "AI 自生成、自测试、自判断即视为合格；只测成功路径。"],
  [/增长|获客|流量|SEO/, "五渠道同时开每个半途而废；只看访问不看注册与付费。"],
  [/定价|价格|成本|财务/, "把假设数字当真实营收；不算单用户成本就定价。"],
  [/规格|需求|PRD|访谈/, "需求不明确就让 AI 高速生产；规格只有功能清单没有异常与验收。"],
  [/上下文|Prompt|提示词/, "把写好一个 Prompt 当 AI 编程能力；上下文不给规则与验收。"],
  [/工具/, "把工具知识当长期知识绑定单一工具；固化价格不复核官网。"],
];
export function bespokeFields(node: MapNode): { scene: string; tool: string; error: string } {
  const domain = node.primaryDomain;
  const firstKnowledge = node.knowledge[0] ? knowledgeLabel(node.knowledge[0]) : "";
  const scene = node.sceneNote
    ?? (node.caseNote
      ? `团长订单助手（设计演练 · 虚构）：${node.caseNote}`
      : `「${node.title}」用在${domain ? DOMAIN_SCENE[domain] : node.stageLabel}环节：${node.positioning}`);
  const toolIds = node.knowledge.filter((id) => id.startsWith("tool-"));
  const tool = node.toolNote
    ?? (toolIds.length > 0
      ? `「${node.title}」关联工具条目：${toolIds.map(knowledgeLabel).join("、")}（易变层，复核 2026-12-21，以官网为准，保留替代与退出路径）。`
      : node.techs.length > 0
        ? `「${node.title}」的实现载体：${node.techs.slice(0, 5).join("、")}。先定约束与验收再选型，工具可换、判断长青。`
        : `「${node.title}」不绑定单一工具：13 类工具已分散挂到方法节点，可在知识体系按形态=工具跨领域筛选（易变层标注复核日期）。`);
  const kw = KEYWORD_ERROR.find(([re]) => re.test(`${node.title} ${node.positioning}`))?.[1];
  const error = node.errorNote
    ?? `「${node.title}」常见错误：${kw ?? "把看过当学会、跳过验收直接进入下一步；把相关性推荐冒充前置依赖。"}${firstKnowledge ? `对照条目 ${firstKnowledge} 的常见错误与排错字段复核。` : ""}${node.acceptance[0] ? `验收红线：${node.acceptance[0]}` : ""}`;
  return { scene, tool, error };
}

// 确实不能融入、单独放置的五项（判据：学习者状态 / 用户数据 / 历史文献 / 检索工具）；
// 职业矩阵经融合决策判定舍弃，只保留在下方决策台账的舍弃记录中，不再有入口。
export const SEPARATE_PLACEMENTS: { title: string; reason: string; placement: string; action: string }[] = [
  { title: "经营工作台", reason: "竞品/CRM/周报/月报是用户自己的经营数据工具，不是知识；混入领域会污染知识与数据边界。", placement: "商业运营视图内的工具区，空状态不造数", action: "打开商业运营" },
  { title: "我的进度 / 入学诊断 / 能力画像", reason: "学习者状态，不是知识内容；测验 72 题与打卡口径（162/76/60/24）作为能力证据挂在节点与 L1–L5 上。", placement: "个人层：进度、错题、复习、诊断推荐", action: "查看我的进度" },
  { title: "原文与纵深阅读", reason: "历史文献与纵深阅读，口径与现行体系不同，强行拆入会造成双口径。", placement: "独立入口，节点可链接到对应小节", action: "了解放置理由" },
  { title: "百科速查索引", reason: "检索工具而非知识组织方式；内容已融入节点，索引只提供另一种找法。", placement: "全局搜索 + 速查索引入口，不与领域并列", action: "打开全局搜索" },
  { title: "工具库索引", reason: "检索视角而非知识领域；13 类工具已分散挂到方法节点。", placement: "跨领域筛选器（按内容形态=工具）", action: "按工具筛选节点" },
];

// ---------------------------------------------------------------- 融合决策台账
// 依据 INTEGRATION-DECISIONS.md：有用有价值的有机融入，确实不合适的明确舍弃并记录理由。
export type Disposition = "融入" | "转化" | "单独放置" | "舍弃";
export const DISPOSITION_COLOR: Record<Disposition, string> = {
  "融入": "#16a34a", "转化": "#1677ff", "单独放置": "#d97706", "舍弃": "#dc2626",
};
export const DECISION_QUESTIONS: { name: string; ask: string }[] = [
  { name: "能力归属", ask: "它回答「哪种工程能力」吗？能 → 融入领域；不能（状态/数据/文献/工具）→ 单独放置或舍弃。" },
  { name: "不可替代性", ask: "包含别处没有的判断、数据、案例、SOP 吗？有 → 保留；只是通用常识复述 → 提炼为要点，不搬原文。" },
  { name: "时效半衰期", ask: "原理层（年）全保留；方法层（季）保留并标复核；工具/价格层（月）只保留选型判断与替代关系，不固化价格。" },
  { name: "形态适配", ask: "正文适合阅读 → 节点十字段；清单/模板/题目 → 挂节点作产出物/证据；用户数据功能 → 工具区。" },
  { name: "维护成本", ask: "融入后谁更新、多久复核？无维护路径的易变内容宁可舍弃，不留过期误导。" },
];
export interface LedgerEntry { content: string; disposition: Disposition; destination: string; reason: string }
export const INTEGRATION_LEDGER: LedgerEntry[] = [
  // 融入：原样进领域，唯一主归属
  { content: "Stage 0–9 的 goal/output/checklist/selfTest/aiHow", disposition: "融入", destination: "拆入八领域节点", reason: "学习路径的骨架，产出即能力证据" },
  { content: "19 步 SOP 全字段", disposition: "融入", destination: "10 步全景下钻", reason: "实战顺序与关口不可替代" },
  { content: "十系统 stageNos/productSteps 互链", disposition: "融入", destination: "领域二/八，字段转关系", reason: "现成的三方映射，价值高" },
  { content: "gh-* Harness 35 条", disposition: "融入", destination: "领域五", reason: "体系最前沿、最不可替代的部分" },
  { content: "ops-* 运维条目与 Runbook 模板", disposition: "融入", destination: "领域八", reason: "真实运维判断，半衰期长" },
  { content: "团长订单助手演练案例", disposition: "融入", destination: "实战项目贯穿案例", reason: "唯一完整演练，标注虚构" },
  { content: "治理六环节/三门禁/内容门禁先例", disposition: "融入", destination: "流程纪律 + 领域七教学", reason: "自身实践即教材" },
  { content: "时效四层/canonical/复核日期", disposition: "融入", destination: "节点元数据徽标", reason: "防过期误导的机制本身有价值" },
  // 转化：换形态，不搬原文
  { content: "431 条条目正文", disposition: "转化", destination: "节点下挂条目索引（ID/标题/等级/主领域），正文提炼进十字段；不整库复制", reason: "复制即双份维护、双口径；索引保证可追溯，提炼保证可学习" },
  { content: "概念条目 29", disposition: "转化", destination: "节点「概念」字段", reason: "概念脱离节点无意义" },
  { content: "排错 37", disposition: "转化", destination: "节点「错误」字段 + 领域七风险关系", reason: "排错的价值在触发场景里" },
  { content: "模板 23 + 经营模板 32", disposition: "转化", destination: "节点产出物模板，保留变量填充", reason: "模板服务于任务，不独立成库" },
  { content: "场景 13", disposition: "转化", destination: "实战项目入口节点", reason: "场景是项目的种子" },
  { content: "工具 52", disposition: "转化", destination: "方法节点的实现载体 + 选型判断，价格只留复核日期与官网口径", reason: "工具易变，判断长青" },
  { content: "通识八主题 32 条", disposition: "转化", destination: "按能力拆入领域二/五/七/八", reason: "通识的价值在应用处" },
  { content: "72 道测验", disposition: "转化", destination: "能力证据层结构，题目服务端保存、挂节点与 L 级", reason: "证据不是目录；答案不能进客户端" },
  { content: "入学诊断", disposition: "转化", destination: "L1–L5 自评 + 起始领域推荐", reason: "与新能力模型对齐，旧诊断维度已过时" },
  { content: "搜索同义词表", disposition: "转化", destination: "全局搜索的别名索引", reason: "检索工具，不是知识" },
  { content: "自动化工作流 auto-*", disposition: "转化", destination: "领域五/八的工作流节点（触发/步骤/人工关口）", reason: "流程定义有价值，平台细节易变" },
  { content: "代码实验室/示例", disposition: "转化", destination: "节点「实践」字段的最小可运行示例", reason: "示例服务于验证" },
  // 单独放置：有价值，但不属知识领域
  { content: "经营工作台（竞品/CRM/周报月报）", disposition: "单独放置", destination: "商业运营工具区", reason: "用户数据工具，混入知识污染边界；功能本身保留" },
  { content: "我的进度/标记/错题", disposition: "单独放置", destination: "个人层", reason: "学习者状态" },
  { content: "原文三包 original/deep/p1", disposition: "单独放置", destination: "「原文与纵深阅读」入口，节点链接小节", reason: "历史文献与纵深阅读，强拆造成双口径；不进主线" },
  { content: "百科速查/工具库索引", disposition: "单独放置", destination: "全局搜索与筛选视角", reason: "检索方式，不是组织方式" },
  // 舍弃：明确不要，记录理由，不留僵尸入口
  { content: "职业矩阵", disposition: "舍弃", destination: "已舍弃（原单独放置入口已移除）", reason: "与一人公司主线弱相关，原体系已排除出搜索；保留只会稀释定位" },
  { content: "生命周期八步/十二知识领域/六能力域等旧结构", disposition: "舍弃", destination: "已舍弃，仅吸收其映射关系", reason: "已被 Stage + 八领域取代，留作入口即双口径" },
  { content: "PRUNED 精简登记的 197 条", disposition: "舍弃", destination: "已舍弃，只保留 successor 跳转防死链", reason: "原体系已判定重复/过时，复活违背精简决策" },
  { content: "条目 related 无向相关网原样呈现", disposition: "舍弃", destination: "已舍弃，转化为七类有向关系", reason: "无类型关系误导学习路径；无价值的弱相关直接丢弃" },
  { content: "工具价格/平台规则的具体数字固化", disposition: "舍弃", destination: "已舍弃，只留选型判断 + 复核日期", reason: "半衰期以周计，固化即过期误导" },
  { content: "DATA-PLAN/README 中的过期部署记录与旧口径", disposition: "舍弃", destination: "已舍弃", reason: "与现行版本不符，保留造成事实冲突" },
  { content: "重复 ID/自引用/死引用等数据瑕疵", disposition: "舍弃", destination: "融合时清洗，不继承", reason: "数据瑕疵不是内容" },
  { content: "旧诊断的维度与推荐规则", disposition: "舍弃", destination: "已舍弃，由 L1–L5 自评转化替代", reason: "与 L1–L5 模型冲突" },
  { content: "为凑数保留的选修条目呈现权重", disposition: "舍弃", destination: "选修 3 条降为节点附注，不占目录权重", reason: "目录权重应给主线内容" },
];
export const FUSION_COMPLETION: { layer: string; status: string; detail: string }[] = [
  { layer: "结构层", status: "已完成", detail: "子系统级 100% 有去向：融入 / 转化 / 单独放置 / 舍弃均有决策记录（见上方台账）。" },
  { layer: "节点层", status: "已完成", detail: "融入节点含薄领域条目群聚合与 QA/运维展开节点（总数见知识地图映射表行数），每节点唯一主归属、多条关联；十字段逐节点定制。" },
  { layer: "条目层", status: "已完成", detail: "431 条已逐条指定唯一主领域并建成可审计索引（原始 628 − PRUNED 197 = 431，未确证 0 条）；正文不整库复制是主动决策（避免双份维护与双口径），不是遗漏。" },
  { layer: "功能层", status: "已完成", detail: "模板全文与变量填充（32+23）、72 题题库服务端判分与错题回流、经营工作台四模块、原文三包小节索引、L1–L5 自评独立存储与诊断推荐均已落地。" },
];
export const FUSION_BATCHES: { no: number; title: string; status: "未开始" | "进行中" | "部分完成" | "已完成" }[] = [
  { no: 1, title: "431 条逐条主领域索引（可审计清单）——条目层完成的标志", status: "已完成" },
  { no: 2, title: "模板挂节点 + 全文与变量填充（经营模板 32/32 全文、模板条目 23/23 正文，草稿服务端保存）", status: "已完成" },
  { no: 3, title: "测验题库服务端接入（72 题判分、错题回流节点、诊断推荐）+ L1–L5 自评独立存储", status: "已完成" },
  { no: 4, title: "自动化工作流节点化（6 条 auto-* 转领域节点：触发/步骤/人工关口）", status: "已完成" },
  { no: 5, title: "经营工作台功能实现（竞品/CRM/周报/月报，空状态真实录入、服务端持久化）", status: "已完成" },
  { no: 6, title: "原文三包小节级索引（original 56 / deep 28 / p1 23 小节标题与摘要，节点与测验可链接）", status: "已完成" },
];
