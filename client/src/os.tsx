// 学习与工程操作系统层：引导式学习路径 / 知识图谱关系 / 案例三向追溯 /
// 间隔复习 / 进度总览对账 / Markdown 导出。全部由真实学习状态派生，初始为空；
// 关系无显式数据处只用可审计规则推导并标注来源，不编造关系。
import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api, type ApiResponse } from "./api";
import {
  ALL_NODES, CASE_FEATURES, CASE_FLOWS, CAT, DOMAIN8, DOMAIN_CN, INTEGRATED_NODES,
  LIFECYCLE, NODE_BY_ID, PRODUCT_STEP_TITLES, knowledgeLabel,
  type IntegratedNode, type MapNode,
} from "./data";
import { ITEM_INDEX, KIND_CN } from "./item-index";
import { ArrowRight, Check, GraduationCap, MapIcon, Rocket, ShieldCheck, Sparkles } from "./icons";
import { SectionHead, cardCls } from "./features";

export type LearningState = ApiResponse<typeof api, "getLearningState">;
export type PersonalState = ApiResponse<typeof api, "getPersonalState">;
export type NavView = "panorama" | "knowledge" | "projects" | "delivery" | "business" | "roadmap";

const btnCls = "inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-bold text-white disabled:opacity-50";
const ghostBtn = "inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--text)] disabled:opacity-50";
const chipCls = "inline-flex items-center gap-1 rounded-full border border-[var(--border)] px-2.5 py-1 text-xs font-semibold text-[var(--text)]";

function Bar({ value, total, color = "var(--accent)" }: { value: number; total: number; color?: string }) {
  const pct = total > 0 ? Math.min(100, Math.round((value / total) * 100)) : 0;
  return (
    <span className="flex items-center gap-2">
      <span className="h-2 min-w-16 flex-1 overflow-hidden rounded-full bg-[var(--border)]" role="progressbar"
        aria-valuenow={value} aria-valuemin={0} aria-valuemax={total}>
        <span className="block h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: color }} />
      </span>
      <span className="shrink-0 text-xs font-semibold text-[var(--dim)]">{value}/{total} · {pct}%</span>
    </span>
  );
}

// ---------------------------------------------------------------- 复习状态 hook
export function useReview() {
  const queryClient = useQueryClient();
  const query = useQuery({ queryKey: ["review"], queryFn: () => api.getReviewState({}) });
  const record = useMutation({
    mutationFn: (args: { kind: "quiz" | "node"; refId: string; result: "know" | "again" }) =>
      api.recordReview(args),
    onSuccess: (data) => {
      queryClient.setQueryData(["review"], data.review);
      queryClient.setQueryData(["learning"], data.learning);
    },
  });
  return { state: query.data ?? { items: [], intervalsDays: [1, 3, 7, 14] }, record };
}
export type ReviewApi = ReturnType<typeof useReview>;

const DAY = 24 * 60 * 60 * 1000;
function dueLabel(dueAt: number, now: number): string {
  const diff = dueAt - now;
  if (diff <= 0) return "已到期";
  const days = Math.ceil(diff / DAY);
  return days <= 1 ? "明天到期" : `${days} 天后到期`;
}

// ---------------------------------------------------------------- 引导式学习路径
export interface TodayPlan {
  domain: number;
  reasons: string[];
  node: IntegratedNode | null;
  practice: { node: MapNode; index: number; text: string } | null;
  currentStep: number; // 1-10
  currentStage: number | null;
  stepDone: boolean[];
  domainStats: { domain: number; mastered: number; total: number }[];
}

export function deriveToday(learning: LearningState, personal: PersonalState): TodayPlan {
  const mastered = new Set(learning.mastered);
  const domainStats = DOMAIN8.map((d) => {
    const nodes = INTEGRATED_NODES.filter((n) => n.domain === d.no);
    return { domain: d.no, mastered: nodes.filter((n) => mastered.has(n.key)).length, total: nodes.length };
  });
  // 诊断：自评低 + 掌握率低 + 错题关联领域 → 优先领域（依据全部明示）
  const wrongStages = new Set<number>();
  // 错题只带 quizId，stage 由题库列表在组件层补充；此处用自评与掌握率
  void wrongStages;
  const scored = domainStats.map((s) => {
    const self = personal.selfAssessments.find((a) => a.domain === s.domain)?.level ?? 0;
    const ratio = s.total ? s.mastered / s.total : 0;
    const score = ratio * 2 + (self > 0 ? self / 5 : 0.3);
    return { ...s, self, ratio, score };
  }).sort((a, b) => a.score - b.score);
  const weakest = scored[0] ?? { domain: 1, mastered: 0, total: 0, self: 0, ratio: 0, score: 0 };
  const reasons: string[] = [];
  if (weakest.self > 0) reasons.push(`领域${DOMAIN_CN[weakest.domain - 1]}自评 L${weakest.self}（八领域最低档之一）`);
  else reasons.push(`领域${DOMAIN_CN[weakest.domain - 1]}尚未自评，按掌握率最低优先`);
  reasons.push(`该领域已掌握 ${weakest.mastered}/${weakest.total} 个融入节点`);
  if (personal.quiz.wrongIds.length > 0) reasons.push(`有 ${personal.quiz.wrongIds.length} 道错题待回流复习`);
  if (learning.list.length > 0) reasons.push(`学习清单里有 ${learning.list.length} 个节点，清单优先于自动推荐`);

  const inList = learning.list
    .map((id) => INTEGRATED_NODES.find((n) => n.key === id))
    .filter((n): n is IntegratedNode => !!n && !mastered.has(n.key));
  const candidates = INTEGRATED_NODES
    .filter((n) => n.domain === weakest.domain && !mastered.has(n.key))
    .sort((a, b) =>
      (Math.min(...(a.stages.length ? a.stages : [99])) - Math.min(...(b.stages.length ? b.stages : [99])))
      || a.ability.localeCompare(b.ability)
      || a.title.localeCompare(b.title, "zh"));
  const node = inList[0] ?? candidates[0]
    ?? INTEGRATED_NODES.find((n) => !mastered.has(n.key)) ?? null;

  const checked = new Set(learning.checks.map((c) => `${c.nodeId}:${c.index}`));
  let practice: TodayPlan["practice"] = null;
  const practicePool = node ? [node.node, ...candidates.map((c) => c.node)] : ALL_NODES;
  for (const n of practicePool) {
    const idx = n.practice.findIndex((_, i) => !checked.has(`${n.id}:${i}`));
    if (idx >= 0) { practice = { node: n, index: idx, text: n.practice[idx] ?? "" }; break; }
  }

  const stepDone = LIFECYCLE.map((s) =>
    s.productSteps.every((ps) => mastered.has(`pf-step-${ps}`)));
  const currentStep = (stepDone.findIndex((d) => !d) + 1) || 10;
  let currentStage: number | null = null;
  for (let st = 0; st <= 9; st++) {
    const nodes = INTEGRATED_NODES.filter((n) => n.stages.includes(st));
    if (nodes.length && nodes.some((n) => !mastered.has(n.key))) { currentStage = st; break; }
  }
  return { domain: weakest.domain, reasons, node, practice, currentStep, currentStage, stepDone, domainStats };
}

export function TodayQueue({ learning, personal, onOpenNode, onNavigate, onToggleMark, onToggleCheck }: {
  learning: LearningState;
  personal: PersonalState;
  onOpenNode: (n: MapNode) => void;
  onNavigate: (v: NavView, q?: string) => void;
  onToggleMark: (nodeId: string, kind: "favorite" | "mastered" | "list") => void;
  onToggleCheck: (nodeId: string, index: number) => void;
}) {
  const plan = useMemo(() => deriveToday(learning, personal), [learning, personal]);
  const review = useReview();
  const questionsQ = useQuery({ queryKey: ["quiz-questions"], queryFn: () => api.listQuizQuestions({}) });
  const questions = questionsQ.data?.questions ?? [];
  const answered = new Set(personal.quiz.results.map((r) => r.quizId));
  const quizToday = [
    ...questions.filter((q) => personal.quiz.wrongIds.includes(q.id)),
    ...questions.filter((q) => !answered.has(q.id)),
  ].slice(0, 3);
  const now = Date.now();
  const dueCount = review.state.items.filter((i) => i.dueAt <= now).length
    + personal.quiz.wrongIds.filter((id) =>
      !review.state.items.some((i) => i.kind === "quiz" && i.refId === id)).length;
  const empty = learning.mastered.length === 0 && learning.list.length === 0
    && personal.selfAssessments.length === 0 && personal.quiz.answered === 0;

  return (
    <section className={`${cardCls} mt-4`} aria-label="今日任务与引导式学习路径">
      <SectionHead icon={Sparkles} title="今日任务 · 引导式学习路径"
        sub="由 L1–L5 自评、节点掌握分布与错题诊断派生；完成一项自动推进到下一项" />
      {empty && (
        <p className="mb-3 rounded-2xl bg-[var(--accent)]/8 px-4 py-3 text-sm leading-6 text-[var(--text)]">
          还没有任何学习记录，下面的队列是按「尚未自评、掌握率最低」给出的起点建议，不是你的进度。
          先到<button type="button" className="mx-1 font-bold text-[var(--accent)] underline"
            onClick={() => onNavigate("roadmap")}>知识地图做 L1–L5 自评与测验</button>
          ，队列会立刻按你的真实水平重排。
        </p>
      )}
      <div className="grid gap-3 lg:grid-cols-3">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-4">
          <p className="text-xs font-black text-[var(--accent)]">① 今日节点</p>
          {plan.node ? (
            <>
              <button type="button" onClick={() => onOpenNode(plan.node!.node)}
                className="mt-1.5 text-left text-base font-black leading-6 text-[var(--text)] underline-offset-4 hover:underline">
                {plan.node.title}
              </button>
              <p className="mt-1 text-sm leading-6 text-[var(--dim)]">{plan.node.summary}</p>
              <p className="mt-2 flex flex-wrap gap-1.5">
                <span className={chipCls}>领域{DOMAIN_CN[plan.node.domain - 1]}</span>
                <span className={chipCls}>{plan.node.ability}</span>
                {plan.node.stages.map((s) => <span key={s} className={chipCls}>Stage {s}</span>)}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button type="button" className={btnCls}
                  onClick={() => onToggleMark(plan.node!.key, "mastered")}>
                  <Check className="h-4 w-4" aria-hidden /> 标记已掌握，推进队列
                </button>
                <button type="button" className={ghostBtn} onClick={() => onOpenNode(plan.node!.node)}>
                  打开节点详情
                </button>
              </div>
            </>
          ) : (
            <p className="mt-1.5 text-sm leading-6 text-[var(--dim)]">
              全部融入节点已标记掌握。下一步建议做测验验证与案例追溯，而不是继续刷节点。
            </p>
          )}
        </div>
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-4">
          <p className="text-xs font-black text-[var(--accent)]">② 今日实践打卡</p>
          {plan.practice ? (
            <>
              <p className="mt-1.5 text-base font-black leading-6 text-[var(--text)]">{plan.practice.text}</p>
              <p className="mt-1 text-sm text-[var(--dim)]">所属节点：{plan.practice.node.title}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button type="button" className={btnCls}
                  onClick={() => onToggleCheck(plan.practice!.node.id, plan.practice!.index)}>
                  <Check className="h-4 w-4" aria-hidden /> 完成并打卡
                </button>
                <button type="button" className={ghostBtn} onClick={() => onOpenNode(plan.practice!.node)}>
                  看验收标准
                </button>
              </div>
            </>
          ) : <p className="mt-1.5 text-sm text-[var(--dim)]">实践任务已全部打卡。</p>}
          <p className="mt-3 border-t border-[var(--border)] pt-3 text-sm leading-6 text-[var(--text)]">
            间隔复习到期 <strong className="text-[#dc2626]">{dueCount}</strong> 项
            （错题与未掌握节点，1/3/7/14 天档位）
            <button type="button" className="ml-2 font-bold text-[var(--accent)] underline"
              onClick={() => onNavigate("roadmap")}>去复习队列</button>
          </p>
        </div>
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-4">
          <p className="text-xs font-black text-[var(--accent)]">③ 今日测验 3 题</p>
          {quizToday.length > 0 ? (
            <ol className="mt-1.5 space-y-2">
              {quizToday.map((q, i) => (
                <li key={q.id} className="text-sm leading-6 text-[var(--text)]">
                  <span className="font-black text-[var(--accent)]">{i + 1}.</span> {q.question}
                  <span className="block text-xs text-[var(--dim)]">
                    {personal.quiz.wrongIds.includes(q.id) ? "错题回流 · " : "未答 · "}{q.sectionLabel}
                  </span>
                </li>
              ))}
            </ol>
          ) : <p className="mt-1.5 text-sm text-[var(--dim)]">72 题已全部答对，测验队列清空。</p>}
          <button type="button" className={`${btnCls} mt-3`} onClick={() => onNavigate("roadmap")}>
            去答题（服务端判分）<ArrowRight className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </div>
      <div className="mt-3 rounded-2xl border border-[var(--border)] p-4" aria-label="当前所在位置">
        <p className="text-sm font-black text-[var(--text)]">
          你现在的位置：全景第 {plan.currentStep} 步「{LIFECYCLE[plan.currentStep - 1]?.short}」
          · 优先领域{DOMAIN_CN[plan.domain - 1]}「{DOMAIN8[plan.domain - 1]?.name}」
          {plan.currentStage !== null && <> · Stage {plan.currentStage} 尚未全部掌握</>}
        </p>
        <ol className="mt-2.5 grid grid-cols-5 gap-1.5 xl:grid-cols-10" aria-label="10 步完成度">
          {LIFECYCLE.map((s, i) => (
            <li key={s.node.id}>
              <button type="button" onClick={() => onOpenNode(s.node)}
                aria-current={plan.currentStep === i + 1 ? "step" : undefined}
                className={`min-h-11 w-full rounded-xl px-1.5 py-2 text-center text-xs font-bold ${
                  plan.stepDone[i] ? "bg-[#16a34a] text-white"
                  : plan.currentStep === i + 1 ? "bg-[var(--accent)] text-white"
                  : "bg-[var(--surface-2)] text-[var(--dim)]"}`}>
                {i + 1} {s.short}{plan.stepDone[i] ? " ✓" : ""}
              </button>
            </li>
          ))}
        </ol>
        <p className="mt-2 text-xs leading-5 text-[var(--dim)]">
          10 步完成口径：该步下钻的 19 步节点全部标记已掌握才算完成（当前步高亮，未完成不假装）。
          推荐依据：{plan.reasons.join("；")}。
        </p>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------- 知识图谱关系视图
export const REL_TYPES = ["前置", "组成", "实现", "应用", "对比", "替代", "风险"] as const;
export type RelType = (typeof REL_TYPES)[number];
const REL_COLOR: Record<RelType, string> = {
  "前置": "#1677ff", "组成": "#64748b", "实现": "#0e7490", "应用": "#16a34a",
  "对比": "#d97706", "替代": "#7c3aed", "风险": "#dc2626",
};
export interface GraphEdge {
  from: string; to: string; type: RelType; source: "显式" | "推导"; why: string;
}

const REL_NORMALIZE: Record<string, RelType> = {
  "前置依赖": "前置", "前置": "前置", "组成": "组成", "实现": "实现",
  "应用": "应用", "对比": "对比", "替代": "替代", "风险": "风险",
};

export function buildGraphEdges(): GraphEdge[] {
  const edges: GraphEdge[] = [];
  const seen = new Set<string>();
  const push = (e: GraphEdge) => {
    if (e.from === e.to) return;
    const k = `${e.from}|${e.to}|${e.type}`;
    if (seen.has(k)) return;
    seen.add(k); edges.push(e);
  };
  const byKey = new Map(INTEGRATED_NODES.map((n) => [n.key, n]));
  // 1) 显式关系：目标能确切匹配到节点标题时才连边，匹配不到不编造
  for (const n of INTEGRATED_NODES) {
    for (const r of n.node.relations ?? []) {
      const type = REL_NORMALIZE[r.type];
      if (!type || type === "组成") continue; // 组成=领域归属，由列布局表达
      const target = INTEGRATED_NODES.find((t) =>
        t.key !== n.key && (t.title === r.target
          || r.target.includes(t.title) || t.title.includes(r.target)));
      if (target) push({ from: n.key, to: target.key, type, source: "显式", why: `节点关系字段：${r.type} → ${r.target}` });
    }
  }
  // 2) 推导：共享同一真实条目 ID 的节点互为应用关联（条目索引归位可审计）
  const owners = new Map<string, string[]>();
  for (const n of INTEGRATED_NODES) {
    for (const id of n.knowledge) {
      const arr = owners.get(id) ?? []; arr.push(n.key); owners.set(id, arr);
    }
  }
  for (const [id, keys] of owners) {
    for (let i = 0; i + 1 < keys.length && i < 3; i++) {
      const a = keys[i]; const b = keys[i + 1];
      if (a && b) push({ from: a, to: b, type: "应用", source: "推导", why: `推导：共享条目 ${knowledgeLabel(id)}（431 索引归位）` });
    }
  }
  // 3) 推导：Stage 顺序前置（stage-N 代表节点链）
  for (let st = 0; st < 9; st++) {
    const a = byKey.get(`stage-${st}`); const b = byKey.get(`stage-${st + 1}`);
    if (a && b) push({ from: a.key, to: b.key, type: "前置", source: "推导", why: `推导：Stage ${st} → Stage ${st + 1} 学习路径顺序` });
  }
  // 4) 推导：19 步顺序前置
  const stepNodes = INTEGRATED_NODES
    .filter((n) => n.key.startsWith("pf-step-"))
    .map((n) => ({ n, no: Number((n.sourceTags[0] ?? "").match(/19步·(\d+)/)?.[1] ?? 0) }))
    .sort((a, b) => a.no - b.no);
  for (let i = 0; i + 1 < stepNodes.length; i++) {
    const a = stepNodes[i]; const b = stepNodes[i + 1];
    if (a && b) push({ from: a.n.key, to: b.n.key, type: "前置", source: "推导", why: `推导：产品生产 19 步顺序（${a.no} → ${b.no}）` });
  }
  // 5) 推导：工具节点实现其方法（标题含工具、形态=工具 → 同领域方法节点）
  for (const n of INTEGRATED_NODES.filter((x) => x.form === "工具")) {
    const method = INTEGRATED_NODES.find((t) =>
      t.domain === n.domain && t.form === "方法" && t.key !== n.key);
    if (method) push({ from: n.key, to: method.key, type: "实现", source: "推导", why: "推导：工具挂方法节点（融合规则，工具库只作检索索引）" });
  }
  // 6) 对比/替代/风险补边：依据均为体系内已有对比内容（对照卡 CONTRASTS、
  //    部署对比表、领域 outcome/边界、排错与场景节点），逐条标注依据，不凭空造关系。
  const curated: GraphEdge[] = [
    // 对比
    { from: "tool-cat-5", to: "tool-cat-11", type: "对比", source: "显式", why: "体系内对比：BaaS/托管 vs 独立云服务器（对照卡「托管部署 vs 自主云基础设施」+ 开发交付对比表）" },
    { from: "tool-cat-6", to: "stage-6", type: "对比", source: "显式", why: "体系内对比：静态托管/平台部署 vs 自管服务器+反向代理（部署对比表）" },
    { from: "pf-step-data-api", to: "stage-3-d3", type: "对比", source: "显式", why: "体系内对比：API 架构模块的 REST vs RPC vs GraphQL 接口契约取舍（领域三模块）" },
    { from: "stage-8-d5", to: "stage-8", type: "对比", source: "显式", why: "体系内对比：用 AI 开发软件（领域五）≠ 开发含 AI 的产品（领域六）（对照卡）" },
    { from: "tool-cat-1", to: "tool-cat-2", type: "对比", source: "显式", why: "体系内对比：AI 编辑器 vs CLI 智能体的工具形态与工作流差异（工具 13 类）" },
    { from: "gap-async-queue-boundary", to: "gap-parse-eval-set", type: "对比", source: "显式", why: "体系内对比：AI 结构化抽取 vs 确定性规则解析的适用边界（缺口补写节点）" },
    { from: "pf-step-tech", to: "stage-3-d3", type: "对比", source: "显式", why: "体系内对比：单体架构 vs 微服务的选型判断（领域三 outcome：判断单体 vs 微服务、避免过度设计）" },
    // 替代
    { from: "tool-cat-0", to: "pf-step-mvp", type: "替代", source: "显式", why: "体系内替代路径：零代码建站验证后迁移到代码 MVP（d3-k2 零代码/低代码与产品规划）" },
    { from: "tool-cat-5", to: "stage-6", type: "替代", source: "显式", why: "体系内替代路径：BaaS 退出路径迁移到自管部署（选型纪律：记录替代方案与退出路径）" },
    { from: "gap-goods-customer", to: "stage-4-d6", type: "替代", source: "显式", why: "体系内替代路径：商品名规则/模糊匹配量级不足时升级向量检索（缺口补写节点）" },
    { from: "tpl-1-node", to: "governance-six", type: "替代", source: "显式", why: "体系内替代路径：纯 Prompt 迭代升级为规格驱动开发（gh-k-spec-three Spec 三选一）" },
    { from: "pf-step-launch", to: "tool-cat-6", type: "替代", source: "显式", why: "体系内替代路径：自管发布与托管发布互为替代部署模式（领域八两种部署模式）" },
    // 风险
    { from: "pf-step-payment", to: "tr-6-node", type: "风险", source: "显式", why: "体系内风险：支付回调不验签/不幂等（排错节点 tr-6 + d6-k5）" },
    { from: "stage-8", to: "sc-cost-node", type: "风险", source: "显式", why: "体系内风险：AI 调用不限额导致成本失控（场景 sc-cost + d9-k4/k5）" },
    { from: "pf-step-launch", to: "pf-tr-no-traffic-node", type: "风险", source: "显式", why: "体系内风险：上线后没流量（排错节点 pf-tr-no-traffic）" },
    { from: "biz-sys-payment", to: "pf-tr-refund-node", type: "风险", source: "显式", why: "体系内风险：退款纠纷与权益回收（排错节点 pf-tr-refund-dispute）" },
    { from: "stage-3", to: "tr-10-node", type: "风险", source: "显式", why: "体系内风险：只验登录不验归属的越权（排错节点 tr-10 + d6-k3）" },
    { from: "auto-content-node", to: "content-governance", type: "风险", source: "显式", why: "体系内风险：AI 内容编造数据对外发布（自动化边界 + 内容治理）" },
    { from: "pf-step-build", to: "stage-7", type: "风险", source: "显式", why: "体系内风险：AI 自生成、自测试、自判断的自证循环（领域七独立验证原则）" },
    { from: "gap-oauth-sms-cdn", to: "tr-10-node", type: "风险", source: "显式", why: "体系内风险：token 泄露/回调劫持导致越权（缺口补写节点错误字段）" },
  ];
  for (const e of curated) {
    if (byKey.has(e.from) && byKey.has(e.to)) push(e);
  }
  return edges;
}

export function GraphView({ learning, onOpenNode }: {
  learning: LearningState;
  onOpenNode: (n: MapNode) => void;
}) {
  const edges = useMemo(buildGraphEdges, []);
  const [focusDomain, setFocusDomain] = useState(0); // 0=全部
  const [relFilter, setRelFilter] = useState<string>("全部");
  const [selectedKey, setSelectedKey] = useState<string>(
    INTEGRATED_NODES.find((n) => n.domain === 5)?.key ?? INTEGRATED_NODES[0]?.key ?? "");
  const mastered = new Set(learning.mastered);
  const byKey = useMemo(() => new Map(INTEGRATED_NODES.map((n) => [n.key, n])), []);
  const selected = byKey.get(selectedKey) ?? INTEGRATED_NODES[0];
  const relEdges = edges.filter((e) => relFilter === "全部" || e.type === relFilter);
  const neighborKeys = new Set<string>();
  for (const e of relEdges) {
    if (e.from === selectedKey) neighborKeys.add(e.to);
    if (e.to === selectedKey) neighborKeys.add(e.from);
  }
  const visible = INTEGRATED_NODES.filter((n) =>
    focusDomain === 0 || n.domain === focusDomain || neighborKeys.has(n.key) || n.key === selectedKey);
  const visibleKeys = new Set(visible.map((n) => n.key));
  const shownEdges = relEdges.filter((e) => visibleKeys.has(e.from) && visibleKeys.has(e.to));

  // 布局：8 列=八大领域（组成关系），列内按 Stage/能力排序
  const colW = 152; const rowH = 30; const top = 44;
  const pos = new Map<string, { x: number; y: number }>();
  let maxRows = 0;
  for (const d of DOMAIN8) {
    const col = visible.filter((n) => n.domain === d.no)
      .sort((a, b) => a.ability.localeCompare(b.ability) || a.title.localeCompare(b.title, "zh"));
    maxRows = Math.max(maxRows, col.length);
    col.forEach((n, i) => pos.set(n.key, { x: (d.no - 1) * colW + colW / 2, y: top + i * rowH }));
  }
  const width = colW * 8; const height = top + Math.max(maxRows, 1) * rowH + 16;
  const counts = REL_TYPES.map((t) => ({
    type: t,
    explicit: edges.filter((e) => e.type === t && e.source === "显式").length,
    derived: edges.filter((e) => e.type === t && e.source === "推导").length,
  }));
  const selEdges = edges.filter((e) => e.from === selectedKey || e.to === selectedKey);

  return (
    <section className={`${cardCls} mt-4`} aria-label="知识图谱关系视图">
      <SectionHead icon={MapIcon} title="知识图谱 · 七类关系"
        sub="列=八大领域（组成关系）；点击节点高亮上下游；显式关系来自节点字段，推导关系标注规则，不编造" />
      <div className="flex flex-wrap gap-2" role="group" aria-label="按领域聚焦">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((d) => (
          <button key={d} type="button" aria-pressed={focusDomain === d}
            onClick={() => setFocusDomain(d)}
            className={`min-h-11 rounded-full px-3.5 py-2 text-sm font-semibold ${
              focusDomain === d ? "bg-[var(--accent)] text-white" : "border border-[var(--border)] text-[var(--text)]"}`}>
            {d === 0 ? "全部领域" : `领域${DOMAIN_CN[d - 1]}`}
          </button>
        ))}
      </div>
      <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="按关系类型筛选">
        {["全部", ...REL_TYPES].map((t) => {
          const c = counts.find((x) => x.type === t);
          return (
            <button key={t} type="button" aria-pressed={relFilter === t}
              onClick={() => setRelFilter(t)}
              className={`min-h-11 rounded-full px-3.5 py-2 text-sm font-semibold ${
                relFilter === t ? "bg-[var(--text)] text-[var(--surface)]" : "border border-[var(--border)] text-[var(--text)]"}`}>
              {t !== "全部" && <span className="mr-1.5 inline-block h-2.5 w-2.5 rounded-full align-middle"
                style={{ backgroundColor: REL_COLOR[t as RelType] }} aria-hidden />}
              {t}{c ? `（显式 ${c.explicit} · 推导 ${c.derived}）` : ""}
            </button>
          );
        })}
      </div>
      <p className="mt-2 text-xs leading-5 text-[var(--dim)]">
        当前显示 {visible.length} 个节点、{shownEdges.length} 条边。
        对比/替代/风险已按体系内已有对比内容补边（对照卡、部署对比表、领域边界、排错/场景节点），每条标注依据；
        无依据的关系仍不编造。已掌握节点为绿色实心。
      </p>
      <div className="mt-3 overflow-x-auto rounded-2xl border border-[var(--border)] bg-[var(--surface-2)]">
        <svg viewBox={`0 0 ${width} ${height}`} className="block h-auto min-w-[900px] w-full"
          role="img" aria-label={`知识图谱：${visible.length} 个节点按八大领域分列，选中 ${selected?.title ?? ""}`}>
          {DOMAIN8.map((d) => (
            <g key={d.no}>
              <text x={(d.no - 1) * colW + colW / 2} y={20} textAnchor="middle"
                fontSize="13" fontWeight="800" fill={CAT[d.cat].color}>
                领域{DOMAIN_CN[d.no - 1]}
              </text>
              <text x={(d.no - 1) * colW + colW / 2} y={36} textAnchor="middle"
                fontSize="10" fill="var(--dim)">{d.name.slice(0, 10)}</text>
              <line x1={(d.no - 1) * colW} y1={top - 6} x2={(d.no - 1) * colW} y2={height - 8}
                stroke="var(--border)" strokeWidth="1" />
            </g>
          ))}
          {shownEdges.map((e, i) => {
            const a = pos.get(e.from); const b = pos.get(e.to);
            if (!a || !b) return null;
            const hot = e.from === selectedKey || e.to === selectedKey;
            return (
              <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y}
                stroke={REL_COLOR[e.type]} strokeWidth={hot ? 2.4 : 1}
                strokeOpacity={hot ? 0.95 : 0.22}
                strokeDasharray={e.source === "推导" ? "4 3" : undefined} />
            );
          })}
          {visible.map((n) => {
            const p = pos.get(n.key);
            if (!p) return null;
            const isSel = n.key === selectedKey;
            const isNb = neighborKeys.has(n.key);
            const dimmed = !isSel && !isNb && neighborKeys.size > 0;
            return (
              <g key={n.key} opacity={dimmed ? 0.35 : 1}>
                <circle cx={p.x} cy={p.y} r={isSel ? 9 : 6.5}
                  fill={mastered.has(n.key) ? "#16a34a" : "var(--surface)"}
                  stroke={isSel ? "var(--accent)" : CAT[DOMAIN8[n.domain - 1]?.cat ?? "product"].color}
                  strokeWidth={isSel ? 3 : 2} />
                <text x={p.x + 11} y={p.y + 4} fontSize="10.5"
                  fontWeight={isSel ? 800 : 500} fill="var(--text)">
                  {n.title.length > 11 ? `${n.title.slice(0, 11)}…` : n.title}
                </text>
                <circle cx={p.x} cy={p.y} r={15} fill="transparent" className="cursor-pointer"
                  onClick={() => setSelectedKey(n.key)}>
                  <title>{n.title}（领域{DOMAIN_CN[n.domain - 1]} · {n.ability}）</title>
                </circle>
              </g>
            );
          })}
        </svg>
      </div>
      {selected && (
        <div className="mt-3 grid gap-3 lg:grid-cols-[1fr_1.4fr]">
          <div className="rounded-2xl bg-[var(--surface-2)] p-4">
            <p className="text-xs font-black text-[var(--accent)]">选中节点</p>
            <p className="mt-1 text-base font-black text-[var(--text)]">{selected.title}</p>
            <p className="mt-1 text-sm leading-6 text-[var(--dim)]">{selected.summary}</p>
            <p className="mt-2 flex flex-wrap gap-1.5">
              <span className={chipCls}>领域{DOMAIN_CN[selected.domain - 1]} · {DOMAIN8[selected.domain - 1]?.name}</span>
              <span className={chipCls}>{selected.form} · {selected.ability}</span>
              {mastered.has(selected.key) && <span className={chipCls}>已掌握</span>}
            </p>
            <button type="button" className={`${btnCls} mt-3`} onClick={() => onOpenNode(selected.node)}>
              打开节点详情 <ArrowRight className="h-4 w-4" aria-hidden />
            </button>
            <label className="mt-3 flex min-h-11 items-center gap-2 text-sm">
              <span className="shrink-0 font-semibold text-[var(--dim)]">键盘选节点</span>
              <select aria-label="选择图谱节点" value={selectedKey}
                onChange={(e) => setSelectedKey(e.target.value)}
                className="min-h-11 min-w-0 flex-1 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 text-sm text-[var(--text)]">
                {INTEGRATED_NODES.map((n) => (
                  <option key={n.key} value={n.key}>领域{DOMAIN_CN[n.domain - 1]} · {n.title}</option>
                ))}
              </select>
            </label>
          </div>
          <div className="rounded-2xl bg-[var(--surface-2)] p-4">
            <p className="text-xs font-black text-[var(--accent)]">
              上下游关系 {selEdges.length} 条（上游=指向它，下游=它指向）
            </p>
            {selEdges.length === 0 && (
              <p className="mt-2 text-sm leading-6 text-[var(--dim)]">
                该节点暂无可确证的显式关系，也没有共享条目/顺序推导边。它仍按主归属领域（组成关系）在列中定位。
              </p>
            )}
            <ul className="mt-2 max-h-72 space-y-1.5 overflow-y-auto">
              {selEdges.map((e, i) => {
                const otherKey = e.from === selectedKey ? e.to : e.from;
                const other = byKey.get(otherKey);
                if (!other) return null;
                return (
                  <li key={i}>
                    <button type="button" onClick={() => setSelectedKey(otherKey)}
                      className="flex min-h-11 w-full flex-wrap items-center gap-x-2 gap-y-1 rounded-xl bg-[var(--surface)] px-3 py-2 text-left text-sm">
                      <span className="rounded-full px-2 py-0.5 text-[11px] font-black text-white"
                        style={{ backgroundColor: REL_COLOR[e.type] }}>{e.type}</span>
                      <span className="font-bold text-[var(--text)]">
                        {e.from === selectedKey ? "下游 → " : "上游 ← "}{other.title}
                      </span>
                      <span className="text-xs text-[var(--dim)]">{e.source} · {e.why}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}

// ---------------------------------------------------------------- 案例三向追溯
const ITEM_BY_ID = new Map(ITEM_INDEX.map((r) => [r[0], r]));
function idsFromAnchor(anchor: string): string[] {
  return [...new Set(anchor.match(/[a-z][a-z0-9]*(?:-[a-z0-9]+)+/g) ?? [])];
}
const FLOW_KIND_DOMAIN: Record<string, { domains: number[]; why: string }> = {
  "用户": { domains: [2], why: "推导：用户动作对应产品定义与需求（领域二）" },
  "前端": { domains: [4, 3], why: "推导：前端实现（领域四）+ 前端架构（领域三）" },
  "API": { domains: [3, 4], why: "推导：API 契约（领域三）+ 接口实现（领域四）" },
  "后端": { domains: [4, 7], why: "推导：后端实现（领域四）+ 失败设计与安全（领域七）" },
  "数据": { domains: [3, 4], why: "推导：数据架构（领域三）+ 数据访问（领域四）" },
  "外部": { domains: [6, 8], why: "推导：模型/第三方能力（领域六）+ 交付运营（领域八）" },
  "Worker": { domains: [4, 6], why: "推导：后台任务（领域四）+ AI 工作流（领域六）" },
};
const FEATURE_FLOW: Record<string, string> = {
  "用户注册与登录": "flow-login", "用户工作台": "flow-login",
  "订单管理": "flow-create", "微信群接龙文本导入": "flow-import",
  "文件上传": "flow-import", "AI 订单识别与结构化解析": "flow-import",
  "订单数据校验": "flow-create", "自动计算订单金额": "flow-create",
  "未付款订单识别": "flow-create", "订单状态管理": "flow-create",
  "经营数据统计": "flow-report", "经营报表": "flow-report",
  "支付和订阅": "flow-payment", "多用户数据隔离": "flow-login",
  "系统管理与后台任务": "flow-import", "用户通知": "flow-payment",
};

function TraceKnowledge({ ids, onOpenNode, onNavigate }: {
  ids: string[];
  onOpenNode: (n: MapNode) => void;
  onNavigate: (v: NavView, q?: string) => void;
}) {
  if (ids.length === 0) {
    return <p className="text-sm leading-6 text-[var(--dim)]">
      无确证条目 ID——这是明确缺口（待补充），不拿相近条目冒充。
    </p>;
  }
  return (
    <ul className="space-y-1.5">
      {ids.map((id) => {
        const row = ITEM_BY_ID.get(id);
        const owner = INTEGRATED_NODES.find((n) => n.knowledge.includes(id));
        return (
          <li key={id} className="rounded-xl bg-[var(--surface)] px-3 py-2.5">
            <p className="text-sm font-bold text-[var(--text)]">{knowledgeLabel(id)}</p>
            <p className="mt-0.5 text-xs leading-5 text-[var(--dim)]">
              {row
                ? <>431 索引：{KIND_CN[row[2]]} · {row[3]} · 主归属领域{DOMAIN_CN[row[5] - 1]} · {row[6]}（{row[9]}）</>
                : "不在 431 索引中（承接/蓝图 ID），以节点锚为准"}
              {owner && <> · 承载节点「{owner.title}」（领域{DOMAIN_CN[owner.domain - 1]}）</>}
            </p>
            <span className="mt-1.5 flex flex-wrap gap-1.5">
              {owner && (
                <button type="button" className="min-h-9 rounded-full border border-[var(--border)] px-3 py-1 text-xs font-bold text-[var(--text)]"
                  onClick={() => onOpenNode(owner.node)}>打开承载节点</button>
              )}
              <button type="button" className="min-h-9 rounded-full border border-[var(--border)] px-3 py-1 text-xs font-bold text-[var(--text)]"
                onClick={() => onNavigate("roadmap", id)}>在 431 索引中查</button>
            </span>
          </li>
        );
      })}
    </ul>
  );
}

export function CaseTrace({ onOpenNode, onNavigate }: {
  onOpenNode: (n: MapNode) => void;
  onNavigate: (v: NavView, q?: string) => void;
}) {
  const [mode, setMode] = useState<"feature" | "flow">("feature");
  const [featureName, setFeatureName] = useState(CASE_FEATURES[5]?.name ?? "");
  const [flowId, setFlowId] = useState(CASE_FLOWS[1]?.id ?? "");
  const [stepIdx, setStepIdx] = useState(0);
  const feature = CASE_FEATURES.find((f) => f.name === featureName) ?? CASE_FEATURES[0];
  const flow = CASE_FLOWS.find((f) => f.id === flowId) ?? CASE_FLOWS[0];
  const step = flow?.steps[Math.min(stepIdx, (flow?.steps.length ?? 1) - 1)];
  const featureIds = feature ? idsFromAnchor(feature.anchor) : [];
  const featureFlow = feature ? CASE_FLOWS.find((f) => f.id === FEATURE_FLOW[feature.name]) : undefined;
  const domainsOf = (ids: string[]) => [...new Set(ids.flatMap((id) => {
    const row = ITEM_BY_ID.get(id);
    const owner = INTEGRATED_NODES.find((n) => n.knowledge.includes(id));
    return [row?.[5], owner?.domain].filter((d): d is number => typeof d === "number");
  }))].sort();

  return (
    <section className={`${cardCls} mt-4`} aria-label="案例三向追溯">
      <SectionHead icon={ShieldCheck} title="案例追溯 · 案例 → 知识 → 证据"
        sub="18 功能与五业务流每一步反查：用了哪些领域知识、对应哪些 431 条目、验收证据是什么（演练口径）" />
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="追溯模式">
        {([["feature", "按 18 功能追溯"], ["flow", "按业务流步骤追溯"]] as const).map(([m, label]) => (
          <button key={m} type="button" role="tab" aria-selected={mode === m}
            onClick={() => setMode(m)}
            className={`min-h-11 rounded-full px-4 py-2 text-sm font-bold ${
              mode === m ? "bg-[var(--accent)] text-white" : "border border-[var(--border)] text-[var(--text)]"}`}>
            {label}
          </button>
        ))}
      </div>
      {mode === "feature" && feature && (
        <>
          <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="选择案例功能">
            {CASE_FEATURES.map((f) => (
              <button key={f.name} type="button" aria-pressed={featureName === f.name}
                onClick={() => setFeatureName(f.name)}
                className={`min-h-11 rounded-full px-3 py-1.5 text-xs font-bold ${
                  featureName === f.name ? "bg-[var(--accent)] text-white" : "border border-[var(--border)] text-[var(--text)]"}`}>
                {f.name}
              </button>
            ))}
          </div>
          <div className="mt-3 grid gap-3 lg:grid-cols-3">
            <div className="rounded-2xl bg-[var(--surface-2)] p-4">
              <p className="text-xs font-black text-[var(--accent)]">① 案例（演练）</p>
              <p className="mt-1.5 text-base font-black text-[var(--text)]">{feature.name}</p>
              <p className="mt-1 text-sm leading-6 text-[var(--dim)]">
                状态：{feature.status}。知识锚：<span className="font-mono2">{feature.anchor}</span>
              </p>
              <p className="mt-2 flex flex-wrap gap-1.5">
                {domainsOf(featureIds).map((d) => (
                  <span key={d} className={chipCls}>领域{DOMAIN_CN[d - 1]} · {DOMAIN8[d - 1]?.name}</span>
                ))}
                {domainsOf(featureIds).length === 0 && <span className={chipCls}>领域归属待补充</span>}
              </p>
              {featureFlow && (
                <p className="mt-2 text-sm leading-6 text-[var(--dim)]">
                  所属业务流：{featureFlow.title}（{featureFlow.subtitle}）
                </p>
              )}
            </div>
            <div className="rounded-2xl bg-[var(--surface-2)] p-4">
              <p className="text-xs font-black text-[var(--accent)]">② 对应 431 条目与承载节点</p>
              <div className="mt-2">
                <TraceKnowledge ids={featureIds} onOpenNode={onOpenNode} onNavigate={onNavigate} />
              </div>
            </div>
            <div className="rounded-2xl bg-[var(--surface-2)] p-4">
              <p className="text-xs font-black text-[var(--accent)]">③ 验收证据（设计口径）</p>
              {featureFlow ? (
                <ul className="mt-2 space-y-1.5 text-sm leading-6 text-[var(--text)]">
                  {featureFlow.acceptance.map((a) => (
                    <li key={a} className="flex gap-1.5">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#16a34a]" aria-hidden />{a}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-sm leading-6 text-[var(--dim)]">
                  该功能为{feature.status}，尚无业务流验收设计——证据缺口如实标注，先补设计再谈验收。
                </p>
              )}
              <p className="mt-2 text-xs leading-5 text-[var(--dim)]">
                证据口径：演练案例的验收标准设计，不是已运行系统的实测结果；状态最高「已设计（演练）」。
              </p>
            </div>
          </div>
        </>
      )}
      {mode === "flow" && flow && step && (
        <>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="选择业务流">
            {CASE_FLOWS.map((f) => (
              <button key={f.id} type="button" aria-pressed={flowId === f.id}
                onClick={() => { setFlowId(f.id); setStepIdx(0); }}
                className={`min-h-11 rounded-full px-4 py-2 text-sm font-bold ${
                  flowId === f.id ? "bg-[var(--accent)] text-white" : "border border-[var(--border)] text-[var(--text)]"}`}>
                {f.title}
              </button>
            ))}
          </div>
          <ol className="mt-3 flex flex-wrap gap-1.5" aria-label={`${flow.title}步骤`}>
            {flow.steps.map((s, i) => (
              <li key={i}>
                <button type="button" aria-pressed={stepIdx === i} onClick={() => setStepIdx(i)}
                  className={`min-h-11 rounded-full px-3 py-1.5 text-xs font-bold ${
                    stepIdx === i ? "bg-[var(--text)] text-[var(--surface)]" : "border border-[var(--border)] text-[var(--text)]"}`}>
                  {i + 1}. {s.title}
                </button>
              </li>
            ))}
          </ol>
          <div className="mt-3 grid gap-3 lg:grid-cols-3">
            <div className="rounded-2xl bg-[var(--surface-2)] p-4">
              <p className="text-xs font-black text-[var(--accent)]">① 案例步骤（演练）</p>
              <p className="mt-1.5 text-base font-black text-[var(--text)]">
                {flow.title} · 第 {stepIdx + 1} 步「{step.title}」
              </p>
              <p className="mt-1 text-sm leading-6 text-[var(--dim)]">{step.detail}（{step.kind}）</p>
              <p className="mt-2 flex flex-wrap gap-1.5">
                {(FLOW_KIND_DOMAIN[step.kind]?.domains ?? []).map((d) => (
                  <span key={d} className={chipCls}>领域{DOMAIN_CN[d - 1]} · {DOMAIN8[d - 1]?.name}</span>
                ))}
              </p>
              <p className="mt-2 text-xs leading-5 text-[var(--dim)]">{FLOW_KIND_DOMAIN[step.kind]?.why}</p>
            </div>
            <div className="rounded-2xl bg-[var(--surface-2)] p-4">
              <p className="text-xs font-black text-[var(--accent)]">② 本流对应 431 条目</p>
              <div className="mt-2">
                <TraceKnowledge ids={flow.knowledge} onOpenNode={onOpenNode} onNavigate={onNavigate} />
              </div>
            </div>
            <div className="rounded-2xl bg-[var(--surface-2)] p-4">
              <p className="text-xs font-black text-[var(--accent)]">③ 验收证据与错误处理</p>
              <ul className="mt-2 space-y-1.5 text-sm leading-6 text-[var(--text)]">
                {flow.acceptance.map((a) => (
                  <li key={a} className="flex gap-1.5">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#16a34a]" aria-hidden />{a}
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-xs font-black text-[var(--dim)]">错误处理设计</p>
              <ul className="mt-1 space-y-1 text-sm leading-6 text-[var(--dim)]">
                {flow.errors.map((e) => <li key={e}>· {e}</li>)}
              </ul>
            </div>
          </div>
        </>
      )}
    </section>
  );
}

// ---------------------------------------------------------------- 间隔复习队列
export function ReviewSection({ learning, personal, onOpenNode, onNavigate }: {
  learning: LearningState;
  personal: PersonalState;
  onOpenNode: (n: MapNode) => void;
  onNavigate: (v: NavView, q?: string) => void;
}) {
  const review = useReview();
  const questionsQ = useQuery({ queryKey: ["quiz-questions"], queryFn: () => api.listQuizQuestions({}) });
  const questions = questionsQ.data?.questions ?? [];
  const now = Date.now();
  const byRef = new Map(review.state.items.map((i) => [`${i.kind}:${i.refId}`, i]));
  const mastered = new Set(learning.mastered);

  interface DueItem {
    kind: "quiz" | "node"; refId: string; title: string; sub: string;
    stage: number | null; dueAt: number | null; node?: MapNode;
  }
  const candidates: DueItem[] = [];
  for (const id of personal.quiz.wrongIds) {
    const q = questions.find((x) => x.id === id);
    const r = byRef.get(`quiz:${id}`);
    candidates.push({
      kind: "quiz", refId: id,
      title: q?.question ?? id,
      sub: `错题 · ${q?.sectionLabel ?? "测验"}`,
      stage: r?.stage ?? null, dueAt: r?.dueAt ?? null,
    });
  }
  const nodeIds = [...new Set([...learning.list, ...learning.favorites])]
    .filter((id) => !mastered.has(id));
  for (const id of nodeIds) {
    const n = NODE_BY_ID.get(id);
    if (!n) continue;
    const r = byRef.get(`node:${id}`);
    candidates.push({
      kind: "node", refId: id, title: n.title,
      sub: `未掌握节点 · ${n.stageLabel}`,
      stage: r?.stage ?? null, dueAt: r?.dueAt ?? null, node: n,
    });
  }
  // 已有复习记录但不在候选中的（已掌握节点/已答对题）继续按档位到期提醒
  for (const r of review.state.items) {
    if (candidates.some((c) => c.kind === r.kind && c.refId === r.refId)) continue;
    if (r.kind === "quiz") {
      const q = questions.find((x) => x.id === r.refId);
      candidates.push({
        kind: "quiz", refId: r.refId, title: q?.question ?? r.refId,
        sub: `测验复习 · ${q?.sectionLabel ?? ""}`, stage: r.stage, dueAt: r.dueAt,
      });
    } else {
      const n = NODE_BY_ID.get(r.refId);
      if (n) candidates.push({
        kind: "node", refId: r.refId, title: n.title,
        sub: `节点复习 · ${n.stageLabel}`, stage: r.stage, dueAt: r.dueAt, node: n,
      });
    }
  }
  const due = candidates.filter((c) => c.dueAt === null || c.dueAt <= now);
  const upcoming = candidates.filter((c) => c.dueAt !== null && c.dueAt > now)
    .sort((a, b) => (a.dueAt ?? 0) - (b.dueAt ?? 0));

  const renderItem = (c: DueItem) => (
    <li key={`${c.kind}:${c.refId}`}
      className="flex flex-wrap items-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] px-4 py-3">
      <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-black text-white ${
        c.kind === "quiz" ? "bg-[#dc2626]" : "bg-[var(--accent)]"}`}>
        {c.kind === "quiz" ? "错题" : "节点"}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-bold leading-6 text-[var(--text)]">{c.title}</span>
        <span className="block text-xs text-[var(--dim)]">
          {c.sub} · {c.stage === null
            ? "尚未进入档位，首次复习后按 1 天档排期"
            : `第 ${c.stage + 1} 档（间隔 ${review.state.intervalsDays[c.stage] ?? 1} 天）· ${c.dueAt ? dueLabel(c.dueAt, now) : ""}`}
        </span>
      </span>
      {c.node && (
        <button type="button" className={ghostBtn} onClick={() => onOpenNode(c.node!)}>打开节点</button>
      )}
      {c.kind === "quiz" && (
        <button type="button" className={ghostBtn} onClick={() => onNavigate("roadmap")}>去重答</button>
      )}
      <button type="button" className={btnCls} disabled={review.record.isPending}
        onClick={() => review.record.mutate({ kind: c.kind, refId: c.refId, result: "know" })}>
        记得，推进档位
      </button>
      <button type="button" className={ghostBtn} disabled={review.record.isPending}
        onClick={() => review.record.mutate({ kind: c.kind, refId: c.refId, result: "again" })}>
        忘了，明天再来
      </button>
    </li>
  );

  return (
    <section className={`${cardCls} mt-4`} aria-label="间隔复习队列">
      <SectionHead icon={GraduationCap} title="间隔复习 · 1/3/7/14 天"
        sub="错题与未掌握节点（学习清单/收藏）自动入队；记得推进一档、忘了回 1 天档；节点推进到 7 天档回写已掌握，忘了取消已掌握" />
      {candidates.length === 0 ? (
        <p className="rounded-2xl bg-[var(--surface-2)] px-4 py-3 text-sm leading-6 text-[var(--dim)]">
          复习队列为空——这是初始真实状态。答错一道测验题，或把节点加入学习清单/收藏后未掌握，它会自动进入这里；
          首页「今日任务」会显示到期数量。
        </p>
      ) : (
        <>
          <p className="text-sm font-bold text-[var(--text)]" aria-live="polite">
            今日到期 {due.length} 项 · 未到期 {upcoming.length} 项
          </p>
          {due.length > 0
            ? <ul className="mt-2 space-y-2">{due.map(renderItem)}</ul>
            : <p className="mt-2 text-sm text-[var(--dim)]">今天没有到期项，按档位等待即可，不要提前刷。</p>}
          {upcoming.length > 0 && (
            <details className="mt-3">
              <summary className="min-h-11 cursor-pointer py-2 text-sm font-bold text-[var(--text)]">
                查看未到期 {upcoming.length} 项
              </summary>
              <ul className="space-y-2">{upcoming.map(renderItem)}</ul>
            </details>
          )}
        </>
      )}
      {review.record.isError && (
        <p className="mt-2 text-sm font-semibold text-[#dc2626]">复习结果保存失败，请重试。</p>
      )}
    </section>
  );
}

// ---------------------------------------------------------------- 进度总览与口径对账
export function ProgressOverview({ learning, personal, onNavigate }: {
  learning: LearningState;
  personal: PersonalState;
  onNavigate: (v: NavView, q?: string) => void;
}) {
  const fillsQ = useQuery({ queryKey: ["template-fills"], queryFn: () => api.getTemplateFills({}) });
  const workspaceQ = useQuery({ queryKey: ["workspace"], queryFn: () => api.listWorkspace({}) });
  const plan = useMemo(() => deriveToday(learning, personal), [learning, personal]);
  const mastered = new Set(learning.mastered);
  const fillCount = Object.values(fillsQ.data?.fills ?? {})
    .filter((v) => Object.values(v).some((x) => x.trim())).length;
  const workspaceCount = workspaceQ.data?.records.length ?? 0;
  const accuracy = personal.quiz.answered > 0
    ? Math.round((personal.quiz.correct / personal.quiz.answered) * 100) : null;

  const pfMastered = INTEGRATED_NODES.filter((n) => n.key.startsWith("pf-step-") && mastered.has(n.key)).length;
  const stageMastered = INTEGRATED_NODES.filter((n) => n.key.startsWith("stage-") && mastered.has(n.key)).length;
  const stageTotal = INTEGRATED_NODES.filter((n) => n.key.startsWith("stage-")).length;
  const bizMastered = INTEGRATED_NODES.filter((n) => n.sourceTags.join(" ").includes("十系统") && mastered.has(n.key)).length;
  const bizTotal = INTEGRATED_NODES.filter((n) => n.sourceTags.join(" ").includes("十系统")).length;
  const socialMastered = INTEGRATED_NODES.filter((n) => n.sourceTags.join(" ").includes("通识") && mastered.has(n.key)).length;
  const socialTotal = INTEGRATED_NODES.filter((n) => n.sourceTags.join(" ").includes("通识")).length;

  const denominators: { label: string; denom: number; measurable: string; note: string }[] = [
    { label: "阶段清单与关口", denom: 162, measurable: `Stage 溶解节点已掌握 ${stageMastered}/${stageTotal} · 实践打卡 ${learning.checks.length} 项`,
      note: "162 是原体系逐项清单口径；本应用以节点掌握+打卡为可测代理，不把代理数冒充 162 的完成数" },
    { label: "产品打卡（19 步 × 4）", denom: 76, measurable: `19 步节点已掌握 ${pfMastered}/19`,
      note: "每步 4 项打卡在 SOP 清单中呈现；节点掌握是步级代理，逐项打卡以抽屉清单为准" },
    { label: "出海经营（十系统 × 6）", denom: 60, measurable: `十系统节点已掌握 ${bizMastered}/${bizTotal} · 工作台记录 ${workspaceCount} 条`,
      note: "经营执行证据在工作台（竞品/CRM/周报/月报），初始为空、真实录入" },
    { label: "社会通识（八主题 × 3）", denom: 24, measurable: `通识节点已掌握 ${socialMastered}/${socialTotal}`,
      note: "通识已按能力拆入各领域，节点掌握为可测代理" },
    { label: "测验题库", denom: 72, measurable: `已答 ${personal.quiz.answered}/72 · 答对 ${personal.quiz.correct}${accuracy !== null ? ` · 正确率 ${accuracy}%` : ""}`,
      note: "唯一与分母同口径的指标：服务端判分、错题回流" },
  ];

  return (
    <section className={`${cardCls} mt-4`} aria-label="个人进度总览">
      <SectionHead icon={Rocket} title="进度总览 · 个人层"
        sub="八领域掌握分布、10 步完成度、测验正确率、模板与工作台——全部真实数据，初始为空" />
      <div className="grid gap-3 lg:grid-cols-2">
        <div className="rounded-2xl bg-[var(--surface-2)] p-4">
          <p className="text-sm font-black text-[var(--text)]">八大领域掌握分布（融入节点口径）</p>
          <ul className="mt-2.5 space-y-2">
            {plan.domainStats.map((s) => {
              const self = personal.selfAssessments.find((a) => a.domain === s.domain)?.level ?? 0;
              return (
                <li key={s.domain} className="grid grid-cols-[110px_1fr] items-center gap-2 text-sm">
                  <span className="font-bold text-[var(--text)]">
                    领域{DOMAIN_CN[s.domain - 1]}{self > 0 ? ` · 自评 L${self}` : ""}
                  </span>
                  <Bar value={s.mastered} total={s.total}
                    color={CAT[DOMAIN8[s.domain - 1]?.cat ?? "product"].color} />
                </li>
              );
            })}
          </ul>
          <button type="button" className={`${ghostBtn} mt-3`} onClick={() => onNavigate("knowledge")}>
            去知识体系补最弱领域
          </button>
        </div>
        <div className="space-y-3">
          <div className="rounded-2xl bg-[var(--surface-2)] p-4">
            <p className="text-sm font-black text-[var(--text)]">10 步全景完成度</p>
            <ol className="mt-2.5 space-y-1.5">
              {LIFECYCLE.map((s, i) => {
                const done = s.productSteps.filter((ps) => mastered.has(`pf-step-${ps}`)).length;
                return (
                  <li key={s.node.id} className="grid grid-cols-[110px_1fr] items-center gap-2 text-sm">
                    <span className="font-bold text-[var(--text)]">{i + 1} {s.short}</span>
                    <Bar value={done} total={s.productSteps.length}
                      color={plan.stepDone[i] ? "#16a34a" : "var(--accent)"} />
                  </li>
                );
              })}
            </ol>
          </div>
          <div className="grid grid-cols-2 gap-2 text-center sm:grid-cols-4">
            {[
              [`测验正确率`, accuracy === null ? "未答题" : `${accuracy}%`],
              [`错题待复习`, `${personal.quiz.wrongIds.length} 题`],
              [`模板已填充`, `${fillCount} 份`],
              [`工作台记录`, `${workspaceCount} 条`],
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl bg-[var(--surface-2)] p-3">
                <p className="text-lg font-black text-[var(--text)]">{value}</p>
                <p className="text-xs text-[var(--dim)]">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-3 overflow-hidden rounded-2xl border border-[var(--border)]">
        <p className="bg-[var(--surface-2)] px-4 py-2.5 text-sm font-black text-[var(--text)]">
          与原体系进度分母对账（162 / 76 / 60 / 24 / 72）
        </p>
        <ul>
          {denominators.map((d) => (
            <li key={d.label}
              className="grid gap-1 border-t border-[var(--border)]/60 px-4 py-3 sm:grid-cols-[170px_1fr_1.2fr] sm:gap-3">
              <span className="text-sm font-bold text-[var(--text)]">{d.label} · 分母 {d.denom}</span>
              <span className="text-sm text-[var(--text)]">{d.measurable}</span>
              <span className="text-xs leading-5 text-[var(--dim)]">{d.note}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------- Markdown 导出
function downloadMarkdown(filename: string, text: string) {
  const blob = new Blob([text], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function buildPanoramaMarkdown(): string {
  const lines = [
    "# 全栈产品开发与交付全景图 · 10 步全景 + 19 步下钻",
    "",
    "> AI 原生软件创造与工程能力体系。团长订单助手为设计演练案例（虚构）。",
    "",
  ];
  LIFECYCLE.forEach((s, i) => {
    lines.push(`## ${i + 1}. ${s.short}（${s.node.subtitle ?? ""}）`, "");
    lines.push(`- 定位：${s.node.positioning}`);
    lines.push(`- 关口：${s.gate}`);
    lines.push(`- 下钻 19 步：${s.productSteps.map((ps) => `${ps} ${PRODUCT_STEP_TITLES[ps] ?? ""}`).join("；")}`);
    lines.push("");
  });
  lines.push("## 八大知识领域", "");
  for (const d of DOMAIN8) {
    lines.push(`### 领域${DOMAIN_CN[d.no - 1]} · ${d.name}`);
    lines.push(`- 目标：${d.goal}`);
    lines.push(`- 模块：${d.modules.map((m) => m.name).join("、")}`);
    lines.push("");
  }
  return lines.join("\n");
}

export function buildPathMarkdown(learning: LearningState, personal: PersonalState): string {
  const plan = deriveToday(learning, personal);
  const lines = [
    "# 我的学习路径",
    "",
    `- 当前位置：全景第 ${plan.currentStep} 步「${LIFECYCLE[plan.currentStep - 1]?.short}」· 优先领域${DOMAIN_CN[plan.domain - 1]}${plan.currentStage !== null ? ` · Stage ${plan.currentStage}` : ""}`,
    `- 推荐依据：${plan.reasons.join("；")}`,
    `- 今日节点：${plan.node ? plan.node.title : "全部节点已掌握"}`,
    `- 今日实践：${plan.practice ? plan.practice.text : "无"}`,
    `- 测验：已答 ${personal.quiz.answered}/72，答对 ${personal.quiz.correct}，错题 ${personal.quiz.wrongIds.length}`,
    "",
    "## 八大领域掌握分布",
    "",
    ...plan.domainStats.map((s) =>
      `- 领域${DOMAIN_CN[s.domain - 1]} ${DOMAIN8[s.domain - 1]?.name}：${s.mastered}/${s.total}`),
    "",
    "## 学习清单",
    "",
    ...(learning.list.length
      ? learning.list.map((id) => `- [${learning.mastered.includes(id) ? "x" : " "}] ${NODE_BY_ID.get(id)?.title ?? id}`)
      : ["- （空）"]),
    "",
    "## 已掌握",
    "",
    ...(learning.mastered.length
      ? learning.mastered.map((id) => `- ${NODE_BY_ID.get(id)?.title ?? id}`)
      : ["- （空）"]),
    "",
  ];
  return lines.join("\n");
}

export function buildNodeListMarkdown(learning: LearningState): string {
  const lines = [`# 节点清单（融入节点 ${INTEGRATED_NODES.length} 个，每节点一个主归属）`, ""];
  for (const d of DOMAIN8) {
    lines.push(`## 领域${DOMAIN_CN[d.no - 1]} · ${d.name}`, "");
    for (const n of INTEGRATED_NODES.filter((x) => x.domain === d.no)) {
      lines.push(`- [${learning.mastered.includes(n.key) ? "x" : " "}] **${n.title}**（${n.form} · ${n.ability} · ${n.status}）`);
      lines.push(`  - ${n.summary}`);
      if (n.knowledge.length) lines.push(`  - 条目：${n.knowledge.join("、")}`);
    }
    lines.push("");
  }
  return lines.join("\n");
}

export function ExportPanel({ learning, personal }: {
  learning: LearningState;
  personal: PersonalState;
}) {
  const [status, setStatus] = useState("");
  const items: { label: string; desc: string; filename: string; build: () => string }[] = [
    { label: "导出全景图 Markdown", desc: "10 步全景 + 19 步下钻 + 八大领域",
      filename: "全景图-10步与八大领域.md", build: buildPanoramaMarkdown },
    { label: "导出学习路径 Markdown", desc: "今日队列、当前位置、领域分布、清单与已掌握",
      filename: "我的学习路径.md", build: () => buildPathMarkdown(learning, personal) },
    { label: "导出节点清单 Markdown", desc: `融入节点 ${INTEGRATED_NODES.length} 个按主归属领域分组，含掌握勾选`,
      filename: "节点清单.md", build: () => buildNodeListMarkdown(learning) },
  ];
  const copy = async (build: () => string, label: string) => {
    try {
      await navigator.clipboard.writeText(build());
      setStatus(`已复制「${label}」到剪贴板`);
    } catch {
      setStatus("剪贴板不可用，请改用下载导出");
    }
  };
  return (
    <section className={`${cardCls} mt-4 print:hidden`} aria-label="导出与分享">
      <SectionHead icon={ArrowRight} title="导出 · Markdown"
        sub="全景图 / 学习路径 / 节点清单可下载或复制；页面已做打印友好样式（隐藏导航与按钮）" />
      <div className="grid gap-2 sm:grid-cols-3">
        {items.map((it) => (
          <div key={it.label} className="rounded-2xl bg-[var(--surface-2)] p-4">
            <p className="text-sm font-black text-[var(--text)]">{it.label}</p>
            <p className="mt-1 text-xs leading-5 text-[var(--dim)]">{it.desc}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" className={btnCls}
                onClick={() => { downloadMarkdown(it.filename, it.build()); setStatus(`已下载 ${it.filename}`); }}>
                下载 .md
              </button>
              <button type="button" className={ghostBtn} onClick={() => void copy(it.build, it.label)}>
                复制
              </button>
            </div>
          </div>
        ))}
      </div>
      {status && <p className="mt-2 text-sm font-semibold text-[#16a34a]" aria-live="polite">{status}</p>}
    </section>
  );
}
