// 工程实践层：实战项目工作台 / AI 协作包 / 领域结业测评 / 内容时效复核 /
// 学习数据备份 / 首次使用引导。全部状态服务端持久化，初始为空；
// 项目未做部分标演练，AI 协作包是提示材料生成、非真实 AI 调用。
import { useMemo, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api, type ApiResponse } from "./api";
import {
  DOMAIN8, DOMAIN_CN, INTEGRATED_NODES, LIFECYCLE, NODE_BY_ID, PROJECT_LADDER,
  bespokeFields, knowledgeLabel, type MapNode,
} from "./data";
import { ITEM_INDEX } from "./item-index";
import {
  ArrowRight, Bot, Check, ClipboardList, Copy, Download, GraduationCap,
  Rocket, ShieldCheck, Sparkles, TriangleAlert, Upload, X,
} from "./icons";
import { SectionHead, cardCls } from "./features";
import { deriveToday, type LearningState, type NavView, type PersonalState } from "./os";

export type PracticeState = ApiResponse<typeof api, "getPracticeState">;
const EMPTY_PRACTICE: PracticeState = {
  projectChecks: [], projectNotes: [], exams: [], freshness: [], prefs: {},
};

export function usePractice() {
  const queryClient = useQueryClient();
  const query = useQuery({ queryKey: ["practice"], queryFn: () => api.getPracticeState({}) });
  const apply = (data: PracticeState) => queryClient.setQueryData(["practice"], data);
  const toggleCheck = useMutation({
    mutationFn: (args: { projectNo: number; kind: "task" | "evidence" | "decision"; idx: number }) =>
      api.toggleProjectCheck(args),
    onSuccess: apply,
  });
  const saveNote = useMutation({
    mutationFn: (args: { projectNo: number; spec: string; retro: string }) =>
      api.saveProjectNote(args),
    onSuccess: apply,
  });
  const markFresh = useMutation({
    mutationFn: (itemId: string) => api.markFreshnessReviewed({ itemId }),
    onSuccess: apply,
  });
  const setPref = useMutation({
    mutationFn: (args: { key: string; value: string }) => api.setPref(args),
    onSuccess: apply,
  });
  return {
    state: query.data ?? EMPTY_PRACTICE, loading: query.isPending,
    toggleCheck, saveNote, markFresh, setPref,
  };
}
export type PracticeApi = ReturnType<typeof usePractice>;

const btnCls = "inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-bold text-white disabled:opacity-50";
const ghostBtn = "inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--text)] disabled:opacity-50";
const chipCls = "inline-flex items-center gap-1 rounded-full border border-[var(--border)] px-2.5 py-1 text-xs font-semibold text-[var(--text)]";
const inputCls = "min-h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm leading-6 text-[var(--text)] outline-none";

function downloadText(filename: string, text: string, type = "text/markdown;charset=utf-8") {
  const blob = new Blob([text], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// ---------------------------------------------------------------- AI 协作包
// 规格驱动 + 上下文工程的提示材料生成：把节点/项目的规格、上下文、约束、
// 验收标准与禁止事项拼成可复制文本，粘贴给任意 AI 编程智能体执行。
// 明确：这是材料生成，不是真实 AI 调用，本应用不调用任何模型。
export function buildNodeAiPack(node: MapNode): string {
  const bespoke = bespokeFields(node);
  const integrated = INTEGRATED_NODES.find((n) => n.key === node.id);
  const lines = [
    `# AI 任务包 · ${node.title}`,
    "",
    "> 用途：粘贴给 AI 编程智能体执行。由全景图按规格驱动+上下文工程生成，是提示材料，不是 AI 调用结果。",
    "",
    "## 1. 规格（做什么）",
    `- 目标：${node.positioning}`,
    node.principle ? `- 原理与边界：${node.principle}` : "",
    node.implementation ? `- 方法：${node.implementation}` : "",
    node.aiHow ? `- AI 协作方式：${node.aiHow}` : "",
    "",
    "## 2. 上下文（项目背景）",
    `- 所属：${node.stageLabel}${integrated ? ` · 能力目标 ${integrated.ability} · 形态 ${integrated.form}` : ""}`,
    `- 场景：${bespoke.scene}`,
    node.knowledge.length
      ? `- 关联知识条目：${node.knowledge.map((id) => `${id}（${knowledgeLabel(id)}）`).join("、")}`
      : "- 关联知识条目：无确证条目，以本规格为准，不要臆造引用",
    node.techs.length ? `- 技术载体：${node.techs.join("、")}` : "",
    `- 工具：${bespoke.tool}`,
    "",
    "## 3. 约束",
    "- 先复述你理解的目标、输入、输出与异常边界，确认后再动手；不确定处列问题，不要猜。",
    "- 只改与本任务相关的文件；保持现有架构与命名风格；不引入未在规格中出现的新依赖，确需引入先说明理由与替代。",
    "- 金额以分（整数）存储与计算；权限校验在服务端逐接口执行；密钥只走环境变量，不进代码与日志。",
    "- 危险动作（删除数据、外发、付款、改生产配置）必须先停下来等人工授权。",
    "",
    "## 4. 验收标准（逐条自证）",
    ...(node.acceptance.length ? node.acceptance.map((a) => `- [ ] ${a}`) : ["- [ ] 产出可演示、可复现"]),
    ...(node.practice.length ? ["", "实践任务：", ...node.practice.map((p) => `- [ ] ${p}`)] : []),
    "- [ ] 给出验证证据：测试输出/截图/日志，而不是只说「已完成」",
    "",
    "## 5. 禁止事项",
    `- 常见错误（禁止重蹈）：${bespoke.error}`,
    "- 禁止把假设数字、演练数据写成真实数据；禁止编造知识条目 ID 与引用。",
    "- 禁止 AI 自生成、自测试、自判断即宣称合格：验证方法与结果要可被独立复核。",
    "",
    "## 6. 交付格式",
    "1. 变更清单（文件+原因） 2. 验收逐条证据 3. 未解决风险与下一步建议",
  ];
  return lines.filter((l) => l !== "").join("\n");
}

export interface ProjectDef {
  no: number;
  goal: string;
  specTemplate: string;
  decisions: { q: string; options: string; hint: string }[];
  tasks: { title: string; step: number; nodeKeys: string[] }[];
  evidence: string[];
  retroPrompts: string[];
}

export const PROJECT_DEFS: ProjectDef[] = [
  {
    no: 1,
    goal: "跑通创造流程最小闭环：一个能公开访问的静态站 + 内容管理（Markdown 或轻量 CMS），从选题、规格、页面、部署到域名 HTTPS 全程留痕。",
    specTemplate: "产品名：\n目标读者与核心价值（一句话）：\n页面清单（首页/列表/详情/关于）：\n内容模型（标题/摘要/正文/标签/发布时间）：\n非目标（明确不做）：\n验收：手机与桌面可读、HTTPS 可访问、内容更新流程可复现",
    decisions: [
      { q: "内容存放：仓库 Markdown 还是 CMS 数据库？", options: "Markdown+Git / 轻量 CMS / BaaS 表", hint: "更新频率低选 Markdown，版本即备份；多人编辑才上 CMS" },
      { q: "部署：静态托管还是自管服务器？", options: "静态托管 / 云服务器", hint: "静态站优先托管（免运维），自管只为练运维时选" },
      { q: "是否需要评论/订阅等动态功能？", options: "纯静态 / 第三方嵌入 / 自建后端", hint: "动态功能会把项目升级为全栈，先明确非目标" },
    ],
    tasks: [
      { title: "选题与读者验证：写一页选题卡并访谈 3 位目标读者", step: 1, nodeKeys: ["pf-step-idea", "pf-step-interview"] },
      { title: "写规格：页面清单、内容模型、非目标、验收标准", step: 2, nodeKeys: ["pf-step-prd", "tpl-1-node"] },
      { title: "信息架构与页面原型（移动优先）", step: 3, nodeKeys: ["pf-step-ux", "stage-2"] },
      { title: "技术选型一页纸：生成器/框架、内容存放、部署方式与退出路径", step: 4, nodeKeys: ["pf-step-tech", "tool-cat-6"] },
      { title: "实现站点：列表/详情/搜索或标签、四状态齐全", step: 5, nodeKeys: ["pf-step-mvp", "stage-2", "gap-table-chart-ui"] },
      { title: "质量检查：链接有效性、移动溢出、无障碍基础", step: 6, nodeKeys: ["pf-step-test", "qa-2"] },
      { title: "部署上线：域名、HTTPS、内容更新流程演练", step: 7, nodeKeys: ["pf-step-launch", "tpl-6-node"] },
    ],
    evidence: ["公开 URL 可访问且 HTTPS 证书有效", "新增一篇内容从编辑到上线全程可复现（记录步骤与耗时）", "手机宽度无横向溢出（截图证据）"],
    retroPrompts: ["哪一步最耗时？是知识缺口还是工具问题？", "规格里哪条验收标准写得不可判定？如何改写？", "如果重做，内容存放与部署会换吗？为什么？"],
  },
  {
    no: 2,
    goal: "带登录、权限与多租户隔离的数据管理 SaaS：注册登录、工作区、CRUD、越权防护与审计，验收核心是 A 不能读 B。",
    specTemplate: "产品名与目标用户：\n核心实体与归属（谁拥有、谁可见）：\n角色与权限矩阵（角色×操作）：\n认证方式（Session/Token/OAuth）：\n非目标：\n验收：越权实测通过、密码找回防枚举、审计日志可查",
    decisions: [
      { q: "认证：服务端 Session 还是 Token？", options: "Session+HttpOnly Cookie / 短期 Token+Refresh / BaaS Auth", hint: "同域 Web 优先 Session 可撤销；多端选 Token 并设计轮换" },
      { q: "多租户隔离：共享表+归属字段还是独立库？", options: "workspace_id 归属字段 / Schema 隔离 / 独立数据库", hint: "单人产品先归属字段+逐接口校验，量级到了再升级" },
      { q: "后端：BaaS 还是自建 API？", options: "BaaS / 自建（FastAPI 等）", hint: "权限规则复杂或要练后端选自建；BaaS 也要自己设计权限并实测" },
    ],
    tasks: [
      { title: "需求与权限矩阵：角色、实体归属、操作清单", step: 2, nodeKeys: ["pf-step-prd", "gap-auth-teaching"] },
      { title: "数据模型与 API 契约（含错误码矩阵）", step: 4, nodeKeys: ["pf-step-data-api", "stage-3-d3"] },
      { title: "实现注册/登录/找回与会话管理", step: 5, nodeKeys: ["stage-3", "gap-oauth-sms-cdn"] },
      { title: "实现核心 CRUD + 列表筛选分页（服务端）", step: 5, nodeKeys: ["pf-step-build", "gap-table-chart-ui"] },
      { title: "越权实测：普通账号改 ID 读他人数据必须被拒", step: 6, nodeKeys: ["tr-10-node", "qa-3"] },
      { title: "部署与备份：环境分离、数据库备份恢复演练", step: 7, nodeKeys: ["pf-step-launch", "ops-node-4"] },
    ],
    evidence: ["越权实测报告（A 读 B 被拒的请求与响应）", "权限矩阵每格有对应测试或实测记录", "备份恢复到新实例并校验数据完整"],
    retroPrompts: ["权限校验漏过哪一层？如何用测试防复发？", "Session/Token 选型现在看对吗？撤销路径演练过吗？", "哪条 API 契约在实现时被迫修改？规格为何没预见？"],
  },
  {
    no: 3,
    goal: "团长订单助手演练落地：接龙文本导入→AI 结构化解析→人工确认→金额计算→未付款名单，确定性逻辑与 AI 边界清晰。",
    specTemplate: "目标团长画像与痛点：\n导入格式（接龙文本样例脱敏）：\n解析字段与校验规则（商品/数量/金额/客户）：\n状态机（待确认/已确认/已付款/取消）：\n非目标：\n验收：golden 评测达标、金额零容忍复核、未付款名单准确",
    decisions: [
      { q: "解析：规则、AI 抽取还是混合？", options: "纯规则 / AI 抽取+规则复核 / AI 全包", hint: "推荐混合：AI 抽取、确定性代码算账定状态（见 AI 适用边界节点）" },
      { q: "商品匹配：文本猜价还是商品主数据？", options: "商品库匹配+待确认队列 / 文本价格为准", hint: "价格以商品库为准，匹配不上人工确认，不自动猜价" },
      { q: "导入任务：同步还是后台队列？", options: "同步处理 / 数据库任务表 / 专用队列", hint: "先同步或任务表，量级与重试需求到了再升级队列" },
    ],
    tasks: [
      { title: "访谈与竞品：团长真实接龙格式与痛点排序", step: 1, nodeKeys: ["pf-step-interview", "pf-step-competitor"] },
      { title: "规格：字段、状态机、金额校验与异常边界", step: 2, nodeKeys: ["pf-step-prd", "tpl-1-node"] },
      { title: "数据模型：商品/客户/订单/订单行快照", step: 4, nodeKeys: ["gap-goods-customer", "pf-step-data-api"] },
      { title: "导入与解析管线：脱敏样本、结构化输出、人工确认队列", step: 5, nodeKeys: ["stage-5", "gap-async-queue-boundary"] },
      { title: "金额计算与未付款识别（确定性代码）", step: 5, nodeKeys: ["pf-step-build", "gap-table-chart-ui"] },
      { title: "golden 评测集与回归门禁", step: 6, nodeKeys: ["gap-parse-eval-set", "qa-9"] },
      { title: "部署上线与催付通知限频", step: 7, nodeKeys: ["pf-step-launch", "gap-report-metrics"] },
    ],
    evidence: ["golden 评测报告（字段级指标，金额错误率单独成行）", "商品改价后历史订单金额不变（快照验证）", "未付款名单与订单数据对账一致"],
    retroPrompts: ["解析错误主要来自哪类格式？样本池补了吗？", "AI 与确定性逻辑的边界划对了吗？", "人工确认队列的通过率说明什么？"],
  },
  {
    no: 4,
    goal: "AI 知识库与 RAG 应用：文档解析、切块、混合检索、引用溯源与评测，权限隔离先于检索，成本可控。",
    specTemplate: "知识来源与更新方式：\n用户与权限边界（谁能查什么）：\n切块与检索策略（向量/关键词/混合）：\n引用与拒答规则（无依据时怎么办）：\n成本上限（单次/月度）：\n验收：评测集召回与引用准确率、越权检索为 0",
    decisions: [
      { q: "检索：纯向量、纯关键词还是混合+重排？", options: "向量 / BM25 / 混合+重排", hint: "专有名词与编号靠关键词，语义靠向量，生产常用混合" },
      { q: "权限隔离：检索前过滤还是检索后过滤？", options: "入库带归属+检索前过滤 / 检索后过滤", hint: "必须检索前过滤，检索后过滤会泄露存在性与片段" },
      { q: "向量存储：pgvector 还是专用向量库？", options: "pgvector / 专用向量库 / BaaS", hint: "已有 Postgres 先 pgvector，减少一套运维" },
    ],
    tasks: [
      { title: "规格：知识来源、权限边界、引用与拒答规则", step: 2, nodeKeys: ["pf-step-prd", "stage-8"] },
      { title: "数据管线：解析、清洗、切块、Embedding 入库", step: 5, nodeKeys: ["stage-5", "stage-4-d6"] },
      { title: "混合检索与重排，引用片段可溯源", step: 5, nodeKeys: ["stage-8", "pf-step-build"] },
      { title: "评测集：召回率、引用准确率、拒答正确率", step: 6, nodeKeys: ["gap-parse-eval-set", "qa-9"] },
      { title: "成本与限额：单次成本账、缓存、降级路径", step: 6, nodeKeys: ["sc-cost-node", "stage-9"] },
      { title: "部署与知识更新流程（增量索引）", step: 7, nodeKeys: ["pf-step-launch", "ops-node-8"] },
    ],
    evidence: ["评测报告（召回/引用/拒答三指标）", "越权检索实测：无权限文档片段零泄露", "单次问答成本账与月度上限告警"],
    retroPrompts: ["切块策略对召回的影响有数据吗？", "拒答规则误拒/漏拒各多少？", "知识更新后旧索引如何失效？"],
  },
  {
    no: 5,
    goal: "AI Agent 工作流系统：多智能体分工、工具调用、刹车与授权、人机协同控制，危险动作永远人工批准。",
    specTemplate: "工作流目标与触发条件：\n角色分工（规划/执行/审查）：\n工具清单与权限分级（只读/可写/危险）：\n人工关口（哪些动作必须批准）：\n预算与步数上限：\n验收：轨迹可回放、越权工具调用被拒、失败可恢复",
    decisions: [
      { q: "编排：单 Agent+工具还是多智能体？", options: "单 Agent / 多智能体分工", hint: "先单 Agent 跑通，多智能体只在分工收益明确时引入" },
      { q: "上下文：全量历史还是摘要+检索？", options: "全量 / 摘要压缩 / 检索注入", hint: "长任务必须压缩与检索，否则成本与漂移失控" },
      { q: "授权模型：白名单工具还是逐次审批？", options: "只读白名单自动 / 可写逐次审批 / 全自动", hint: "危险动作逐次审批是底线，全自动只限只读" },
    ],
    tasks: [
      { title: "规格：角色、工具权限分级、人工关口、预算上限", step: 2, nodeKeys: ["pf-step-prd", "governance-six"] },
      { title: "上下文工程：规则文件、任务拆解、状态管理", step: 4, nodeKeys: ["stage-8-d5", "pf-step-tech"] },
      { title: "实现工具调用与轨迹记录（可回放）", step: 5, nodeKeys: ["stage-8", "pf-step-build"] },
      { title: "刹车与授权：危险动作拦截、步数/预算上限", step: 6, nodeKeys: ["three-gates", "qa-5"] },
      { title: "评测：golden tasks 成功率与失败分类", step: 6, nodeKeys: ["gap-parse-eval-set", "tool-cat-12"] },
      { title: "上线运行：监控、告警、人工接管路径", step: 7, nodeKeys: ["pf-step-launch", "ops-node-3"] },
    ],
    evidence: ["一次完整运行轨迹可回放（每步工具与参数）", "危险动作被拦截等待授权的实测记录", "golden tasks 成功率报告与失败分类"],
    retroPrompts: ["Agent 最常见的失败模式是什么？护栏补在哪？", "多智能体分工的收益有数据支撑吗？", "预算上限触发过吗？降级路径对吗？"],
  },
  {
    no: 6,
    goal: "完整 SaaS：支付订阅、权限体系、监控告警、双部署方案与持续运营，把前五个项目的能力合成可收费产品。",
    specTemplate: "产品与定价（套餐/权益矩阵）：\n支付与订阅（渠道/回调/退款/权益回收）：\n权限与多租户：\n部署方案（托管/自管双方案与切换条件）：\n运营指标与告警：\n验收：付款到权益全链路、回滚演练、成本账",
    decisions: [
      { q: "收费模式：订阅、买断还是用量？", options: "订阅 / 买断+维护 / 用量计费", hint: "与成本结构匹配：有持续模型/服务器成本优先订阅或用量" },
      { q: "支付渠道：国内支付、海外 MoR 还是双通道？", options: "微信/支付宝 / MoR / 双通道", hint: "看目标用户与合规，回调验签幂等是共同底线" },
      { q: "部署：托管优先还是自管优先？", options: "托管 / 自管 / 双方案", hint: "先托管验证收入，自管方案写好切换条件与演练" },
    ],
    tasks: [
      { title: "定价与权益矩阵、收款路径决策", step: 2, nodeKeys: ["pf-step-pricing", "biz-sys-payment"] },
      { title: "支付集成：下单、回调验签幂等、权益开通与回收", step: 5, nodeKeys: ["pf-step-payment", "tr-6-node"] },
      { title: "权限与多租户全量实测", step: 6, nodeKeys: ["gap-auth-teaching", "qa-3"] },
      { title: "监控告警、备份恢复、版本回滚演练", step: 7, nodeKeys: ["ops-node-3", "ops-node-11", "tpl-6-node"] },
      { title: "增长与数据：埋点、漏斗、报表口径", step: 8, nodeKeys: ["pf-step-growth", "gap-report-metrics"] },
      { title: "运营迭代：客服分级、退款流程、月度成本账", step: 9, nodeKeys: ["pf-step-support", "auto-analytics-node"] },
      { title: "规模化/关停决策复盘", step: 10, nodeKeys: ["pf-step-scale-exit", "sc-paid-node"] },
    ],
    evidence: ["付款→回调→权益开通全链路演练（含重复回调）", "版本回滚演练记录（数据兼容验证）", "月度成本账与单用户成本、预算告警"],
    retroPrompts: ["单位经济成立吗？哪项成本最不可控？", "双部署方案切换条件触发过吗？", "继续、转向还是关停？依据是什么数据？"],
  },
];

export function buildProjectAiPack(def: ProjectDef, spec: string): string {
  const ladder = PROJECT_LADDER.find((p) => p.no === def.no);
  const lines = [
    `# AI 任务包 · 实战项目 ${def.no}「${ladder?.name ?? ""}」`,
    "",
    "> 用途：粘贴给 AI 编程智能体执行。由全景图按规格驱动+上下文工程生成，是提示材料，不是 AI 调用结果。未完成部分为演练规划，不代表已实现。",
    "",
    "## 1. 规格（做什么）",
    `- 项目目标：${def.goal}`,
    `- 涉及领域：${ladder?.domains ?? ""}`,
    "",
    "### 我的规格草稿",
    spec.trim() ? spec.trim() : "（尚未填写——先在工作台填写规格草稿，或让 AI 先按下方模板逐项提问澄清，不要直接开工）",
    "",
    "规格模板：",
    def.specTemplate,
    "",
    "## 2. 上下文（分步任务与知识锚）",
    ...def.tasks.map((t, i) =>
      `${i + 1}. [全景第 ${t.step} 步 ${LIFECYCLE[t.step - 1]?.short ?? ""}] ${t.title}（节点：${t.nodeKeys.map((k) => NODE_BY_ID.get(k)?.title ?? k).join("、")}）`),
    "",
    "## 3. 架构决策（先决策后编码，逐项给出选择与理由）",
    ...def.decisions.map((d) => `- ${d.q} 选项：${d.options}。判断提示：${d.hint}`),
    "",
    "## 4. 约束",
    "- 按任务顺序推进，每步产出可验收成果再进入下一步；规格不明确处先提问，不要猜。",
    "- 金额以分存储；权限服务端逐接口校验；密钥走环境变量；危险动作停下来等人工授权。",
    "- AI 只做文本理解与生成，金额计算、状态判定、权益开通等确定性逻辑用代码实现并测试。",
    "",
    "## 5. 验收证据（逐条自证）",
    ...def.evidence.map((e) => `- [ ] ${e}`),
    "- [ ] 验证证据可独立复核（测试输出/截图/日志/对账记录）",
    "",
    "## 6. 禁止事项",
    "- 禁止把演练/假设数据写成真实营收或用户数据；禁止编造知识条目 ID。",
    "- 禁止跳过质量门直接发布；禁止 AI 自生成、自测试、自判断即宣称合格。",
    "",
    "## 7. 交付格式",
    "1. 决策记录 2. 变更清单 3. 验收逐条证据 4. 复盘要点与未解决风险",
  ];
  return lines.join("\n");
}

export function AiPackPanel({ title, text, onClose }: {
  title: string; text: string; onClose: () => void;
}) {
  const [status, setStatus] = useState("");
  const areaRef = useRef<HTMLTextAreaElement>(null);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("已复制到剪贴板，粘贴给你的 AI 编程智能体即可");
    } catch {
      areaRef.current?.select();
      setStatus("剪贴板不可用，已全选文本，请手动复制");
    }
  };
  return (
    <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-label={title}>
      <button type="button" aria-label="关闭 AI 协作包" onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default bg-[#04122b]/50" />
      <div className="absolute inset-x-0 bottom-0 max-h-[88dvh] overflow-y-auto rounded-t-3xl bg-[var(--surface)] p-5 pb-safe sm:inset-x-auto sm:right-0 sm:top-0 sm:h-full sm:max-h-none sm:w-[520px] sm:rounded-none">
        <div className="flex items-start gap-3">
          <div className="min-w-0 flex-1">
            <h3 className="text-lg font-black leading-7 text-[var(--text)]">{title}</h3>
            <p className="mt-1 text-sm leading-6 text-[var(--dim)]">
              规格 + 上下文 + 约束 + 验收标准 + 禁止事项，体现规格驱动与上下文工程。
              这是提示材料生成，不是真实 AI 调用——复制后粘贴给任意 AI 编程智能体执行。
            </p>
          </div>
          <button type="button" onClick={onClose} aria-label="关闭"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text)]">
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>
        <label className="mt-3 block">
          <span className="sr-only">AI 任务包文本</span>
          <textarea ref={areaRef} readOnly value={text} rows={18}
            className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-3 font-mono2 text-[13px] leading-6 text-[var(--text)]" />
        </label>
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" className={btnCls} onClick={() => void copy()}>
            <Copy className="h-4 w-4" aria-hidden /> 复制 AI 任务包
          </button>
          <button type="button" className={ghostBtn}
            onClick={() => { downloadText(`${title}.md`, text); setStatus("已下载 Markdown 文件"); }}>
            <Download className="h-4 w-4" aria-hidden /> 下载 .md
          </button>
        </div>
        {status && <p className="mt-2 text-sm font-semibold text-[#16a34a]" aria-live="polite">{status}</p>}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- 实战项目工作台
export function ProjectWorkbench({ onOpenNode }: { onOpenNode: (n: MapNode) => void }) {
  const practice = usePractice();
  const [activeNo, setActiveNo] = useState(3);
  const [pack, setPack] = useState<string | null>(null);
  const [drafts, setDrafts] = useState<Record<number, { spec: string; retro: string }>>({});
  const [saveStatus, setSaveStatus] = useState("");
  const def = PROJECT_DEFS.find((d) => d.no === activeNo) ?? PROJECT_DEFS[0]!;
  const ladder = PROJECT_LADDER.find((p) => p.no === def.no);
  const checked = new Set(practice.state.projectChecks.map((c) => `${c.projectNo}:${c.kind}:${c.idx}`));
  const note = practice.state.projectNotes.find((n) => n.projectNo === def.no);
  const draft = drafts[def.no] ?? { spec: note?.spec ?? "", retro: note?.retro ?? "" };
  const progressOf = (d: ProjectDef) => {
    const total = d.tasks.length + d.evidence.length + d.decisions.length;
    const done = practice.state.projectChecks.filter((c) => c.projectNo === d.no).length;
    return { done, total };
  };
  const checkRow = (kind: "task" | "evidence" | "decision", idx: number, label: React.ReactNode, aria: string) => {
    const done = checked.has(`${def.no}:${kind}:${idx}`);
    return (
      <li key={`${kind}-${idx}`}>
        <label className="flex min-h-11 cursor-pointer items-start gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5">
          <input type="checkbox" checked={done} className="mt-0.5 h-5 w-5 shrink-0 accent-[#1677ff]"
            aria-label={aria}
            onChange={() => practice.toggleCheck.mutate({ projectNo: def.no, kind, idx })} />
          <span className={`min-w-0 flex-1 text-sm leading-6 ${done ? "text-[var(--dim)] line-through" : "text-[var(--text)]"}`}>
            {label}
          </span>
        </label>
      </li>
    );
  };

  return (
    <section className={`${cardCls} mt-4`} aria-label="实战项目工作台">
      <SectionHead icon={Rocket} title="实战项目工作台 · 六个递进项目"
        sub="引导式构建：目标 / 规格模板 / 架构决策清单 / 分步任务（映射 10 步与领域节点）/ 验收证据打卡 / 复盘记录，服务端持久化；未做部分为演练规划" />
      <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3" role="group" aria-label="选择实战项目">
        {PROJECT_DEFS.map((d) => {
          const l = PROJECT_LADDER.find((p) => p.no === d.no);
          const prog = progressOf(d);
          return (
            <button key={d.no} type="button" aria-pressed={activeNo === d.no}
              onClick={() => setActiveNo(d.no)}
              className={`min-h-11 rounded-2xl border p-3.5 text-left ${
                activeNo === d.no ? "border-[var(--accent)] bg-[var(--accent)]/8" : "border-[var(--border)] bg-[var(--surface-2)]"}`}>
              <span className="flex flex-wrap items-center gap-2">
                <span className="font-mono2 text-xs font-black text-[var(--accent)]">项目 {d.no}</span>
                <span className="text-sm font-black text-[var(--text)]">{l?.name}</span>
              </span>
              <span className="mt-1 block text-xs leading-5 text-[var(--dim)]">
                {l?.domains} · {l?.status} · 进度 {prog.done}/{prog.total}
                {prog.done === 0 ? "（未开始，演练规划）" : ""}
              </span>
              <span className="mt-2 block h-2 overflow-hidden rounded-full bg-[var(--border)]" role="progressbar"
                aria-valuenow={prog.done} aria-valuemin={0} aria-valuemax={prog.total}
                aria-label={`项目 ${d.no} 进度`}>
                <span className="block h-full rounded-full bg-[var(--accent)]"
                  style={{ width: `${prog.total ? Math.round((prog.done / prog.total) * 100) : 0}%` }} />
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 rounded-2xl bg-[var(--surface-2)] p-4">
        <p className="flex flex-wrap items-center gap-2">
          <span className="text-base font-black text-[var(--text)]">
            项目 {def.no} · {ladder?.name}
          </span>
          <span className={chipCls}>{ladder?.domains}</span>
          <span className={chipCls}>{ladder?.status}</span>
        </p>
        <p className="mt-1.5 text-sm leading-6 text-[var(--text)]"><span className="font-bold">目标：</span>{def.goal}</p>
        <p className="mt-1 text-xs leading-5 text-[var(--dim)]">
          勾选与记录保存在服务端，是你的真实构建进度；未勾选即未做，不冒充已完成。
          {def.no === 3 ? "本项目即团长订单助手设计演练案例（虚构），落地时替换为你的真实产品。" : ""}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" className={btnCls}
            onClick={() => setPack(buildProjectAiPack(def, draft.spec))}>
            <Bot className="h-4 w-4" aria-hidden /> 生成 AI 协作包（项目）
          </button>
        </div>
      </div>

      <div className="mt-3 grid gap-3 lg:grid-cols-2">
        <div className="rounded-2xl border border-[var(--border)] p-4">
          <p className="text-sm font-black text-[var(--text)]">规格草稿（模板填充，服务端保存）</p>
          <p className="mt-1 whitespace-pre-wrap rounded-xl bg-[var(--surface-2)] p-3 text-xs leading-5 text-[var(--dim)]">
            {def.specTemplate}
          </p>
          <label className="mt-2 block">
            <span className="sr-only">项目 {def.no} 规格草稿</span>
            <textarea value={draft.spec} rows={7} placeholder="按上方模板填写你的规格：目标、实体、规则、非目标、验收…"
              onChange={(e) => setDrafts((s) => ({ ...s, [def.no]: { ...draft, spec: e.target.value } }))}
              className={inputCls} />
          </label>
          <p className="mt-3 text-sm font-black text-[var(--text)]">复盘记录</p>
          <ul className="mt-1 space-y-0.5 text-xs leading-5 text-[var(--dim)]">
            {def.retroPrompts.map((r) => <li key={r}>· {r}</li>)}
          </ul>
          <label className="mt-2 block">
            <span className="sr-only">项目 {def.no} 复盘记录</span>
            <textarea value={draft.retro} rows={5} placeholder="按上方问题写复盘：卡点、决策对错、下一步…"
              onChange={(e) => setDrafts((s) => ({ ...s, [def.no]: { ...draft, retro: e.target.value } }))}
              className={inputCls} />
          </label>
          <button type="button" className={`${btnCls} mt-2`} disabled={practice.saveNote.isPending}
            onClick={() => practice.saveNote.mutate(
              { projectNo: def.no, spec: draft.spec, retro: draft.retro },
              { onSuccess: () => setSaveStatus(`项目 ${def.no} 规格与复盘已保存`) })}>
            <Check className="h-4 w-4" aria-hidden /> 保存规格与复盘
          </button>
          {saveStatus && <p className="mt-2 text-sm font-semibold text-[#16a34a]" aria-live="polite">{saveStatus}</p>}
          {practice.saveNote.isError && (
            <p className="mt-2 text-sm font-semibold text-[#dc2626]">保存失败，请重试。</p>
          )}
        </div>

        <div className="space-y-3">
          <div className="rounded-2xl border border-[var(--border)] p-4">
            <p className="text-sm font-black text-[var(--text)]">架构决策清单（决策后勾选，理由写进规格草稿）</p>
            <ul className="mt-2 space-y-1.5">
              {def.decisions.map((d, i) => checkRow("decision", i, (
                <>
                  <span className="font-bold">{d.q}</span>
                  <span className="block text-xs leading-5 text-[var(--dim)]">选项：{d.options}。{d.hint}</span>
                </>
              ), `架构决策：${d.q}`))}
            </ul>
          </div>
          <div className="rounded-2xl border border-[var(--border)] p-4">
            <p className="text-sm font-black text-[var(--text)]">分步任务（映射全景 10 步与领域节点）</p>
            <ul className="mt-2 space-y-1.5">
              {def.tasks.map((t, i) => checkRow("task", i, (
                <>
                  <span className="mr-1.5 rounded-full bg-[var(--accent)]/10 px-2 py-0.5 text-[11px] font-black text-[var(--accent)]">
                    第 {t.step} 步 {LIFECYCLE[t.step - 1]?.short}
                  </span>
                  {t.title}
                  <span className="mt-1 flex flex-wrap gap-1.5">
                    {t.nodeKeys.map((k) => {
                      const n = NODE_BY_ID.get(k);
                      return n ? (
                        <button key={k} type="button"
                          onClick={(e) => { e.preventDefault(); onOpenNode(n); }}
                          aria-label={`打开节点 ${n.title}`}
                          className="min-h-9 rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1 text-xs font-semibold text-[var(--text)]">
                          {n.title}
                        </button>
                      ) : null;
                    })}
                  </span>
                </>
              ), `项目任务：${t.title}`))}
            </ul>
          </div>
          <div className="rounded-2xl border border-[var(--border)] p-4">
            <p className="text-sm font-black text-[var(--text)]">验收证据打卡（有证据才勾选）</p>
            <ul className="mt-2 space-y-1.5">
              {def.evidence.map((e, i) => checkRow("evidence", i, e, `验收证据：${e}`))}
            </ul>
          </div>
        </div>
      </div>
      {pack && (
        <AiPackPanel title={`AI 协作包 · 项目 ${def.no} ${ladder?.name ?? ""}`}
          text={pack} onClose={() => setPack(null)} />
      )}
    </section>
  );
}

// ---------------------------------------------------------------- 领域结业测评
type ExamPaper = ApiResponse<typeof api, "startDomainExam">;
type ExamResult = ApiResponse<typeof api, "submitDomainExam">;

export function DomainExams() {
  const queryClient = useQueryClient();
  const listQ = useQuery({ queryKey: ["domain-exams"], queryFn: () => api.listDomainExams({}) });
  const [paper, setPaper] = useState<ExamPaper | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<ExamResult | null>(null);
  const start = useMutation({
    mutationFn: (domain: number) => api.startDomainExam({ domain }),
    onSuccess: (data) => { setPaper(data); setAnswers({}); setResult(null); },
  });
  const submit = useMutation({
    mutationFn: (args: { domain: number; answers: { quizId: string; choice: number }[] }) =>
      api.submitDomainExam(args),
    onSuccess: (data) => {
      setResult(data);
      queryClient.setQueryData(["personal"], data.personal);
      queryClient.setQueryData(["practice"], data.practice);
      void queryClient.invalidateQueries({ queryKey: ["domain-exams"] });
      void queryClient.invalidateQueries({ queryKey: ["review"] });
    },
  });
  const domains = listQ.data?.domains ?? [];
  const answeredCount = paper ? paper.questions.filter((q) => answers[q.id] !== undefined).length : 0;

  return (
    <section className={`${cardCls} mt-4`} aria-label="八领域结业测评">
      <SectionHead icon={GraduationCap} title="领域结业测评 · 八领域综合测评"
        sub="从 72 题按 Stage→领域映射组卷（每卷至多 10 题），服务端判分，≥70% 通过并回写 L 级证据；题池不足的领域明示缺口不编造" />
      <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
        {domains.map((d) => (
          <div key={d.domain} className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-3.5">
            <p className="text-sm font-black text-[var(--text)]">
              领域{DOMAIN_CN[d.domain - 1]} · {DOMAIN8[d.domain - 1]?.name}
            </p>
            <p className="mt-1 text-xs leading-5 text-[var(--dim)]">
              题池 {d.poolSize} 题 · 本卷 {d.paperSize} 题
              {d.poolSize < (listQ.data?.examSize ?? 10)
                ? `（题量缺口：不足 ${listQ.data?.examSize ?? 10} 题，全量出题，不编造凑数）`
                : "（按尝试次数轮转组卷）"}
            </p>
            <p className="mt-1 text-xs leading-5 text-[var(--dim)]">
              {d.record
                ? `已考 ${d.record.attempts} 次 · 最好 ${d.record.bestScore}/${d.record.total} · ${d.record.passed ? "已通过（L 级证据）" : "未通过"}`
                : "尚未参加测评"}
            </p>
            <button type="button" className={`${ghostBtn} mt-2`} disabled={start.isPending}
              aria-label={`开始领域${DOMAIN_CN[d.domain - 1]}结业测评`}
              onClick={() => start.mutate(d.domain)}>
              {d.record ? "再考一次" : "开始测评"} <ArrowRight className="h-4 w-4" aria-hidden />
            </button>
          </div>
        ))}
      </div>
      {listQ.isPending && <p className="mt-2 text-sm text-[var(--dim)]">测评信息加载中…</p>}
      {start.isError && <p className="mt-2 text-sm font-semibold text-[#dc2626]">组卷失败，请重试。</p>}

      {paper && (
        <div className="mt-4 rounded-2xl border border-[var(--border)] p-4" aria-label="结业测评试卷">
          <p className="text-base font-black text-[var(--text)]">
            领域{DOMAIN_CN[paper.domain - 1]}结业测评 · 共 {paper.questions.length} 题
            （题池 {paper.poolSize} 题，通过线 {Math.round(paper.passRatio * 100)}%）
          </p>
          <p className="mt-1 text-sm text-[var(--dim)]" aria-live="polite">
            已答 {answeredCount}/{paper.questions.length}。答案在服务端判分，提交后显示解析；错题自动进入间隔复习。
          </p>
          <ol className="mt-3 space-y-4">
            {paper.questions.map((q, qi) => {
              const r = result?.results.find((x) => x.quizId === q.id);
              return (
                <li key={q.id} className="rounded-2xl bg-[var(--surface-2)] p-4">
                  <p className="text-xs font-bold text-[var(--accent)]">{q.part} · {q.sectionLabel}</p>
                  <p className="mt-1 text-sm font-bold leading-6 text-[var(--text)]">
                    {qi + 1}. {q.question}
                  </p>
                  <div className="mt-2 space-y-1.5" role="radiogroup" aria-label={`第 ${qi + 1} 题选项`}>
                    {q.options.map((opt, i) => {
                      const chosen = answers[q.id] === i;
                      const isCorrect = r !== undefined && r.correctIndex === i;
                      const isWrong = r !== undefined && chosen && !r.correct;
                      return (
                        <button key={i} type="button" role="radio" aria-checked={chosen}
                          disabled={result !== null}
                          onClick={() => setAnswers((s) => ({ ...s, [q.id]: i }))}
                          className={`flex min-h-11 w-full items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-sm leading-6 ${
                            isCorrect ? "border-[#16a34a] bg-[#16a34a]/10 text-[var(--text)]"
                            : isWrong ? "border-[#dc2626] bg-[#dc2626]/8 text-[var(--text)]"
                            : chosen ? "border-[var(--accent)] bg-[var(--accent)]/8 text-[var(--text)]"
                            : "border-[var(--border)] bg-[var(--surface)] text-[var(--text)]"}`}>
                          <span className="font-mono2 font-black text-[var(--accent)]">{"ABCD"[i]}</span>
                          <span>{opt}</span>
                          {isCorrect && <Check className="ml-auto mt-1 h-4 w-4 shrink-0 text-[#16a34a]" aria-hidden />}
                        </button>
                      );
                    })}
                  </div>
                  {r && (
                    <p className={`mt-2 rounded-xl px-3 py-2 text-sm leading-6 ${r.correct ? "bg-[#16a34a]/10" : "bg-[#dc2626]/8"} text-[var(--text)]`}>
                      {r.correct ? "答对。" : "答错，已记入错题与间隔复习。"}解析：{r.explanation}
                    </p>
                  )}
                </li>
              );
            })}
          </ol>
          {!result ? (
            <button type="button" className={`${btnCls} mt-3`}
              disabled={answeredCount < paper.questions.length || submit.isPending}
              onClick={() => submit.mutate({
                domain: paper.domain,
                answers: paper.questions.map((q) => ({ quizId: q.id, choice: answers[q.id] ?? 0 })),
              })}>
              {submit.isPending ? "判分中…" : `提交判分（还差 ${paper.questions.length - answeredCount} 题）`}
            </button>
          ) : (
            <div className={`mt-3 rounded-2xl px-4 py-3 ${result.passed ? "bg-[#16a34a]/10" : "bg-[#f59e0b]/12"}`}
              aria-live="polite">
              <p className="text-base font-black text-[var(--text)]">
                {result.passed ? "结业通过" : "未通过"}：{result.score}/{result.total}
                （{result.total ? Math.round((result.score / result.total) * 100) : 0}%）
              </p>
              <p className="mt-1 text-sm leading-6 text-[var(--dim)]">
                {result.passed
                  ? "成绩已回写 L 级证据（知识体系能力带计入结业通过领域数）；错题仍进入间隔复习巩固。"
                  : "错题已进入间隔复习与错题回流；复习对应节点后再考，组卷会轮转题目。"}
              </p>
              <button type="button" className={`${ghostBtn} mt-2 bg-[var(--surface)]`}
                onClick={() => { setPaper(null); setResult(null); }}>
                关闭试卷
              </button>
            </div>
          )}
          {submit.isError && (
            <p className="mt-2 text-sm font-semibold text-[#dc2626]">提交失败：试卷可能已更新，请重新开始测评。</p>
          )}
        </div>
      )}
    </section>
  );
}

// ---------------------------------------------------------------- 内容时效复核队列
const FRESH_BASE = Date.UTC(2026, 11, 21); // 2026-12-21 审计复核
const FRESH_CYCLE_MS = 90 * 24 * 60 * 60 * 1000;
const fmtDate = (ms: number) => new Date(ms).toISOString().slice(0, 10);

export function FreshnessQueue({ onNavigate }: { onNavigate: (v: NavView, q?: string) => void }) {
  const practice = usePractice();
  const [showAll, setShowAll] = useState(false);
  const now = Date.now();
  const tools = useMemo(() => ITEM_INDEX.filter((r) => r[2] === "tool"), []);
  const reviewById = new Map(practice.state.freshness.map((f) => [f.itemId, f]));
  const rows = tools.map((r) => {
    const rec = reviewById.get(r[0]);
    const dueAt = rec?.nextDueAt ?? FRESH_BASE + FRESH_CYCLE_MS;
    return { row: r, dueAt, reviewedAt: rec?.reviewedAt ?? null, overdue: dueAt <= now };
  }).sort((a, b) => a.dueAt - b.dueAt);
  const overdue = rows.filter((r) => r.overdue);
  const shown = showAll ? rows : rows.slice(0, 12);

  return (
    <section className={`${cardCls} mt-4`} aria-label="内容时效复核队列">
      <SectionHead icon={ShieldCheck} title="内容时效复核 · 易变层队列"
        sub={`工具条目 ${tools.length} 条（易变层）按 90 天周期复核；基准复核日 2026-12-21，标记已复核后服务端排下次到期；价格/平台规则以官网为准，不固化数字`} />
      <p className="text-sm font-bold text-[var(--text)]" aria-live="polite">
        {overdue.length > 0
          ? <span className="text-[#dc2626]">已过期 {overdue.length} 条，请优先复核</span>
          : `暂无过期条目；最近到期 ${rows[0] ? fmtDate(rows[0].dueAt) : "—"}（${rows[0]?.row[1] ?? ""}）`}
        <span className="ml-2 font-medium text-[var(--dim)]">
          已复核记录 {practice.state.freshness.length} 条
        </span>
      </p>
      <ul className="mt-3 space-y-1.5">
        {shown.map(({ row, dueAt, reviewedAt, overdue: od }) => (
          <li key={row[0]}
            className="flex flex-wrap items-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] px-3.5 py-2.5">
            <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-black text-white ${od ? "bg-[#dc2626]" : "bg-[#16a34a]"}`}>
              {od ? "已过期" : "未到期"}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-bold leading-6 text-[var(--text)]">
                <span className="font-mono2 text-xs text-[var(--accent)]">{row[0]}</span> {row[1]}
              </span>
              <span className="block text-xs text-[var(--dim)]">
                领域{DOMAIN_CN[row[5] - 1]} · {row[6]} · {row[3]} ·
                {reviewedAt ? `上次复核 ${fmtDate(reviewedAt)} · ` : "基准复核 2026-12-21 · "}
                下次到期 {fmtDate(dueAt)}
              </span>
            </span>
            <button type="button" className={ghostBtn}
              onClick={() => onNavigate("roadmap", row[0])}>
              在 431 索引中查
            </button>
            <button type="button" className={btnCls} disabled={practice.markFresh.isPending}
              aria-label={`标记 ${row[1]} 已复核`}
              onClick={() => practice.markFresh.mutate(row[0])}>
              <Check className="h-4 w-4" aria-hidden /> 标记已复核
            </button>
          </li>
        ))}
      </ul>
      {rows.length > 12 && (
        <button type="button" className={`${ghostBtn} mt-3`} aria-expanded={showAll}
          onClick={() => setShowAll((v) => !v)}>
          {showAll ? "收起" : `查看全部 ${rows.length} 条易变层条目`}
        </button>
      )}
      {practice.markFresh.isError && (
        <p className="mt-2 text-sm font-semibold text-[#dc2626]">复核标记保存失败，请重试。</p>
      )}
      <p className="mt-2 text-xs leading-5 text-[var(--dim)]">
        时效四层：原理层（年）/ 方法层（季）/ 工具层（月）/ 产品价格层（周）——本队列只管工具易变层；
        复核动作是核对官网现状并更新判断，不把新价格固化进体系。
      </p>
    </section>
  );
}

// ---------------------------------------------------------------- 学习数据备份
interface BackupPreview {
  version: number; exportedAt: number;
  counts: Record<string, number>;
  raw: unknown;
}

export function BackupPanel() {
  const queryClient = useQueryClient();
  const [status, setStatus] = useState("");
  const [preview, setPreview] = useState<BackupPreview | null>(null);
  const [parseError, setParseError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);
  const exportMut = useMutation({
    mutationFn: () => api.exportBackup({}),
    onSuccess: (data) => {
      downloadText(
        `学习数据备份-${fmtDate(Date.now())}.json`,
        JSON.stringify(data.backup, null, 2), "application/json;charset=utf-8");
      setStatus("备份已导出（标记/自评/测验/复习/工作台/模板/项目/结业/复核/偏好）");
    },
    onError: () => setStatus("导出失败，请重试"),
  });
  const importMut = useMutation({
    mutationFn: (args: { backup: never; mode: "merge" | "replace" }) => api.importBackup(args),
    onSuccess: (data) => {
      queryClient.setQueryData(["learning"], data.learning);
      queryClient.setQueryData(["personal"], data.personal);
      queryClient.setQueryData(["practice"], data.practice);
      void queryClient.invalidateQueries();
      setPreview(null);
      setStatus(`导入完成（${data.mode === "merge" ? "合并" : "整体替换"}）：标记 ${data.counts.marks}、测验 ${data.counts.quizAttempts}、复习 ${data.counts.reviewItems}、工作台 ${data.counts.workspace}、项目打卡 ${data.counts.projectChecks}、结业 ${data.counts.exams}`);
    },
    onError: () => setStatus("导入失败：备份文件未通过服务端校验，未写入任何数据"),
  });

  const onFile = async (file: File) => {
    setParseError(""); setPreview(null); setStatus("");
    try {
      const text = await file.text();
      const raw: unknown = JSON.parse(text);
      if (!raw || typeof raw !== "object" || Array.isArray(raw)) throw new Error("not-object");
      const b = raw as Record<string, unknown>;
      if (b.version !== 1) throw new Error("version");
      const arr = (k: string) => (Array.isArray(b[k]) ? (b[k] as unknown[]).length : 0);
      setPreview({
        version: 1,
        exportedAt: typeof b.exportedAt === "number" ? b.exportedAt : 0,
        raw,
        counts: {
          "学习标记/打卡": arr("marks"), "L1–L5 自评": arr("selfAssessments"),
          "测验作答": arr("quizAttempts"), "间隔复习": arr("reviewItems"),
          "经营工作台": arr("workspace"), "项目打卡": arr("projectChecks"),
          "结业成绩": arr("exams"), "时效复核": arr("freshness"),
        },
      });
    } catch {
      setParseError("文件校验失败：不是本应用导出的备份 JSON（version=1），已拒绝导入，未写入任何数据。");
    }
  };

  return (
    <section className={`${cardCls} mt-4 print:hidden`} aria-label="学习数据备份">
      <SectionHead icon={Download} title="学习数据备份 · 导出 / 导入 JSON"
        sub="标记、自评、测验与错题、间隔复习、经营工作台、模板草稿、项目进度、结业成绩、复核记录与偏好" />
      <div className="flex flex-wrap gap-2">
        <button type="button" className={btnCls} disabled={exportMut.isPending}
          onClick={() => exportMut.mutate()}>
          <Download className="h-4 w-4" aria-hidden /> {exportMut.isPending ? "导出中…" : "导出备份 JSON"}
        </button>
        <button type="button" className={ghostBtn} onClick={() => fileRef.current?.click()}>
          <Upload className="h-4 w-4" aria-hidden /> 选择备份文件导入…
        </button>
        <input ref={fileRef} type="file" accept="application/json,.json" className="sr-only"
          aria-label="选择备份 JSON 文件"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) void onFile(f);
            e.target.value = "";
          }} />
      </div>
      {parseError && (
        <p className="mt-3 flex items-start gap-2 rounded-2xl bg-[#dc2626]/8 px-4 py-3 text-sm leading-6 text-[var(--text)]">
          <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#dc2626]" aria-hidden />{parseError}
        </p>
      )}
      {preview && (
        <div className="mt-3 rounded-2xl border border-dashed border-[var(--accent)]/60 p-4" aria-label="导入预览与冲突说明">
          <p className="text-sm font-black text-[var(--text)]">
            备份校验通过（version {preview.version}
            {preview.exportedAt ? `，导出于 ${fmtDate(preview.exportedAt)}` : ""}），导入前请确认冲突处理方式：
          </p>
          <p className="mt-1.5 flex flex-wrap gap-1.5">
            {Object.entries(preview.counts).map(([k, v]) => (
              <span key={k} className={chipCls}>{k} {v}</span>
            ))}
          </p>
          <ul className="mt-2 space-y-1 text-sm leading-6 text-[var(--dim)]">
            <li><span className="font-bold text-[var(--text)]">合并导入（推荐）</span>：标记/打卡取并集；自评取较高一级；测验取作答次数多者；复习取档位高者；工作台去重追加；结业取最好成绩；复核取较新记录。不会删除现有数据。</li>
            <li><span className="font-bold text-[#dc2626]">整体替换</span>：先清空当前全部学习数据，再写入备份。当前数据将丢失且不可恢复，请先导出一份当前备份。</li>
          </ul>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" className={btnCls} disabled={importMut.isPending}
              onClick={() => importMut.mutate({ backup: preview.raw as never, mode: "merge" })}>
              合并导入
            </button>
            <button type="button" disabled={importMut.isPending}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[#dc2626] px-4 py-2 text-sm font-bold text-white disabled:opacity-50"
              onClick={() => importMut.mutate({ backup: preview.raw as never, mode: "replace" })}>
              整体替换（清空现有数据）
            </button>
            <button type="button" className={ghostBtn} onClick={() => setPreview(null)}>
              取消导入
            </button>
          </div>
        </div>
      )}
      {status && <p className="mt-2 text-sm font-semibold text-[#16a34a]" aria-live="polite">{status}</p>}
    </section>
  );
}

// ---------------------------------------------------------------- 首次使用引导
const GOALS: { id: string; label: string; desc: string; domain: number }[] = [
  { id: "charge", label: "独立做出可收费产品", desc: "从想法到支付上线，优先产品定义与全栈交付", domain: 2 },
  { id: "foundation", label: "补齐全栈基础", desc: "先打计算机与全栈地基，再进阶架构", domain: 1 },
  { id: "ai-command", label: "学会指挥 AI 开发", desc: "规格、上下文、Harness 与验证体系优先", domain: 5 },
  { id: "ai-product", label: "开发 AI 产品功能", desc: "RAG、Agent、评测与成本工程优先", domain: 6 },
  { id: "business", label: "经营一人公司", desc: "获客、收款、客服与财务合规优先", domain: 8 },
];

export function Onboarding({ learning, personal, onNavigate, onSetSelf }: {
  learning: LearningState;
  personal: PersonalState;
  onNavigate: (v: NavView, q?: string) => void;
  onSetSelf: (domain: number, level: number) => void;
}) {
  const practice = usePractice();
  const [step, setStep] = useState(1);
  const [goal, setGoal] = useState<string>("");
  const [domain, setDomain] = useState(5);
  const [level, setLevel] = useState(0);
  const [reopened, setReopened] = useState(false);
  const onboarded = practice.state.prefs["onboarded"];
  const savedGoal = GOALS.find((g) => g.id === practice.state.prefs["goal"]);
  const plan = useMemo(() => deriveToday(learning, personal), [learning, personal]);

  if (practice.loading) return null;
  if (onboarded && !reopened) {
    return (
      <section className="mt-4 flex flex-wrap items-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3"
        aria-label="学习目标">
        <Sparkles className="h-5 w-5 text-[var(--accent)]" aria-hidden />
        <p className="min-w-0 flex-1 text-sm leading-6 text-[var(--text)]">
          {savedGoal
            ? <>当前目标：<span className="font-bold">{savedGoal.label}</span>（{savedGoal.desc}）</>
            : "尚未设定学习目标，今日任务按掌握分布自动推荐。"}
        </p>
        <button type="button" className={ghostBtn}
          onClick={() => { setReopened(true); setStep(1); setGoal(savedGoal?.id ?? ""); }}>
          重新打开新手引导
        </button>
      </section>
    );
  }

  const finish = (skipped: boolean) => {
    if (!skipped && goal) practice.setPref.mutate({ key: "goal", value: goal });
    if (!skipped && level > 0) onSetSelf(domain, level);
    practice.setPref.mutate({ key: "onboarded", value: skipped ? "skipped" : "done" });
    setReopened(false);
  };

  return (
    <section className={`${cardCls} mt-4`} aria-label="首次使用引导">
      <SectionHead icon={Sparkles} title="新手引导 · 三步开始"
        sub="选目标 → L1–L5 自评 → 生成今日任务；可跳过，之后可随时重开" />
      <ol className="flex flex-wrap gap-2" aria-label="引导步骤">
        {["1 选目标", "2 自评", "3 今日任务"].map((label, i) => (
          <li key={label}
            aria-current={step === i + 1 ? "step" : undefined}
            className={`rounded-full px-3.5 py-1.5 text-sm font-bold ${
              step === i + 1 ? "bg-[var(--accent)] text-white" : "bg-[var(--surface-2)] text-[var(--dim)]"}`}>
            {label}
          </li>
        ))}
      </ol>

      {step === 1 && (
        <div className="mt-3">
          <p className="text-sm font-bold text-[var(--text)]">你最想先达成什么？</p>
          <div className="mt-2 grid gap-2 sm:grid-cols-2 xl:grid-cols-3" role="radiogroup" aria-label="选择学习目标">
            {GOALS.map((g) => (
              <button key={g.id} type="button" role="radio" aria-checked={goal === g.id}
                onClick={() => { setGoal(g.id); setDomain(g.domain); }}
                className={`min-h-11 rounded-2xl border p-3.5 text-left ${
                  goal === g.id ? "border-[var(--accent)] bg-[var(--accent)]/8" : "border-[var(--border)] bg-[var(--surface-2)]"}`}>
                <span className="block text-sm font-black text-[var(--text)]">{g.label}</span>
                <span className="mt-0.5 block text-xs leading-5 text-[var(--dim)]">
                  {g.desc} · 建议起始领域{DOMAIN_CN[g.domain - 1]}
                </span>
              </button>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" className={btnCls} disabled={!goal} onClick={() => setStep(2)}>
              下一步：自评 <ArrowRight className="h-4 w-4" aria-hidden />
            </button>
            <button type="button" className={ghostBtn} onClick={() => finish(true)}>
              跳过引导
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="mt-3">
          <p className="text-sm font-bold text-[var(--text)]">
            在起始领域给自己定级（自评是路径参考，正式等级由掌握与测验证据派生）
          </p>
          <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="选择自评领域">
            {DOMAIN8.map((d) => (
              <button key={d.no} type="button" aria-pressed={domain === d.no}
                onClick={() => setDomain(d.no)}
                className={`min-h-11 rounded-full px-3.5 py-2 text-sm font-bold ${
                  domain === d.no ? "bg-[var(--accent)] text-white" : "border border-[var(--border)] text-[var(--text)]"}`}>
                领域{DOMAIN_CN[d.no - 1]}
              </button>
            ))}
          </div>
          <p className="mt-2 text-sm text-[var(--dim)]">
            领域{DOMAIN_CN[domain - 1]} · {DOMAIN8[domain - 1]?.name}：{DOMAIN8[domain - 1]?.goal}
          </p>
          <div className="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-label="选择自评等级">
            {[1, 2, 3, 4, 5].map((l) => (
              <button key={l} type="button" role="radio" aria-checked={level === l}
                aria-label={`自评 L${l}`}
                onClick={() => setLevel(l)}
                className={`min-h-11 rounded-full px-4 py-2 text-sm font-black ${
                  level === l ? "bg-[var(--accent)] text-white" : "border border-[var(--border)] text-[var(--text)]"}`}>
                L{l}
              </button>
            ))}
            <span className="flex items-center text-xs leading-5 text-[var(--dim)]">
              L1 理解认知 · L2 工具应用 · L3 独立实现 · L4 系统构建 · L5 工程治理
            </span>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" className={btnCls} disabled={level === 0} onClick={() => setStep(3)}>
              生成今日任务 <ArrowRight className="h-4 w-4" aria-hidden />
            </button>
            <button type="button" className={ghostBtn} onClick={() => setStep(1)}>上一步</button>
            <button type="button" className={ghostBtn} onClick={() => finish(true)}>跳过引导</button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="mt-3">
          <p className="text-sm font-bold text-[var(--text)]">你的今日任务已按目标与自评生成（下方「今日任务」队列）：</p>
          <ul className="mt-2 space-y-1.5 text-sm leading-6 text-[var(--text)]">
            <li>① 今日节点：<span className="font-bold">{plan.node?.title ?? "全部节点已掌握"}</span>
              {plan.node ? `（领域${DOMAIN_CN[plan.node.domain - 1]} · ${plan.node.ability}）` : ""}</li>
            <li>② 今日实践：{plan.practice?.text ?? "实践已全部打卡"}</li>
            <li>③ 今日测验：3 题（错题优先，其次未答题，服务端判分）</li>
            <li className="text-[var(--dim)]">
              当前位置：全景第 {plan.currentStep} 步「{LIFECYCLE[plan.currentStep - 1]?.short}」·
              优先领域{DOMAIN_CN[plan.domain - 1]}。完成一项，队列自动推进。
            </li>
          </ul>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" className={btnCls} onClick={() => finish(false)}>
              <Check className="h-4 w-4" aria-hidden /> 完成引导，开始今日任务
            </button>
            <button type="button" className={ghostBtn}
              onClick={() => { finish(false); onNavigate("roadmap"); }}>
              先去做测验校准水平
            </button>
            <button type="button" className={ghostBtn} onClick={() => setStep(2)}>上一步</button>
          </div>
          <p className="mt-2 flex items-center gap-1.5 text-xs leading-5 text-[var(--dim)]">
            <ClipboardList className="h-4 w-4" aria-hidden />
            目标与自评保存在服务端；引导可从首页「重新打开新手引导」随时重开。
          </p>
        </div>
      )}
    </section>
  );
}
