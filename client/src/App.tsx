import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Activity, ArrowRight, BarChart3, BookOpen, Bookmark, Bot, BrandMark, Calculator, Check,
  CheckCircle2, ChevronRight, ClipboardList, CloudUpload, Code2, Cpu, CreditCard, Database,
  DollarSign, Globe, GraduationCap, HeroAiIllustration, Layers, Lightbulb, ListPlus, Lock,
  MapIcon, Monitor, Moon, PenTool, Play, RefreshCw, Rocket, Search, Server, ShieldCheck,
  Sparkles, Star, Sun, TrendingUp, Trophy, UploadCloud, Users, X,
  type SvgIcon,
} from "./icons";
import { api, type ApiResponse } from "./api";
import {
  ALL_NODES, BUSINESS_PILLARS, CASE_FEATURES, CASE_FLOWS, CASE_INTRO, CAT,
  CREATION_STEP_DETAIL, DELIVERY_STAGES, DEPLOY_COMPARE, DOMAIN_CN, DOMAINS, GAPS,
  GUARDS, INTEGRATED_NODES, LAYERS, LIFECYCLE, NODE_BY_ID, OPS_ITEMS, PIPELINE_STEPS, PRODUCT_STEP_SOP, PRODUCT_STEP_TITLES, QA_ITEMS, SEPARATE_PLACEMENTS, STATUS_COLOR, TOTAL_PRACTICE,
  knowledgeLabel, searchAll, ABILITY_LEVELS, AI_NATIVE_FLOW, CONTRASTS, CREATION_FLOW,
  DECISION_QUESTIONS, DISPOSITION_COLOR, FUSION_BATCHES, FUSION_COMPLETION, INTEGRATION_LEDGER,
  type Disposition,
  DOMAIN8, FUNDAMENTAL_QUESTION, PROJECT_LADDER, SYSTEM_NAME,
  SYSTEM_NAME_EN, TRADITIONAL_FLOW, creationStepNode, domainModuleNode, integratedByDomain,
  bespokeFields,
  type IntegratedNode, type MapNode, type Status
} from "./data";
import { OrderSimulator } from "./simulator";
import {
  BizPlaybook, MappingTable, OriginalIndex, QuizAndSelf, TemplateLibrary,
  WorkspaceSection, usePersonal, type PersonalApi,
} from "./features";
import { CaseTrace, ExportPanel, GraphView, ProgressOverview, ReviewSection, TodayQueue } from "./os";
import {
  AiPackPanel, BackupPanel, DomainExams, FreshnessQueue, Onboarding,
  ProjectWorkbench, buildNodeAiPack,
} from "./practice";
import { BIZ_TEMPLATES_FULL, TEMPLATE_ITEMS_FULL } from "./template-library";
import {
  BIZ_TEMPLATES_INDEX, ITEM_INDEX, ITEM_INDEX_META, KIND_CN,
  TEMPLATE_PURPOSE, type ItemRow
} from "./item-index";

type View = "panorama" | "knowledge" | "projects" | "delivery" | "business" | "roadmap";
const NAV: { id: View; label: string }[] = [
  { id: "panorama", label: "全景图" },
  { id: "knowledge", label: "知识体系" },
  { id: "projects", label: "实战项目" },
  { id: "delivery", label: "开发交付" },
  { id: "business", label: "商业运营" },
  { id: "roadmap", label: "知识地图" },
];

// 图标语义对齐代码原型：领域 Monitor/Lightbulb/Layers/Code2/Bot/Sparkles/
// ShieldCheck/CloudUpload；案例流 Lock/UploadCloud/Calculator/CreditCard/BarChart3。
const ICONS: Record<string, SvgIcon> = {
  monitor: Monitor, lightbulb: Lightbulb, layers: Layers, code: Code2, bot: Bot,
  sparkles: Sparkles, shield: ShieldCheck, cloud: CloudUpload, user: Lock, upload: UploadCloud,
  calc: Calculator, card: CreditCard, chart: BarChart3,
};
// 全景 10 步图标：原型语义 Lightbulb/ClipboardList/PenTool/Cpu/Code2/
// ShieldCheck/CloudUpload/TrendingUp/BarChart3/RefreshCw。
const LC_ICONS: SvgIcon[] = [Lightbulb, ClipboardList, PenTool, Cpu, Code2, ShieldCheck,
  CloudUpload, TrendingUp, BarChart3, RefreshCw];
// 五层架构图标：原型层语义 Users/Layers/Server/Database/Bot/CloudUpload，
// 本应用五层合并用户与展示层，故为 Monitor/Server/Database/Bot/CloudUpload。
const LAYER_ICONS: SvgIcon[] = [Monitor, Server, Database, Bot, CloudUpload];
const DELIVERY_ICONS: SvgIcon[] = [PenTool, Code2, ShieldCheck, Layers, Activity, BarChart3];
const PILLAR_ICONS: SvgIcon[] = [Users, DollarSign, Globe, Rocket];
const LC_COLORS = ["#f59e0b", "#0ea5e9", "#8b5cf6", "#10b981", "#f97316", "#3b82f6",
  "#14b8a6", "#a855f7", "#06b6d4", "#f43f5e"];

type Learning = ApiResponse<typeof api, "getLearningState">;
const EMPTY_LEARNING: Learning = { favorites: [], mastered: [], list: [], checks: [] };

function useLearning() {
  const queryClient = useQueryClient();
  const query = useQuery({ queryKey: ["learning"], queryFn: () => api.getLearningState({}) });
  const apply = (data: Learning) => queryClient.setQueryData(["learning"], data);
  const toggleMark = useMutation({
    mutationFn: (args: { nodeId: string; kind: "favorite" | "mastered" | "list" }) => api.toggleMark(args),
    onSuccess: apply,
  });
  const toggleCheck = useMutation({
    mutationFn: (args: { nodeId: string; index: number }) => api.toggleCheck(args),
    onSuccess: apply,
  });
  const clear = useMutation({ mutationFn: () => api.clearLearningState({}), onSuccess: apply });
  return { state: query.data ?? EMPTY_LEARNING, loading: query.isPending, toggleMark, toggleCheck, clear };
}
type LearningApi = ReturnType<typeof useLearning>;

function StatusBadge({ status }: { status: Status }) {
  const c = STATUS_COLOR[status];
  return (
    <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold"
      style={{ backgroundColor: `${c}1a`, color: c }}>
      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: c }} aria-hidden />
      {status}
    </span>
  );
}

function SectionHead({ icon: Icon, title, sub, right }: {
  icon: SvgIcon; title: string; sub?: string; right?: ReactNode;
}) {
  return (
    <div className="mb-3 flex flex-wrap items-center gap-2">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent)] text-white">
        <Icon className="h-5 w-5" aria-hidden />
      </span>
      <h2 className="text-lg font-bold text-[var(--text)] sm:text-xl">{title}</h2>
      {sub && <span className="text-sm text-[var(--dim)]">{sub}</span>}
      {right && <span className="ml-auto">{right}</span>}
    </div>
  );
}

const cardCls = "rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5 shadow-[0_2px_14px_rgba(11,61,145,0.06)]";

// ---------------------------------------------------------------- 节点抽屉
function NodeDrawer({ node, learning, onClose, onBack, onNavigate, onOpenNode }: {
  node: MapNode;
  learning: LearningApi;
  onClose: () => void;
  onBack?: (() => void) | null;
  onNavigate: (view: View, query?: string) => void;
  onOpenNode: (n: MapNode) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const [aiPack, setAiPack] = useState<string | null>(null);
  const { state } = learning;
  const isFav = state.favorites.includes(node.id);
  const isMastered = state.mastered.includes(node.id);
  const inList = state.list.includes(node.id);
  const cat = CAT[node.cat];

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Backspace" && onBack && !(e.target instanceof HTMLInputElement) && !(e.target instanceof HTMLTextAreaElement)) onBack();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, onBack]);

  const markBtn = (
    active: boolean, label: string, Icon: SvgIcon, kind: "favorite" | "mastered" | "list",
  ) => (
    <button type="button" aria-pressed={active}
      onClick={() => learning.toggleMark.mutate({ nodeId: node.id, kind })}
      className={`inline-flex min-h-11 items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold transition ${
        active ? "bg-[var(--accent)] text-white" : "border border-[var(--border)] text-[var(--text)]"}`}>
      <Icon className="h-4 w-4" aria-hidden /> {label}
    </button>
  );

  const field = (label: string, body?: string) => body ? (
    <div>
      <h4 className="text-xs font-bold tracking-wide text-[var(--dim)]">{label}</h4>
      <p className="mt-1 text-sm leading-6 text-[var(--text)]">{body}</p>
    </div>
  ) : null;

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={node.title}>
      <button type="button" aria-label="关闭详情" onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default bg-[#04122b]/50" />
      <div className="absolute inset-x-0 bottom-0 max-h-[88dvh] overflow-y-auto rounded-t-3xl bg-[var(--surface)] p-5 pb-safe sm:inset-x-auto sm:right-0 sm:top-0 sm:h-full sm:max-h-none sm:w-[440px] sm:rounded-none">
        {onBack && (
          <button type="button" onClick={onBack} aria-label="返回上一个节点"
            className="mb-3 inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[var(--border)] px-4 py-2 text-sm font-bold text-[var(--text)]">
            ← 返回上一个节点
          </button>
        )}
        <div className="flex items-start gap-3">
          <span className="mt-1 h-10 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: cat.color }} aria-hidden />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold" style={{ color: cat.color }}>
              {cat.label} · {node.stageLabel}
            </p>
            <h3 className="mt-0.5 text-xl font-bold leading-7 text-[var(--text)]">{node.title}</h3>
            {node.subtitle && <p className="text-sm text-[var(--dim)]">{node.subtitle}</p>}
            <div className="mt-2 flex flex-wrap gap-1.5">
              <StatusBadge status={node.status} />
              {node.level && (
                <span className="rounded-full bg-[var(--surface-2)] px-2 py-0.5 text-xs font-semibold text-[var(--dim)]">
                  等级：{node.level}
                </span>
              )}
              {node.form && (
                <span className="rounded-full bg-[var(--accent)]/10 px-2 py-0.5 text-xs font-semibold text-[var(--accent)]">
                  形态：{node.form}
                </span>
              )}
              {(node.sourceTags ?? []).map((t) => (
                <span key={t} className="rounded-full border border-[var(--border)] px-2 py-0.5 text-xs font-medium text-[var(--dim)]">
                  来源视角：{t}
                </span>
              ))}
              {(node.meta ?? []).map((t) => (
                <span key={t} className="rounded-full bg-[#f59e0b]/12 px-2 py-0.5 text-xs font-medium text-[#b45309]">
                  {t}
                </span>
              ))}
              {isMastered && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#16a34a]/10 px-2 py-0.5 text-xs font-semibold text-[#16a34a]">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden /> 已掌握
                </span>
              )}
            </div>
          </div>
          <button ref={closeRef} type="button" onClick={onClose} aria-label="关闭"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text)]">
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {markBtn(isFav, isFav ? "已收藏" : "收藏", Bookmark, "favorite")}
          {markBtn(isMastered, isMastered ? "已掌握" : "标记已掌握", CheckCircle2, "mastered")}
          {markBtn(inList, inList ? "已在学习清单" : "加入学习清单", ListPlus, "list")}
          <button type="button" onClick={() => setAiPack(buildNodeAiPack(node))}
            aria-label={`生成 ${node.title} 的 AI 协作包`}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[var(--text)] px-3.5 py-2 text-sm font-semibold text-[var(--surface)]">
            <Bot className="h-4 w-4" aria-hidden /> 生成 AI 协作包
          </button>
        </div>
        {aiPack && (
          <AiPackPanel title={`AI 协作包 · ${node.title}`} text={aiPack}
            onClose={() => setAiPack(null)} />
        )}

        <div className="mt-5 space-y-4">
          <p className="text-xs text-[var(--dim)]">知识节点十字段：概念 / 原理 / 场景 / 方法 / 技术 / 工具 / 实践 / 错误 / 验证 / 关联</p>
          {field("概念", node.positioning)}
          {field("原理", node.principle)}
          {field("场景", bespokeFields(node).scene)}
          {field("方法", [node.implementation, node.aiHow ? `如何用 AI：${node.aiHow}` : ""].filter(Boolean).join(" "))}
          {node.techs.length > 0 && (
            <div>
              <h4 className="text-xs font-bold tracking-wide text-[var(--dim)]">技术</h4>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {node.techs.map((t) => (
                  <span key={t} className="rounded-full px-2.5 py-1 text-xs font-medium"
                    style={{ backgroundColor: `${cat.color}14`, color: cat.color }}>{t}</span>
                ))}
              </div>
            </div>
          )}
          {field("工具", bespokeFields(node).tool)}
          {node.deliverables && node.deliverables.length > 0 && (
            <div>
              <h4 className="text-xs font-bold tracking-wide text-[var(--dim)]">产出物</h4>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {node.deliverables.map((d) => (
                  <span key={d} className="rounded-full bg-[var(--surface-2)] px-2.5 py-1 text-xs text-[var(--text)]">{d}</span>
                ))}
              </div>
            </div>
          )}
          {node.practice.length > 0 && (
            <div>
              <h4 className="text-xs font-bold tracking-wide text-[var(--dim)]">实践（打卡计入真实进度）</h4>
              <ul className="mt-2 space-y-1.5">
                {node.practice.map((p, i) => {
                  const done = state.checks.some((c) => c.nodeId === node.id && c.index === i);
                  return (
                    <li key={i}>
                      <label className="flex min-h-11 cursor-pointer items-center gap-2.5 rounded-xl border border-[var(--border)] px-3 py-2">
                        <input type="checkbox" checked={done} className="h-5 w-5 shrink-0 accent-[#1677ff]"
                          aria-label={`实践打卡：${p}`}
                          onChange={() => learning.toggleCheck.mutate({ nodeId: node.id, index: i })} />
                        <span className={`text-sm leading-5 ${done ? "text-[var(--dim)] line-through" : "text-[var(--text)]"}`}>{p}</span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
          {field("错误（常见误区）", bespokeFields(node).error)}
          {node.acceptance.length > 0 && (
            <div>
              <h4 className="text-xs font-bold tracking-wide text-[var(--dim)]">验证（完成标准）</h4>
              <ul className="mt-1.5 space-y-1">
                {node.acceptance.map((a) => (
                  <li key={a} className="flex gap-2 text-sm leading-6 text-[var(--text)]">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#16a34a]" aria-hidden /> {a}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {(() => {
            const lc = LIFECYCLE.find((s) => s.node.id === node.id);
            if (!lc) return null;
            return (
              <div>
                <h4 className="text-xs font-bold tracking-wide text-[var(--dim)]">
                  19 步下钻 SOP（{lc.productSteps.length} 步：{lc.productSteps.join(" / ")}）
                </h4>
                <p className="mt-1 rounded-xl bg-[var(--surface-2)] px-3 py-2 text-sm leading-6 text-[var(--text)]">
                  <span className="font-bold">本步关口：</span>{lc.gate}
                </p>
                <div className="mt-2 space-y-2">
                  {lc.productSteps.map((stepId) => {
                    const sop = PRODUCT_STEP_SOP[stepId];
                    const stepNode = INTEGRATED_NODES.find((n) => n.key === `pf-step-${stepId}`)?.node;
                    if (!sop) return null;
                    return (
                      <details key={stepId} className="rounded-xl border border-[var(--border)] px-3 py-1">
                        <summary className="flex min-h-11 cursor-pointer items-center gap-2 text-sm font-bold text-[var(--text)]">
                          <span className="font-mono2 text-xs font-semibold text-[var(--accent)]">{stepId}</span>
                          {PRODUCT_STEP_TITLES[stepId] ?? stepId}
                        </summary>
                        <div className="space-y-2 pb-3 text-sm leading-6 text-[var(--text)]">
                          <p><span className="font-bold">目标：</span>{sop.goal}</p>
                          <p><span className="font-bold">产出：</span>{sop.outputs.join("；")}</p>
                          <p><span className="font-bold">模板：</span>{sop.template}</p>
                          <div>
                            <p className="font-bold">清单：</p>
                            <ul className="mt-0.5 space-y-0.5">
                              {sop.checklist.map((c) => (
                                <li key={c} className="flex gap-2">
                                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#16a34a]" aria-hidden /> {c}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <p><span className="font-bold">关口：</span>{sop.gate}</p>
                          <p><span className="font-bold">避坑：</span>{sop.pitfalls.join("；")}</p>
                          <p><span className="font-bold">案例演练：</span>{sop.caseNote}</p>
                          {stepNode && (
                            <button type="button" onClick={() => onOpenNode(stepNode)}
                              aria-label={`打开 19 步节点 ${stepId} ${PRODUCT_STEP_TITLES[stepId] ?? stepId}`}
                              className="inline-flex min-h-11 items-center gap-1 rounded-full border border-[var(--border)] px-3.5 py-2 text-sm font-semibold text-[var(--text)]">
                              打开 19 步节点 <ArrowRight className="h-4 w-4" aria-hidden />
                            </button>
                          )}
                        </div>
                      </details>
                    );
                  })}
                </div>
              </div>
            );
          })()}
          {(() => {
            const exactTpl = ITEM_INDEX.filter((r) => r[2] === "template" && node.knowledge.includes(r[0]));
            const bizTpl = node.id === "biz-templates" ? BIZ_TEMPLATES_INDEX
              : node.form === "模板" && node.primaryDomain
                ? BIZ_TEMPLATES_INDEX.filter((t) => t[5] === node.primaryDomain) : [];
            if (exactTpl.length === 0 && bizTpl.length === 0) return null;
            return (
              <div>
                <h4 className="text-xs font-bold tracking-wide text-[var(--dim)]">
                  挂载模板（产出物 · 名称 / 用途 / 变量清单）
                </h4>
                <p className="mt-1 text-xs leading-5 text-[var(--dim)]">
                  经营模板 32 个与模板条目 23 条全文已挂到节点（覆盖 32/32 与 23/23）；变量填充与草稿保存在知识地图模板库。
                </p>
                <div className="mt-2 space-y-2">
                  {exactTpl.map((r) => (
                    <details key={r[0]} className="rounded-xl border border-[var(--border)] px-3 py-1">
                      <summary className="flex min-h-11 cursor-pointer flex-wrap items-center gap-2 text-sm font-bold text-[var(--text)]">
                        <span className="font-mono2 text-xs font-semibold text-[var(--accent)]">{r[0]}</span>
                        {r[1]}
                        <span className="rounded-full bg-[var(--surface-2)] px-2 py-0.5 text-[11px] font-semibold text-[var(--dim)]">{r[3]}</span>
                      </summary>
                      <div className="space-y-1.5 pb-3 text-sm leading-6 text-[var(--text)]">
                        <p><span className="font-bold">用途：</span>{TEMPLATE_PURPOSE[r[0]]?.purpose ?? "见条目索引"}</p>
                        <p className="text-xs text-[var(--dim)]">
                          主领域：领域{DOMAIN_CN[r[5] - 1]} · {r[6]}
                        </p>
                        <pre className="max-h-64 overflow-y-auto whitespace-pre-wrap rounded-xl bg-[var(--surface-2)] p-3 text-sm leading-6">
                          {TEMPLATE_ITEMS_FULL.find((t) => t.id === r[0])?.body ?? "正文见模板库"}
                        </pre>
                      </div>
                    </details>
                  ))}
                  {bizTpl.map((t) => (
                    <details key={t[0]} className="rounded-xl border border-[var(--border)] px-3 py-1">
                      <summary className="flex min-h-11 cursor-pointer flex-wrap items-center gap-2 text-sm font-bold text-[var(--text)]">
                        <span className="font-mono2 text-xs font-semibold text-[var(--accent)]">{t[0]}</span>
                        {t[1]}
                        <span className="rounded-full bg-[var(--surface-2)] px-2 py-0.5 text-[11px] font-semibold text-[var(--dim)]">经营模板 · {t[2]}</span>
                      </summary>
                      <div className="space-y-1.5 pb-3 text-sm leading-6 text-[var(--text)]">
                        <p><span className="font-bold">用途：</span>{t[3]}</p>
                        <p className="text-xs text-[var(--dim)]">主领域：领域{DOMAIN_CN[t[5] - 1]} · {t[6]}</p>
                        <pre className="max-h-64 overflow-y-auto whitespace-pre-wrap rounded-xl bg-[var(--surface-2)] p-3 text-sm leading-6">
                          {BIZ_TEMPLATES_FULL.find((x) => x.id === t[0])?.body ?? ""}
                        </pre>
                        {t[4].length > 0 && (
                          <div className="flex flex-wrap gap-1.5" aria-label={`${t[1]}变量清单`}>
                            {t[4].map((v) => (
                              <span key={v} className="rounded-full bg-[var(--accent)]/10 px-2 py-0.5 font-mono2 text-[11px] text-[var(--accent)]">
                                {"{{"}{v}{"}}"}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            );
          })()}
          <div>
            <h4 className="text-xs font-bold tracking-wide text-[var(--dim)]">关联（人工映射，标注关系类型）</h4>
            <ul className="mt-1.5 space-y-1 text-sm leading-6 text-[var(--text)]">
              {node.prereq && <li><span className="font-semibold text-[var(--accent)]">前置依赖</span>：{node.prereq}</li>}
              {node.next && <li><span className="font-semibold text-[var(--accent)]">后续应用</span>：{node.next}</li>}
              <li><span className="font-semibold text-[var(--accent)]">组成</span>：{node.stageLabel}</li>
              {(node.relations ?? []).map((r) => (
                <li key={`${r.type}-${r.target}`}>
                  <span className="font-semibold text-[var(--accent)]">{r.type}</span>：{r.target}
                </li>
              ))}
            </ul>
            {node.knowledge.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {node.knowledge.map((id) => (
                  <button key={id} type="button" onClick={() => onNavigate("roadmap", id)}
                    className="rounded-full border border-[var(--border)] px-2.5 py-1.5 text-left text-xs text-[var(--text)]">
                    <span className="font-mono2 font-semibold text-[var(--accent)]">{id}</span>
                    {knowledgeLabel(id) !== id && <span> · {knowledgeLabel(id).split("· ")[1]}</span>}
                  </button>
                ))}
              </div>
            )}
            <p className="mt-2 text-xs text-[var(--dim)]">关系类型：前置依赖 / 组成 / 实现 / 应用 / 对比 / 替代 / 风险。计算推荐不冒充依赖。</p>
          </div>
          <div className="flex flex-wrap gap-2 pb-2">
            <button type="button" onClick={() => onNavigate("projects")}
              className="inline-flex min-h-11 items-center gap-1 rounded-full border border-[var(--border)] px-3.5 py-2 text-sm font-semibold text-[var(--text)]">
              查看案例业务流 <ArrowRight className="h-4 w-4" aria-hidden />
            </button>
            <button type="button" onClick={() => onNavigate("knowledge")}
              className="inline-flex min-h-11 items-center gap-1 rounded-full border border-[var(--border)] px-3.5 py-2 text-sm font-semibold text-[var(--text)]">
              查看知识体系 <ArrowRight className="h-4 w-4" aria-hidden />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- 全局搜索
function Highlight({ text, q }: { text: string; q: string }) {
  const needle = q.trim();
  if (!needle) return <>{text}</>;
  const idx = text.toLowerCase().indexOf(needle.toLowerCase());
  if (idx < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, idx)}
      <mark className="rounded bg-[#f59e0b]/35 px-0.5 text-inherit">{text.slice(idx, idx + needle.length)}</mark>
      {text.slice(idx + needle.length)}
    </>
  );
}

function SearchOverlay({ onClose, onPick }: {
  onClose: () => void;
  onPick: (nodeId: string) => void;
}) {
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const hits = useMemo(() => searchAll(q), [q]);
  useEffect(() => { setActive(0); }, [q]);
  useEffect(() => {
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);
  const groups = (["节点", "条目", "案例", "模板"] as const)
    .map((g) => ({ group: g, items: hits.filter((h) => h.group === g) }))
    .filter((g) => g.items.length > 0);
  return (
    <div className="fixed inset-0 z-50 bg-[#04122b]/50 p-4 pt-safe" role="dialog" aria-modal="true" aria-label="全局搜索">
      <div className="mx-auto mt-10 max-w-xl rounded-2xl bg-[var(--surface)] p-4 shadow-xl">
        <div className="flex items-center gap-2">
          <Search className="h-5 w-5 shrink-0 text-[var(--dim)]" aria-hidden />
          <input ref={inputRef} value={q} onChange={(e) => setQ(e.target.value)}
            aria-label="搜索知识、节点与知识 ID"
            aria-activedescendant={hits[active] ? `search-hit-${active}` : undefined}
            placeholder="搜索：支付回调幂等 / 微信群接龙导入 / d6-k3 …"
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, hits.length - 1)); }
              if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
              if (e.key === "Enter" && hits[active]) { e.preventDefault(); onPick(hits[active].nodeId); }
            }}
            className="min-h-11 flex-1 bg-transparent text-base text-[var(--text)] outline-none" />
          <button type="button" onClick={onClose} aria-label="关闭搜索"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text)]">
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>
        <div className="mt-2 max-h-[60dvh] overflow-y-auto" role="listbox" aria-label="搜索结果">
          {q.trim() && hits.length === 0 && (
            <p className="px-2 py-6 text-center text-sm leading-6 text-[var(--dim)]">
              没有找到「{q}」。试试知识 ID（如 pf-k-payment）、关键词（如 幂等、接龙、部署），
              或模板名（如 竞品拆解）。同义词已扩展（如「收款」可命中支付条目）。
            </p>
          )}
          {!q.trim() && (
            <p className="px-2 py-4 text-sm leading-6 text-[var(--dim)]">
              结果按「节点 / 条目 / 案例 / 模板」分组，覆盖八大领域、431 条目、团长订单助手案例与模板库。
              用 ↑↓ 选择、Enter 打开、Esc 关闭；任意页面按 ⌘K 或 / 打开搜索。
            </p>
          )}
          {groups.map(({ group, items }) => (
            <div key={group}>
              <p className="px-3 pb-1 pt-3 text-xs font-black text-[var(--dim)]">
                {group} · {items.length} 条
              </p>
              {items.map((h) => {
                const i = hits.indexOf(h);
                return (
                  <button key={`${h.nodeId}-${i}`} id={`search-hit-${i}`} type="button"
                    role="option" aria-selected={active === i}
                    onMouseEnter={() => setActive(i)}
                    onClick={() => onPick(h.nodeId)}
                    className={`flex min-h-11 w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left ${
                      active === i ? "bg-[var(--accent)]/10" : "hover:bg-[var(--surface-2)]"}`}>
                    <span className="mt-0.5 shrink-0 rounded-full bg-[var(--accent)]/10 px-2 py-0.5 text-xs font-semibold text-[var(--accent)]">
                      {h.type}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold text-[var(--text)]">
                        <Highlight text={h.title} q={q} />
                      </span>
                      <span className="block truncate text-xs text-[var(--dim)]">
                        <Highlight text={h.hint} q={q} />
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- 通用小组件
function Legend() {
  return (
    <div className={`${cardCls} mt-4`}>
      <h3 className="text-sm font-bold text-[var(--text)]">图例与状态说明</h3>
      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-[var(--dim)]">
        {Object.values(CAT).map((c) => (
          <span key={c.label} className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded" style={{ backgroundColor: c.color }} aria-hidden /> {c.label}
          </span>
        ))}
      </div>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {(Object.keys(STATUS_COLOR) as Status[]).map((s) => <StatusBadge key={s} status={s} />)}
      </div>
      <p className="mt-2 text-xs leading-5 text-[var(--dim)]">
        连线含义：→ 表示流程顺序与依赖方向（请求链路：用户 → 前端 → API → 业务逻辑 → 数据/AI/外部服务 → 返回）；
        颜色必配文字标签。状态口径：已映射 = 有真实知识 ID 可引用；已设计（演练）= 案例设计稿，未实现；
        部分设计/部分映射 = 原则提及需拼装；蓝图扩展/待补充 = 明确缺口；可选扩展 = 进阶选修。
        条目等级（必备/常用/进阶/选修）是内容重要度，与 L1–L5 能力等级是两套口径。
      </p>
    </div>
  );
}

function LearningSummary({ learning, onOpenNode, onNavigate }: {
  learning: LearningApi;
  onOpenNode: (n: MapNode) => void;
  onNavigate: (v: View) => void;
}) {
  const { state } = learning;
  const total = ALL_NODES.length;
  const masteredPct = total ? Math.round((state.mastered.length / total) * 100) : 0;
  const checkPct = TOTAL_PRACTICE ? Math.round((state.checks.length / TOTAL_PRACTICE) * 100) : 0;
  const empty = state.mastered.length === 0 && state.checks.length === 0 && state.list.length === 0 && state.favorites.length === 0;
  return (
    <section className={`${cardCls} mt-4`} aria-label="我的学习进度">
      <SectionHead icon={GraduationCap} title="我的学习进度" sub="由真实打卡与标记计算，初始为空，不预填数字" />
      {empty ? (
        <p className="text-sm leading-6 text-[var(--dim)]">
          还没有学习记录。点开任意节点，在抽屉里「标记已掌握」「加入学习清单」或勾选实践任务打卡，这里会按真实记录计算进度。
          建议从 <button type="button" className="font-semibold text-[var(--accent)] underline" onClick={() => onNavigate("knowledge")}>知识体系八大领域</button> 开始。
        </p>
      ) : (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              [`已掌握 ${state.mastered.length}/${total}`, masteredPct],
              [`实践打卡 ${state.checks.length}/${TOTAL_PRACTICE}`, checkPct],
              [`收藏 ${state.favorites.length}`, null],
              [`学习清单 ${state.list.length}`, null],
            ].map(([label, pct]) => (
              <div key={label as string} className="rounded-xl bg-[var(--surface-2)] p-3">
                <p className="text-sm font-bold text-[var(--text)]">{label}</p>
                {pct !== null && (
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-[var(--border)]">
                    <div className="h-full rounded-full bg-[var(--accent)]" style={{ width: `${pct}%` }} />
                  </div>
                )}
                {pct !== null && <p className="mt-1 text-xs text-[var(--dim)]">{pct}%</p>}
              </div>
            ))}
          </div>
          {state.list.length > 0 && (
            <div>
              <p className="text-xs font-bold text-[var(--dim)]">学习清单（点击打开）</p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {state.list.map((id) => {
                  const n = NODE_BY_ID.get(id);
                  return n ? (
                    <button key={id} type="button" onClick={() => onOpenNode(n)}
                      className="rounded-full border border-[var(--border)] px-3 py-1.5 text-xs font-medium text-[var(--text)]">
                      {n.title}
                    </button>
                  ) : null;
                })}
              </div>
            </div>
          )}
          <button type="button" onClick={() => learning.clear.mutate()}
            className="text-xs font-medium text-[#dc2626] underline">
            清空全部学习记录
          </button>
        </div>
      )}
    </section>
  );
}

// ---------------------------------------------------------------- 视图一：全景图
function Panorama({ dark, learning, personal, onOpenNode, onNavigate, onDomain }: {
  dark: boolean;
  learning: LearningApi;
  personal: PersonalApi;
  onOpenNode: (n: MapNode) => void;
  onNavigate: (v: View) => void;
  onDomain: (no: number) => void;
}) {
  const [hoverDomain, setHoverDomain] = useState<number | null>(null);
  const [hoverLayer, setHoverLayer] = useState<string | null>(null);
  const layerLit = (id: string) =>
    hoverLayer === id || (hoverDomain !== null && (DOMAINS[hoverDomain]?.layerIds.includes(id) ?? false));
  const domainLit = (i: number) =>
    hoverDomain === i || (hoverLayer !== null && (DOMAINS[i]?.layerIds.includes(hoverLayer) ?? false));

  return (
    <div>
      {/* Hero */}
      <section className={`overflow-hidden rounded-3xl border border-[var(--border)] ${
        dark
          ? "bg-gradient-to-br from-[#0e2554] via-[#12315f] to-[#0a2e6e]"
          : "bg-gradient-to-br from-[#dbeafe] via-[#eaf3ff] to-[#c7e0ff]"}`}>
        <div className="grid items-center gap-2 p-5 sm:p-8 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <h1 className={`text-3xl font-black leading-tight sm:text-4xl lg:text-[44px] ${
              dark ? "text-white" : "text-[#0b3d91]"}`}>
              全栈产品开发与交付全景图
            </h1>
            <p className={`mt-1 text-xs font-semibold tracking-wide ${
              dark ? "text-[#9cc8ff]" : "text-[#51637c]"}`}>
              Complete Product Development &amp; Delivery Map
            </p>
            <p className={`mt-3 max-w-xl text-base leading-7 ${
              dark ? "text-[#c7dcff]" : "text-[#24466e]"}`}>
              从一个想法，到一款产品，再到全球业务 —— 掌握 AI 时代的完整产品工程能力。
              从产品构思到技术实现，从 AI 辅助开发到部署上线，再到商业运营，理解一个完整互联网产品的构成与运行。
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button type="button" onClick={() => onNavigate("knowledge")}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[#1677ff] px-5 py-2.5 text-sm font-bold text-white">
                进入知识体系 <ArrowRight className="h-4 w-4" aria-hidden />
              </button>
              <button type="button" onClick={() => onNavigate("projects")}
                className={`inline-flex min-h-11 items-center gap-1.5 rounded-full border px-5 py-2.5 text-sm font-bold ${
                  dark
                    ? "border-[#4da3ff]/50 bg-white/10 text-[#c7dcff]"
                    : "border-[#1677ff]/40 bg-white/70 text-[#0b3d91]"}`}>
                团长订单助手案例（设计演练）
              </button>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[520px]">
            <p className={`font-hand -rotate-2 text-xl font-bold sm:text-2xl ${
              dark ? "text-[#7cc4ff]" : "text-[#1677ff]"}`}>
              用 AI，创造无限可能！
            </p>
            <HeroAiIllustration dark={dark} />
          </div>
        </div>
      </section>

      <Onboarding learning={learning.state} personal={personal.state}
        onNavigate={onNavigate}
        onSetSelf={(domain, level) => personal.setSelf.mutate({ domain, level })} />

      <TodayQueue learning={learning.state} personal={personal.state}
        onOpenNode={onOpenNode} onNavigate={onNavigate}
        onToggleMark={(nodeId, kind) => learning.toggleMark.mutate({ nodeId, kind })}
        onToggleCheck={(nodeId, index) => learning.toggleCheck.mutate({ nodeId, index })} />

      {/* 产品生命周期 10 步全景 + 19 步下钻 */}
      <section className={`${cardCls} mt-4`} aria-label="产品生命周期">
        <SectionHead icon={Rocket} title="产品生命周期" sub="一条完整的产品成长之路 · 10 步全景，点击任意一步下钻底层 19 步 SOP" />
        <ol className="grid grid-cols-2 gap-2.5 sm:grid-cols-5 xl:grid-cols-10">
          {LIFECYCLE.map((s, i) => {
            const Icon = LC_ICONS[i] ?? Rocket;
            const color = LC_COLORS[i] ?? "#1677ff";
            return (
              <li key={s.node.id} className="relative">
                <button type="button" onClick={() => onOpenNode(s.node)}
                  aria-label={`第 ${s.num} 步 ${s.short}，下钻 ${s.productSteps.length} 步：${s.productSteps.join("/")}`}
                  className="flex min-h-[128px] w-full flex-col items-center gap-1 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] px-2 py-3.5 text-center transition hover:border-[var(--accent)]">
                  <span className="relative flex h-12 w-12 items-center justify-center rounded-full text-white"
                    style={{ backgroundColor: color }}>
                    <Icon className="h-6 w-6" aria-hidden />
                    <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--surface)] text-[10px] font-black shadow"
                      style={{ color }}>{i + 1}</span>
                  </span>
                  <span className="text-sm font-bold leading-5 text-[var(--text)]">{s.short}</span>
                  <span className="text-[11px] leading-4 text-[var(--dim)]">{s.node.subtitle}</span>
                  <span className="mt-auto max-w-full text-[10px] leading-4 text-[var(--dim)]">
                    下钻 {s.productSteps.length} 步 · <span className="font-mono2 break-all">{s.productSteps.join("/")}</span>
                  </span>
                </button>
                {i < LIFECYCLE.length - 1 && (
                  <ArrowRight className="absolute -right-2.5 top-1/2 z-10 hidden h-4 w-4 -translate-y-1/2 text-[var(--dim)] xl:block" aria-hidden />
                )}
              </li>
            );
          })}
        </ol>
        <p className="mt-3 text-xs leading-5 text-[var(--dim)]">
          前端展示做减法、底层知识做加法：10 步零重复覆盖 19 步（3+2+1+2+3+1+1+1+2+3）。
          支付在第 5 步全栈开发内集成——开发接支付 → 发布 → 获客 → 运营变现 → 规模化。
        </p>
      </section>

      {/* 三栏 Bento */}
      <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_1.35fr_1fr]">
        <section className={cardCls} aria-label="八大知识领域">
          <SectionHead icon={GraduationCap} title="八大知识领域" sub="构建完整的能力体系" />
          <ul className="space-y-1">
            {DOMAIN8.map((d, i) => {
              const Icon = ICONS[DOMAINS[i]?.icon ?? "layers"] ?? Layers;
              const lit = domainLit(i);
              return (
                <li key={d.no}>
                  <button type="button" onClick={() => onDomain(d.no)}
                    onMouseEnter={() => setHoverDomain(i)} onMouseLeave={() => setHoverDomain(null)}
                    onFocus={() => setHoverDomain(i)} onBlur={() => setHoverDomain(null)}
                    aria-label={`领域${d.no} ${d.name}，进入知识体系`}
                    className={`flex min-h-11 w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left transition ${
                      lit ? "bg-[var(--accent)]/10 ring-1 ring-[var(--accent)]" : "hover:bg-[var(--surface-2)]"}`}>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white"
                      style={{ backgroundColor: CAT[d.cat].color }}>
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-bold text-[var(--text)]">
                        <span className="mr-1 text-[var(--accent)]">{d.no}</span>{d.name}
                      </span>
                      <span className="block truncate text-xs text-[var(--dim)]">{d.tagline}</span>
                    </span>
                    <ChevronRight className="h-4 w-4 shrink-0 text-[var(--dim)]" aria-hidden />
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="mt-2 text-xs leading-5 text-[var(--dim)]">
            {SYSTEM_NAME}骨架；悬停领域联动高亮右侧架构层，点击直达知识体系对应领域。
          </p>
        </section>

        <section className={cardCls} aria-label="全栈系统架构">
          <SectionHead icon={Layers} title="全栈系统架构" sub="打造可靠、可扩展的产品系统 · 五层" />
          <div className="flex gap-3">
            <div className="flex w-[86px] shrink-0 flex-col items-center rounded-2xl bg-[#16a34a]/8 px-1.5 py-3">
              <ShieldCheck className="h-7 w-7 text-[#16a34a]" aria-hidden />
              <p className="mt-1 text-xs font-bold text-[var(--text)]">工程保障</p>
              <ul className="mt-2 space-y-1.5">
                {GUARDS.map((g) => (
                  <li key={g.id}>
                    <button type="button" onClick={() => onOpenNode(g)}
                      className="inline-flex min-h-8 items-center gap-1 rounded-full bg-[var(--surface)] px-2 py-1 text-xs font-medium text-[var(--text)] shadow-sm">
                      <Check className="h-3.5 w-3.5 text-[#16a34a]" aria-hidden />
                      {g.title.replace("工程保障 · ", "")}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <ol className="min-w-0 flex-1 space-y-1.5">
              {LAYERS.map((l, li) => {
                const c = CAT[l.node.cat].color;
                const lit = layerLit(l.node.id);
                const LayerIcon = LAYER_ICONS[li] ?? Layers;
                return (
                  <li key={l.node.id}>
                    <button type="button" onClick={() => onOpenNode(l.node)}
                      onMouseEnter={() => setHoverLayer(l.node.id)} onMouseLeave={() => setHoverLayer(null)}
                      onFocus={() => setHoverLayer(l.node.id)} onBlur={() => setHoverLayer(null)}
                      aria-label={`${l.node.title}：${l.summary}`}
                      className={`flex min-h-11 w-full flex-wrap items-center gap-x-3 gap-y-1 rounded-xl px-3 py-2.5 text-left transition ${
                        lit ? "ring-2 ring-[var(--accent)]" : ""}`}
                      style={{ backgroundColor: `${c}14` }}>
                      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold text-white" style={{ backgroundColor: c }}>
                        <LayerIcon className="h-4 w-4" aria-hidden />
                        {l.node.subtitle}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-bold leading-5 text-[var(--text)]">{l.node.title}</span>
                        <span className="block text-xs leading-4 text-[var(--dim)]">{l.summary}</span>
                      </span>
                      <span className="hidden sm:inline-flex"><StatusBadge status={l.node.status} /></span>
                      <span className="flex w-full flex-wrap gap-1" aria-label={`${l.node.title}组成项`}>
                        {l.items.map((item) => (
                          <span key={item} className="rounded-full bg-[var(--surface)] px-2 py-0.5 text-[11px] font-medium text-[var(--dim)]">
                            {item}
                          </span>
                        ))}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
          <p className="mt-2 text-xs leading-5 text-[var(--dim)]">
            请求链路自上而下：用户 → 展示 → 后端 → 数据 / AI 与外部服务，工程保障横切全部层。
          </p>
        </section>

        <section className={cardCls} aria-label="团长订单助手案例">
          <SectionHead icon={Star} title="案例：团长订单助手"
            right={<span className="rounded-full bg-[#f59e0b]/15 px-2.5 py-1 text-xs font-bold text-[#b45309]">设计演练 · 虚构</span>} />
          <p className="-mt-1 mb-3 text-xs leading-5 text-[var(--dim)]">
            一站式解决方案的设计演练（非已上线产品，数字为假设）。完整业务流：
          </p>
          <div className="flex gap-3">
            <ol className="min-w-0 flex-1 space-y-1.5">
              {CASE_FLOWS.map((f, i) => {
                const Icon = ICONS[f.icon] ?? Star;
                return (
                  <li key={f.id}>
                    <button type="button" onClick={() => onNavigate("projects")}
                      aria-label={`案例流 ${i + 1} ${f.title}`}
                      className="flex min-h-11 w-full items-center gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-3 py-2 text-left">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--accent)]/12 text-[var(--accent)]">
                        <Icon className="h-4.5 w-4.5" aria-hidden />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-bold text-[var(--text)]">{i + 1} · {f.title}</span>
                        <span className="block truncate text-xs text-[var(--dim)]">{f.subtitle}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
            <div className="flex w-[104px] shrink-0 flex-col items-center justify-center rounded-2xl bg-gradient-to-b from-[#fef3c7] to-[#fde68a] px-2 py-4 text-center">
              <Trophy className="h-9 w-9 text-[#d97706]" aria-hidden />
              <p className="mt-2 text-sm font-black leading-6 text-[#92400e]">
                从想法<br />到产品<br />从产品到<br />商业成功
              </p>
            </div>
          </div>
          <button type="button" onClick={() => onNavigate("projects")}
            className="mt-3 inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2.5 text-sm font-bold text-white">
            查看完整案例 <ArrowRight className="h-4 w-4" aria-hidden />
          </button>
        </section>
      </div>

      {/* 底部：开发交付 + 商业价值 */}
      <div className="mt-4 grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        <section className={cardCls} aria-label="开发交付与持续运营">
          <SectionHead icon={Code2} title="开发交付与持续运营" sub="打造可持续的产品工程" />
          <ol className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-6">
            {DELIVERY_STAGES.map((n, i) => {
              const Icon = DELIVERY_ICONS[i] ?? Code2;
              return (
              <li key={n.id} className="relative">
                <button type="button" onClick={() => onOpenNode(n)}
                  className="flex min-h-[92px] w-full flex-col items-center justify-center gap-1.5 rounded-2xl bg-[var(--surface-2)] px-2 py-3 text-center">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl text-white"
                    style={{ backgroundColor: CAT[n.cat].color }}>
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="text-xs font-bold leading-4 text-[var(--text)]">{n.title}</span>
                </button>
              </li>
              );
            })}
          </ol>
        </section>
        <section className={cardCls} aria-label="商业价值与成长">
          <SectionHead icon={TrendingUp} title="商业价值与成长" />
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
            {BUSINESS_PILLARS.map((n, i) => {
              const Icon = PILLAR_ICONS[i] ?? TrendingUp;
              return (
                <button key={n.id} type="button" onClick={() => onOpenNode(n)}
                  className="flex min-h-[92px] flex-col items-center justify-center gap-1.5 rounded-2xl bg-[#16a34a]/8 px-2 py-3 text-center">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#16a34a]/15 text-[#16a34a]">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="text-xs font-bold leading-4 text-[var(--text)]">{n.title}</span>
                  <span className="text-[10px] text-[var(--dim)]">{n.subtitle}</span>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      <LearningSummary learning={learning} onOpenNode={onOpenNode} onNavigate={onNavigate} />
      <Legend />
    </div>
  );
}

// ---------------------------------------------------------------- 视图二：知识体系（八大领域唯一一级结构）
function Knowledge({ learning, personal, onOpenNode, focusDomain, onNavigate, onSearch }: {
  learning: LearningApi;
  personal: PersonalApi;
  onOpenNode: (n: MapNode) => void;
  focusDomain: number | null;
  onNavigate: (v: View, q?: string) => void;
  onSearch: () => void;
}) {
  const [openDomain, setOpenDomain] = useState<number | null>(focusDomain);
  const [openCreation, setOpenCreation] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [fStage, setFStage] = useState("全部");
  const [fCreation, setFCreation] = useState("全部");
  const [fAbility, setFAbility] = useState("全部");
  const [fForm, setFForm] = useState("全部");
  useEffect(() => { if (focusDomain !== null) setOpenDomain(focusDomain); }, [focusDomain]);
  useEffect(() => {
    if (focusDomain !== null) {
      document.getElementById(`domain-card-${focusDomain}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [focusDomain]);

  const { state } = learning;
  // L1–L5 由节点掌握分布 + 实践打卡 + 测验证据派生（阈值依据见能力带说明）：
  // L1 认知：收藏/清单 ≥1 或测验答对 ≥3；L2 应用：打卡 ≥3 且答对 ≥6；
  // L3 独立实现：已掌握节点 ≥3 且分布 ≥2 领域；L4 系统构建：已掌握 ≥8 且分布 ≥4 领域且打卡 ≥10；
  // L5 工程治理：领域七/八已掌握 ≥3 且打卡 ≥20 且测验答对 ≥30。等级逐级累进，不跳级点亮。
  const masteredDomains = new Set(
    INTEGRATED_NODES.filter((n) => state.mastered.includes(n.key)).map((n) => n.domain));
  const govMastered = INTEGRATED_NODES.filter(
    (n) => state.mastered.includes(n.key) && (n.domain === 7 || n.domain === 8)).length;
  const quizCorrect = personal.state.quiz.correct;
  const passedExams = personal.state.exams.filter((e) => e.passed).length;
  const rawReached = [
    state.favorites.length > 0 || state.list.length > 0 || quizCorrect >= 3,
    state.checks.length >= 3 && quizCorrect >= 6,
    (state.mastered.length >= 3 && masteredDomains.size >= 2) || passedExams >= 1,
    (state.mastered.length >= 8 && masteredDomains.size >= 4 && state.checks.length >= 10) || passedExams >= 3,
    govMastered >= 3 && state.checks.length >= 20 && quizCorrect >= 30,
  ];
  const abilityReached = rawReached.map((_, i) => rawReached.slice(0, i + 1).every(Boolean));
  const currentLevel = abilityReached.lastIndexOf(true);

  const filtersActive = fStage !== "全部" || fCreation !== "全部" || fAbility !== "全部" || fForm !== "全部" || q.trim() !== "";
  const matchNode = (n: IntegratedNode) => {
    if (fStage !== "全部" && !n.stages.includes(Number(fStage))) return false;
    if (fCreation !== "全部" && !n.creation.includes(fCreation)) return false;
    if (fAbility !== "全部" && n.ability !== fAbility) return false;
    if (fForm !== "全部" && n.form !== fForm) return false;
    if (q.trim()) {
      const hay = `${n.title} ${n.summary} ${n.sourceTags.join(" ")} ${n.knowledge.join(" ")}`.toLowerCase();
      if (!hay.includes(q.trim().toLowerCase())) return false;
    }
    return true;
  };
  const matchedCount = INTEGRATED_NODES.filter(matchNode).length;

  const filterSelect = (label: string, value: string, set: (v: string) => void, options: string[]) => (
    <label className="flex min-h-11 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 text-sm">
      <span className="shrink-0 font-semibold text-[var(--dim)]">{label}</span>
      <select aria-label={`按${label}筛选节点`} value={value} onChange={(e) => set(e.target.value)}
        className="min-h-9 bg-transparent font-medium text-[var(--text)] outline-none">
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </label>
  );

  const nodeCard = (n: IntegratedNode) => (
    <button key={n.key} type="button" onClick={() => onOpenNode(n.node)}
      className="min-h-11 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3 text-left">
      <span className="flex flex-wrap items-center gap-1.5">
        <span className="text-sm font-bold text-[var(--text)]">{n.title}</span>
        <span className="rounded-full bg-[var(--accent)]/10 px-2 py-0.5 text-[11px] font-semibold text-[var(--accent)]">{n.form}</span>
        <span className="rounded-full bg-[var(--surface-2)] px-2 py-0.5 text-[11px] font-semibold text-[var(--dim)]">能力目标 {n.ability}</span>
        {n.status === "待补充" && <StatusBadge status={n.status} />}
      </span>
      <span className="mt-1.5 flex flex-wrap gap-1">
        {n.sourceTags.map((t) => (
          <span key={t} className="rounded-full border border-[var(--border)] px-2 py-0.5 text-[11px] text-[var(--dim)]">{t}</span>
        ))}
        {n.stages.filter((st) => !n.sourceTags.includes(`Stage ${st}`)).map((st) => (
          <span key={st} className="rounded-full border border-[var(--border)] px-2 py-0.5 text-[11px] text-[var(--dim)]">Stage {st}</span>
        ))}
      </span>
      {n.knowledge.length > 0 && (
        <span className="mt-1.5 block font-mono2 text-[11px] leading-4 text-[var(--accent)]">{n.knowledge.join("  ")}</span>
      )}
    </button>
  );

  const explainSeparate = (title: string, reason: string, placement: string) => onOpenNode({
    id: `separate-${title}`, title, cat: "quality", stageLabel: "单独放置（非知识领域）",
    status: "可选扩展", level: "选修",
    positioning: reason, principle: "判据：能回答「这属于哪种工程能力」的进八大领域；属于学习者状态、用户数据、历史文献或检索工具的单独放置。",
    why: reason, implementation: `放置方式：${placement}。它不与八大领域并列，也不计入知识节点计数。`,
    techs: [], knowledge: [], practice: [], acceptance: [],
    sourceTags: ["单独放置"], meta: ["非知识内容"], form: "概念",
  });

  const separateAction = (i: number) => {
    const item = SEPARATE_PLACEMENTS[i];
    if (!item) return;
    if (i === 0) onNavigate("business");
    else if (i === 1) onNavigate("panorama");
    else if (i === 3) onSearch();
    else if (i === 4) {
      setFForm("工具");
      document.getElementById("domain-section")?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else explainSeparate(item.title, item.reason, item.placement);
  };

  const creationDetail = openCreation ? CREATION_STEP_DETAIL[openCreation] : undefined;
  const creationStep = CREATION_FLOW.find((s) => s.no === openCreation);

  return (
    <div>
      <section className="overflow-hidden rounded-3xl border border-[var(--border)] bg-gradient-to-br from-[var(--surface-2)] to-[var(--bg-soft)] p-5 sm:p-7">
        <h1 className="text-2xl font-black text-[var(--accent-deep)] sm:text-3xl">{SYSTEM_NAME}</h1>
        <p className="mt-1 text-xs font-semibold tracking-wide text-[var(--dim)]">{SYSTEM_NAME_EN}</p>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-[var(--text)]">
          <span className="font-bold">根本问题：</span>{FUNDAMENTAL_QUESTION}
        </p>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-[var(--dim)]">
          AI 降低代码生产门槛，提高需求定义、架构判断、上下文管理、结果验证、风险控制的重要性。
          八大领域是唯一一级结构：原有 Stage 0–9、产品 19 步、出海十系统、通识、工具、模板、排错
          已按工程能力溶解进各领域——一个节点一个主归属、跨领域以关系链接，来源只作标签与筛选视角，
          学习者在领域内直接学到原有内容，感知不到两套体系。
        </p>
        <div className="mt-4 grid gap-3 lg:grid-cols-2">
          <div className="rounded-2xl bg-[var(--surface)]/80 p-4">
            <p className="text-xs font-bold text-[var(--dim)]">传统开发</p>
            <p className="mt-2 flex flex-wrap items-center gap-1.5 text-sm font-medium text-[var(--dim)]">
              {TRADITIONAL_FLOW.map((s, i) => (
                <span key={s} className="inline-flex items-center gap-1.5">
                  <span className="rounded-full bg-[var(--surface-2)] px-2.5 py-1">{s}</span>
                  {i < TRADITIONAL_FLOW.length - 1 && <ArrowRight className="h-3.5 w-3.5" aria-hidden />}
                </span>
              ))}
            </p>
          </div>
          <div className="rounded-2xl bg-[var(--surface)] p-4 ring-1 ring-[var(--accent)]">
            <p className="text-xs font-bold text-[var(--accent)]">AI 原生开发（本质转变）</p>
            <p className="mt-2 flex flex-wrap items-center gap-1.5 text-sm font-semibold text-[var(--text)]">
              {AI_NATIVE_FLOW.map((s, i) => (
                <span key={s} className="inline-flex items-center gap-1.5">
                  <span className="rounded-full bg-[var(--accent)]/10 px-2.5 py-1 text-[var(--accent)]">{s}</span>
                  {i < AI_NATIVE_FLOW.length - 1 && <ArrowRight className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden />}
                </span>
              ))}
            </p>
          </div>
        </div>
      </section>

      {/* 贯穿主线十步：19 步为其执行细化 */}
      <section className={`${cardCls} mt-4`} aria-label="完整软件创造流程">
        <SectionHead icon={Rocket} title="贯穿主线 · 完整软件创造流程"
          sub="十步带质量门回路 · 点开每步看产品 19 步执行细化与领域链接" />
        <ol className="grid gap-2 sm:grid-cols-2 xl:grid-cols-5">
          {CREATION_FLOW.map((s) => (
            <li key={s.no}>
              <button type="button" aria-expanded={openCreation === s.no}
                onClick={() => setOpenCreation(openCreation === s.no ? null : s.no)}
                className={`min-h-[118px] w-full rounded-2xl border p-3 text-left ${
                  openCreation === s.no ? "border-[var(--accent)] ring-1 ring-[var(--accent)]"
                  : s.no === "07" ? "border-[#dc2626]/50 bg-[#dc2626]/5" : "border-[var(--border)] bg-[var(--surface-2)]"}`}>
                <p className="flex items-center gap-2">
                  <span className="font-mono2 text-sm font-black text-[var(--accent)]">{s.no}</span>
                  <span className="text-sm font-bold text-[var(--text)]">{s.title}</span>
                </p>
                <p className="mt-1.5 text-xs leading-5 text-[var(--dim)]">{s.domains} · 成果：{s.output}</p>
                {s.no === "07" && <p className="mt-1 text-xs font-bold text-[#dc2626]">质量门：不满足 → 回 06 实现 / 03 规格</p>}
              </button>
            </li>
          ))}
        </ol>
        {creationStep && creationDetail && (
          <div className="mt-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-4">
            <p className="flex flex-wrap items-center gap-2">
              <span className="text-base font-black text-[var(--text)]">
                {creationStep.no} · {creationStep.title}
              </span>
              <span className="text-xs font-semibold text-[var(--dim)]">{creationStep.domains} · 工具：{creationStep.tools}</span>
              <button type="button" onClick={() => onOpenNode(creationStepNode(creationStep))}
                className="ml-auto inline-flex min-h-9 items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-bold text-[var(--text)]">
                本步详情 <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </button>
            </p>
            <p className="mt-1.5 text-sm leading-6 text-[var(--dim)]">
              成果：{creationStep.output}；验收：{creationStep.acceptance}；
              团长订单助手（设计演练）：{creationStep.caseNote}。
              {creationDetail.discipline && <span className="font-semibold text-[var(--text)]"> {creationDetail.discipline}。</span>}
            </p>
            <p className="mt-2 text-xs font-bold text-[var(--dim)]">19 步执行细化（节点主归属领域已标注）</p>
            <div className="mt-1.5 grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
              {creationDetail.steps.map((id) => {
                const n = INTEGRATED_NODES.find((x) => x.key === `pf-step-${id}`);
                return n ? nodeCard(n) : null;
              })}
            </div>
          </div>
        )}
      </section>

      {/* 能力带 L1–L5：证据层 */}
      <section className={`${cardCls} mt-4`} aria-label="五级能力模型">
        <SectionHead icon={GraduationCap} title="五级能力模型 L1–L5"
          sub="由节点掌握分布、实践打卡与 72 题测验证据派生，逐级累进不跳级；自评是起始参考不是判定" />
        <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-5">
          {ABILITY_LEVELS.map((a, i) => {
            const reached = abilityReached[i];
            const isCurrent = i === currentLevel;
            return (
              <div key={a.level} className={`rounded-2xl border p-3.5 ${
                isCurrent ? "border-[var(--accent)] bg-[var(--accent)]/8" : "border-[var(--border)] bg-[var(--surface-2)]"}`}>
                <p className="flex items-center gap-2">
                  <span className={`rounded-full px-2 py-0.5 font-mono2 text-xs font-black ${
                    reached ? "bg-[var(--accent)] text-white" : "bg-[var(--border)] text-[var(--dim)]"}`}>{a.level}</span>
                  <span className="text-sm font-bold text-[var(--text)]">{a.name}</span>
                  {isCurrent && <span className="text-xs font-bold text-[var(--accent)]">当前</span>}
                </p>
                <p className="mt-1.5 text-xs leading-5 text-[var(--dim)]">{a.desc}</p>
                <p className="mt-1 text-xs leading-5 text-[var(--dim)]">证据：{a.evidence}</p>
                <p className="mt-1 text-xs font-semibold" style={{ color: reached ? "#16a34a" : "var(--dim)" }}>
                  {reached ? "已有真实记录支撑" : "尚无记录"}
                </p>
              </div>
            );
          })}
        </div>
        {currentLevel < 0 && (
          <p className="mt-3 text-sm text-[var(--dim)]">
            尚未形成能力记录。判定阈值：L1 收藏/清单或测验答对≥3；L2 打卡≥3 且答对≥6；
            L3 已掌握≥3 节点且跨≥2 领域（或通过 1 个领域结业测评）；L4 已掌握≥8 且跨≥4 领域且打卡≥10（或通过 3 个领域结业测评）；
            L5 领域七/八已掌握≥3 且打卡≥20 且答对≥30。测验与自评在知识地图个人层。
          </p>
        )}
      </section>

      {/* 八大领域 + 筛选视角 */}
      <section className="mt-4" id="domain-section" aria-label="八大知识领域">
        <SectionHead icon={BookOpen} title="八大知识领域"
          sub={`唯一一级结构 · ${INTEGRATED_NODES.length} 个融入节点各有唯一主归属 · Stage/创造流程/能力/形态只是同一批节点的筛选视角`} />
        <div className="mb-3 flex flex-wrap gap-2">
          <label className="flex min-h-11 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5">
            <Search className="h-4 w-4 text-[var(--dim)]" aria-hidden />
            <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="筛选节点"
              placeholder="筛选节点 / ID / 来源…" className="w-40 bg-transparent text-sm text-[var(--text)] outline-none" />
          </label>
          {filterSelect("Stage 视角", fStage, setFStage, ["全部", ...Array.from({ length: 10 }, (_, i) => String(i))])}
          {filterSelect("创造流程", fCreation, setFCreation, ["全部", ...CREATION_FLOW.map((s) => s.no)])}
          {filterSelect("能力等级", fAbility, setFAbility, ["全部", "L1", "L2", "L3", "L4", "L5"])}
          {filterSelect("内容形态", fForm, setFForm, ["全部", "知识", "方法", "工具", "模板", "排错", "场景", "经营", "通识", "概念"])}
          {filtersActive && (
            <button type="button"
              onClick={() => { setFStage("全部"); setFCreation("全部"); setFAbility("全部"); setFForm("全部"); setQ(""); }}
              className="min-h-11 rounded-full border border-[var(--border)] px-4 py-2 text-sm font-semibold text-[var(--text)]">
              清除筛选（命中 {matchedCount} 个节点）
            </button>
          )}
        </div>
        <div className="space-y-3">
          {DOMAIN8.map((d) => {
            const nodes = integratedByDomain(d.no).filter(matchNode);
            if (filtersActive && nodes.length === 0) return null;
            const open = filtersActive || openDomain === d.no;
            const idCount = new Set([
              ...d.modules.flatMap((m) => m.knowledge),
              ...integratedByDomain(d.no).flatMap((n) => n.knowledge),
            ]).size;
            const Icon = ICONS[DOMAINS[d.no - 1]?.icon ?? "layers"] ?? Layers;
            return (
              <article key={d.no} id={`domain-card-${d.no}`} className={`${cardCls} scroll-mt-24`}>
                <button type="button" aria-expanded={open}
                  onClick={() => setOpenDomain(openDomain === d.no ? null : d.no)}
                  className="flex min-h-11 w-full items-start gap-3 text-left">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white"
                    style={{ backgroundColor: CAT[d.cat].color }}>
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="text-base font-black text-[var(--text)] sm:text-lg">
                        领域{DOMAIN_CN[d.no - 1]} · {d.name}
                      </span>
                      {d.gaps.length > 0 && <StatusBadge status="待补充" />}
                    </span>
                    <span className="mt-0.5 block text-sm text-[var(--dim)]">目标：{d.goal}</span>
                    <span className="mt-1 block text-xs leading-5 text-[var(--dim)]">
                      一级模块 {d.modules.length} 个 · 融入节点 {integratedByDomain(d.no).length} 个
                      {filtersActive && `（筛选命中 ${nodes.length} 个）`} · 真实知识 ID {idCount} 个 ·
                      学习路径视角 Stage {d.stages.join("/")}
                    </span>
                  </span>
                  <ChevronRight className={`mt-2 h-5 w-5 shrink-0 text-[var(--dim)] transition ${open ? "rotate-90" : ""}`} aria-hidden />
                </button>
                {open && (
                  <div className="mt-4 border-t border-[var(--border)] pt-4">
                    <p className="text-sm leading-6 text-[var(--text)]"><span className="font-bold">达成结果：</span>{d.outcome}</p>
                    <div className="mt-2.5 grid gap-2 lg:grid-cols-3">
                      <div className="rounded-xl bg-[var(--surface-2)] p-3">
                        <p className="text-xs font-bold text-[var(--dim)]">典型产出</p>
                        <div className="mt-1.5 flex flex-wrap gap-1.5">
                          {d.outputs.map((o) => (
                            <span key={o} className="rounded-full bg-[var(--surface)] px-2.5 py-1 text-xs font-medium text-[var(--text)]">{o}</span>
                          ))}
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#dc2626]/5 p-3">
                        <p className="text-xs font-bold text-[#dc2626]">常见误区</p>
                        <ul className="mt-1 space-y-1 text-xs leading-5 text-[var(--dim)]">
                          {d.pitfalls.map((x) => <li key={x}>· {x}</li>)}
                        </ul>
                      </div>
                      <div className="rounded-xl bg-[var(--surface-2)] p-3">
                        <p className="text-xs font-bold text-[var(--dim)]">与相邻领域边界</p>
                        <p className="mt-1 text-xs leading-5 text-[var(--dim)]">{d.boundary}</p>
                      </div>
                    </div>
                    <p className="mt-2.5 text-xs leading-5 text-[var(--dim)]">
                      <span className="font-bold">融入溯源（标签视角，非独立目录）：</span>{d.sources}
                    </p>
                    {d.gaps.length > 0 && (
                      <div className="mt-2 rounded-xl border border-dashed border-[#dc2626]/40 p-3">
                        <p className="flex flex-wrap items-center gap-2 text-sm font-bold text-[var(--text)]">
                          待补充占位 <StatusBadge status="待补充" />
                        </p>
                        {d.gaps.map((g) => (
                          <p key={g} className="mt-1 text-xs leading-5 text-[var(--dim)]">缺口：{g}</p>
                        ))}
                        <p className="mt-1 text-xs leading-5 text-[var(--dim)]">{d.gapFix}</p>
                      </div>
                    )}
                    {!filtersActive && (
                      <>
                        <p className="mt-3.5 text-xs font-bold text-[var(--dim)]">一级模块</p>
                        <div className="mt-1.5 grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
                          {d.modules.map((m, i) => (
                            <button key={m.name} type="button" onClick={() => onOpenNode(domainModuleNode(d, m, i))}
                              className="min-h-11 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-3 text-left">
                              <span className="flex items-center gap-2">
                                <span className="text-sm font-bold text-[var(--text)]">{m.name}</span>
                                {m.gap && <StatusBadge status="待补充" />}
                              </span>
                              <span className="mt-1 block text-xs leading-5 text-[var(--dim)]">{m.subs.join(" · ")}</span>
                              {m.knowledge.length > 0 && (
                                <span className="mt-1.5 block font-mono2 text-[11px] leading-4 text-[var(--accent)]">
                                  {m.knowledge.join("  ")}
                                </span>
                              )}
                            </button>
                          ))}
                        </div>
                        {d.no === 5 && (
                          <p className="mt-3 rounded-xl bg-[#db2777]/8 p-3 text-sm leading-6 text-[var(--text)]">
                            <span className="font-bold text-[#db2777]">五项重点能力：</span>
                            上下文工程 / 规格驱动开发 / Agent Harness Engineering / 多智能体协作 / 人机协同控制（模块中以 ★ 标注）。
                            AI 方法论、Harness 七件套与治理六环节已作为本领域主体节点融入下方。
                          </p>
                        )}
                      </>
                    )}
                    <p className="mt-3.5 text-xs font-bold text-[var(--dim)]">
                      融入的原有内容节点（{nodes.length} 个 · 一个主归属，来源为标签视角）
                    </p>
                    <div className="mt-1.5 grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
                      {nodes.map(nodeCard)}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
          {filtersActive && matchedCount === 0 && (
            <p className="py-8 text-center text-sm text-[var(--dim)]">
              没有符合筛选的节点。放宽筛选，或搜索知识 ID（如 d6-k3、pf-k-payment）。
            </p>
          )}
        </div>
      </section>

      <GraphView learning={learning.state} onOpenNode={onOpenNode} />

      {/* 对照卡 */}
      <section className="mt-4" aria-label="关键区分对照">
        <SectionHead icon={Layers} title="关键区分" sub="三个必须显式呈现的区分 + 部署模式对比" />
        <div className="grid gap-3 lg:grid-cols-2">
          {CONTRASTS.map((c) => (
            <article key={c.title} className={cardCls}>
              <h3 className="text-base font-black text-[var(--text)]">{c.title}</h3>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {[c.left, c.right].map(([t, body]) => (
                  <div key={t} className="rounded-xl bg-[var(--surface-2)] p-3">
                    <p className="text-sm font-bold text-[var(--accent)]">{t}</p>
                    <p className="mt-1 text-xs leading-5 text-[var(--dim)]">{body}</p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 实战项目递进：场景节点为入口 */}
      <section className={`${cardCls} mt-4`} aria-label="实战项目递进体系">
        <SectionHead icon={Trophy} title="实战项目递进体系"
          sub="六个项目从需求经架构、开发、测试、部署到可运行成果；场景条目（sc-*）已挂为项目入口节点" />
        <ol className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
          {PROJECT_LADDER.map((p) => (
            <li key={p.no} className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-3.5">
              <p className="flex flex-wrap items-center gap-2">
                <span className="font-mono2 text-sm font-black text-[var(--accent)]">P{p.no}</span>
                <span className="text-sm font-bold text-[var(--text)]">{p.name}</span>
                <StatusBadge status={p.status} />
              </p>
              <p className="mt-1 text-xs font-semibold text-[var(--dim)]">{p.domains}</p>
              <p className="mt-1 text-xs leading-5 text-[var(--dim)]">{p.desc}</p>
              {p.no === 3 && (
                <button type="button" onClick={() => onNavigate("projects")}
                  className="mt-2 inline-flex min-h-9 items-center gap-1 rounded-full bg-[var(--accent)] px-3 py-1.5 text-xs font-bold text-white">
                  打开案例与模拟器 <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </button>
              )}
            </li>
          ))}
        </ol>
      </section>

      {/* 单独放置区：确实不能融入的五项（职业矩阵已按融合决策舍弃） */}
      <section className={`${cardCls} mt-4`} aria-label="单独放置区">
        <SectionHead icon={Database} title="单独放置区（确实不能融入的）"
          sub="判据：能回答「属于哪种工程能力」的进领域；学习者状态 / 用户数据 / 历史文献 / 检索工具单独放置并标注理由" />
        <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
          {SEPARATE_PLACEMENTS.map((item, i) => (
            <article key={item.title} className="flex flex-col rounded-2xl border border-dashed border-[var(--border)] bg-[var(--surface-2)] p-3.5">
              <p className="text-sm font-bold text-[var(--text)]">{item.title}</p>
              <p className="mt-1 flex-1 text-xs leading-5 text-[var(--dim)]">
                <span className="font-semibold">为何单独放置：</span>{item.reason}
              </p>
              <p className="mt-1 text-xs leading-5 text-[var(--dim)]">
                <span className="font-semibold">放置方式：</span>{item.placement}
              </p>
              <button type="button" onClick={() => separateAction(i)}
                className="mt-2.5 inline-flex min-h-9 items-center gap-1 self-start rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-bold text-[var(--text)]">
                {item.action} <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </button>
            </article>
          ))}
        </div>
        <p className="mt-3 text-xs leading-5 text-[var(--dim)]">
          除此五项外，不再保留与八大领域并列的 Stage / 19 步 / 十系统 / 通识章节；
          内容治理（时效四层、canonical、时代注脚）作为节点元数据徽标呈现，治理规则本身已融入领域七教学节点。
        </p>
      </section>
      <Legend />
    </div>
  );
}

// ---------------------------------------------------------------- 视图三：实战项目
const FLOW_KIND_COLOR: Record<string, string> = {
  "用户": "#b45309", "前端": "#7c3aed", "API": "#0e7490", "后端": "#0e7490",
  "数据": "#ea580c", "外部": "#db2777", "Worker": "#16a34a",
};
function Projects({ focusFlow, onOpenNode, onNavigate }: {
  focusFlow: string | null;
  onOpenNode: (n: MapNode) => void;
  onNavigate: (v: View, q?: string) => void;
}) {
  const [flowId, setFlowId] = useState(focusFlow ?? CASE_FLOWS[1]?.id ?? "flow-import");
  useEffect(() => { if (focusFlow) setFlowId(focusFlow); }, [focusFlow]);
  const flow = CASE_FLOWS.find((f) => f.id === flowId) ?? CASE_FLOWS[0];
  if (!flow) return null;
  return (
    <div>
      <section className={cardCls}>
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-2xl font-black text-[var(--text)]">{CASE_INTRO.title}</h1>
          <span className="rounded-full bg-[#f59e0b]/15 px-3 py-1 text-xs font-bold text-[#b45309]">{CASE_INTRO.badge}</span>
        </div>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-[var(--dim)]">{CASE_INTRO.desc}</p>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          <div className="rounded-2xl bg-[var(--accent)]/8 p-4">
            <p className="text-sm font-bold text-[var(--accent)]">MVP 三件事</p>
            <ul className="mt-1.5 space-y-1 text-sm text-[var(--text)]">
              {CASE_INTRO.mvp.map((m) => <li key={m} className="flex gap-1.5"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#16a34a]" aria-hidden />{m}</li>)}
            </ul>
          </div>
          <div className="rounded-2xl bg-[#dc2626]/5 p-4">
            <p className="text-sm font-bold text-[#dc2626]">明确不做</p>
            <ul className="mt-1.5 space-y-1 text-sm text-[var(--text)]">
              {CASE_INTRO.notDo.map((m) => <li key={m}>· {m}</li>)}
            </ul>
          </div>
          <div className="rounded-2xl bg-[var(--surface-2)] p-4">
            <p className="text-sm font-bold text-[var(--text)]">关键设计决策</p>
            <ul className="mt-1.5 space-y-1 text-sm leading-6 text-[var(--dim)]">
              {CASE_INTRO.decisions.map((m) => <li key={m}>· {m}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className={`${cardCls} mt-4`} aria-label="功能蓝图">
        <SectionHead icon={Layers} title="18 项功能蓝图及状态"
          sub="11 已设计（演练）/ 5 部分设计 / 2 蓝图扩展（商品、客户管理）——无一标已实现" />
        <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
          {CASE_FEATURES.map((f) => (
            <div key={f.name} className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-3.5">
              <p className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-bold text-[var(--text)]">{f.name}</span>
                <StatusBadge status={f.status} />
              </p>
              <p className="mt-1 font-mono2 text-[11px] leading-4 text-[var(--dim)]">知识锚：{f.anchor}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={`${cardCls} mt-4`} aria-label="五条业务流">
        <SectionHead icon={Rocket} title="五条业务流 · 业务运行与数据流"
          sub="真实用户操作如何穿透整个系统：流程 / 时序 / API / 数据表 / 错误处理 / 验收" />
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="业务流选择">
          {CASE_FLOWS.map((f, i) => (
            <button key={f.id} type="button" role="tab" aria-selected={flowId === f.id}
              onClick={() => setFlowId(f.id)}
              className={`min-h-11 rounded-full px-4 py-2 text-sm font-semibold ${
                flowId === f.id ? "bg-[var(--accent)] text-white" : "border border-[var(--border)] text-[var(--text)]"}`}>
              {i + 1} · {f.title}
            </button>
          ))}
        </div>
        <div className="mt-4 grid gap-4 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <h3 className="text-lg font-black text-[var(--text)]">{flow.title} <span className="text-sm font-medium text-[var(--dim)]">{flow.subtitle}</span></h3>
            <p className="mt-1 text-sm leading-6 text-[var(--dim)]"><span className="font-bold text-[var(--text)]">业务目标：</span>{flow.goal}</p>
            <ol className="mt-3 space-y-0">
              {flow.steps.map((s, i) => (
                <li key={i} className="relative flex gap-3 pb-3">
                  {i < flow.steps.length - 1 && (
                    <span className="absolute left-[15px] top-9 h-[calc(100%-28px)] w-0.5 bg-[var(--border)]" aria-hidden />
                  )}
                  <span className="z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-black text-white"
                    style={{ backgroundColor: FLOW_KIND_COLOR[s.kind] ?? "#1677ff" }}>{i + 1}</span>
                  <div className="min-w-0 pt-0.5">
                    <p className="text-sm font-bold text-[var(--text)]">
                      {s.title}
                      <span className="ml-2 rounded-full px-2 py-0.5 text-[11px] font-semibold text-white"
                        style={{ backgroundColor: FLOW_KIND_COLOR[s.kind] ?? "#1677ff" }}>{s.kind}</span>
                    </p>
                    <p className="text-xs leading-5 text-[var(--dim)]">{s.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="space-y-3">
            {([
              ["前端组件", flow.frontend], ["API 接口（案例设计）", flow.apis],
              ["数据库表（设计）", flow.tables], ["外部服务", flow.external],
              ["错误处理", flow.errors], ["验收标准", flow.acceptance],
            ] as const).map(([label, items]) => (
              <div key={label} className="rounded-2xl bg-[var(--surface-2)] p-3.5">
                <p className="text-xs font-bold text-[var(--dim)]">{label}</p>
                <ul className="mt-1.5 space-y-1 text-sm leading-6 text-[var(--text)]">
                  {items.map((it) => <li key={it} className="flex gap-1.5"><Check className="mt-1 h-4 w-4 shrink-0 text-[#16a34a]" aria-hidden />{it}</li>)}
                </ul>
              </div>
            ))}
            <div className="rounded-2xl bg-[var(--surface-2)] p-3.5">
              <p className="text-xs font-bold text-[var(--dim)]">对应知识条目（真实 ID）</p>
              <p className="mt-1.5 font-mono2 text-xs leading-5 text-[var(--accent)]">{flow.knowledge.join("  ")}</p>
            </div>
          </div>
        </div>
      </section>

      <ProjectWorkbench onOpenNode={onOpenNode} />

      <CaseTrace onOpenNode={onOpenNode} onNavigate={onNavigate} />
      <div className="mt-4">
        <OrderSimulator />
      </div>
      <Legend />
    </div>
  );
}

// ---------------------------------------------------------------- 视图四：开发交付
function Delivery({ onOpenNode }: { onOpenNode: (n: MapNode) => void }) {
  const [step, setStep] = useState(-1);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return;
    if (step >= PIPELINE_STEPS.length - 1) { setRunning(false); return; }
    const t = setTimeout(() => setStep((s) => s + 1), 750);
    return () => clearTimeout(t);
  }, [running, step]);
  const startPipeline = () => { setStep(0); setRunning(true); };

  return (
    <div>
      <section className={cardCls}>
        <SectionHead icon={Code2} title="开发流程" sub="需求 → 任务拆解 → 架构设计 → AI 辅助编码 → 代码审查 → Git 提交 → 测试 → 联调" />
        <ol className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
          {DELIVERY_STAGES.map((n, i) => (
            <li key={n.id}>
              <button type="button" onClick={() => onOpenNode(n)}
                className="min-h-11 w-full rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-3.5 text-left">
                <p className="text-sm font-bold text-[var(--text)]">
                  <span className="mr-1.5 font-mono2 text-[var(--accent)]">{i + 1}</span>{n.title}
                </p>
                <p className="mt-1 text-xs leading-5 text-[var(--dim)]">{n.positioning}</p>
                <p className="mt-1.5 font-mono2 text-[11px] text-[var(--accent)]">{n.knowledge.join("  ")}</p>
              </button>
            </li>
          ))}
        </ol>
      </section>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <section className={cardCls} aria-label="质量保证">
          <SectionHead icon={ShieldCheck} title="质量保证" sub="独立于代码生成的验证体系" />
          <div className="flex flex-wrap gap-1.5">
            {QA_ITEMS.map((q, i) => {
              const n = INTEGRATED_NODES.find((x) => x.key === `qa-${i}`)?.node;
              return n ? (
                <button key={q} type="button" onClick={() => onOpenNode(n)}
                  aria-label={`打开质量节点 ${q}`}
                  className="min-h-11 rounded-full bg-[#475569]/10 px-3.5 py-2 text-sm font-medium text-[var(--text)]">
                  {q}
                </button>
              ) : null;
            })}
          </div>
          <p className="mt-3 text-sm leading-6 text-[var(--dim)]">
            知识锚：<span className="font-mono2 text-xs text-[var(--accent)]">pf-k-test · d8-k1 · d8-k2 · gh-k-golden-tasks · gh-k-review-ci · gh-k-browser-verify</span>。
            现有体系的内容质量门禁（check-content）是真实治理先例，可作教学素材。
          </p>
        </section>
        <section className={cardCls} aria-label="运维体系">
          <SectionHead icon={Server} title="运维体系" sub="长期运行的工程系统" />
          <div className="flex flex-wrap gap-1.5">
            {OPS_ITEMS.map((q, i) => {
              const n = INTEGRATED_NODES.find((x) => x.key === `ops-node-${i}`)?.node;
              return n ? (
                <button key={q} type="button" onClick={() => onOpenNode(n)}
                  aria-label={`打开运维节点 ${q}`}
                  className="min-h-11 rounded-full bg-[#16a34a]/10 px-3.5 py-2 text-sm font-medium text-[var(--text)]">
                  {q}
                </button>
              ) : null;
            })}
          </div>
          <p className="mt-3 text-sm leading-6 text-[var(--dim)]">
            知识锚：<span className="font-mono2 text-xs text-[var(--accent)]">ops-k-logs · ops-k-monitoring · ops-k-backup-drill · ops-k-incident · ops-k-cost-ledger · Stage 9</span>。
          </p>
        </section>
      </div>

      <section className={`${cardCls} mt-4`} aria-label="发布流水线模拟">
        <SectionHead icon={Rocket} title="发布流水线"
          sub="提交 → GitHub → CI → 类型检查 → 测试 → 构建 → 部署 → 迁移 → 健康检查 → 发布"
          right={
            <button type="button" onClick={startPipeline} disabled={running}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-bold text-white disabled:opacity-50">
              <Play className="h-4 w-4" aria-hidden /> {running ? "运行中…" : step >= 0 ? "重新运行模拟" : "运行流水线模拟"}
            </button>
          } />
        <ol className="grid gap-2 sm:grid-cols-3 xl:grid-cols-9">
          {PIPELINE_STEPS.map((s, i) => {
            const done = step > i || (step === PIPELINE_STEPS.length - 1 && !running && step >= i);
            const active = running && step === i;
            return (
              <li key={s.title} className={`rounded-2xl border p-3 text-center ${
                active ? "pipeline-running border-[var(--accent)] bg-[var(--accent)]/8"
                  : done ? "border-[#16a34a]/50 bg-[#16a34a]/8" : "border-[var(--border)] bg-[var(--surface-2)]"}`}>
                <span className={`mx-auto flex h-8 w-8 items-center justify-center rounded-full text-xs font-black text-white ${
                  done ? "bg-[#16a34a]" : active ? "bg-[var(--accent)]" : "bg-[var(--dim)]"}`}>
                  {done ? <Check className="h-4 w-4" aria-hidden /> : i + 1}
                </span>
                <p className="mt-1.5 text-xs font-bold leading-4 text-[var(--text)]">{s.title}</p>
              </li>
            );
          })}
        </ol>
        <div className="mt-3 rounded-xl bg-[#0a1c36] p-3.5 font-mono2 text-xs leading-6 text-[#9cc8ff]" aria-live="polite">
          {step < 0 && <p>$ 等待运行 —— 这是前端模拟动画，不执行真实部署。</p>}
          {PIPELINE_STEPS.slice(0, step + 1).map((s, i) => (
            <p key={s.title}>[{i + 1}/{PIPELINE_STEPS.length}] {s.title}：{s.log}{i < step || !running ? " ✓" : " …"}</p>
          ))}
          {step === PIPELINE_STEPS.length - 1 && !running && <p className="text-[#4ade80]">发布完成（模拟）。真实发布须过上线检查清单 tpl-6。</p>}
        </div>
      </section>

      <section className={`${cardCls} mt-4`} aria-label="部署双方案对比">
        <SectionHead icon={CloudUpload} title="部署架构双方案对比" sub="BaaS / 托管平台 vs 独立云服务器（整合内容，素材来自审计确证条目）" />
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--border)]">
                <th className="py-2.5 pr-3 text-[var(--dim)]">维度</th>
                <th className="py-2.5 pr-3 text-[var(--accent)]">BaaS / 托管平台</th>
                <th className="py-2.5 text-[#16a34a]">独立云服务器</th>
              </tr>
            </thead>
            <tbody>
              {DEPLOY_COMPARE.map((r) => (
                <tr key={r.dim} className="border-b border-[var(--border)]/60 align-top">
                  <td className="py-2.5 pr-3 font-bold text-[var(--text)]">{r.dim}</td>
                  <td className="py-2.5 pr-3 leading-6 text-[var(--dim)]">{r.baas}</td>
                  <td className="py-2.5 leading-6 text-[var(--dim)]">{r.self}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs leading-5 text-[var(--dim)]">
          纪律：应用只绑 127.0.0.1 由反向代理对外；数据库/缓存/面板不开公网；备份异地且恢复演练；日志不打秘密。
          知识锚：<span className="font-mono2 text-[var(--accent)]">tool-20 · tool-21 · tool-23 · tool-24 · tool-25 · d9-k2 · ops-k-server-selection</span>
        </p>
      </section>
      <Legend />
    </div>
  );
}

// ---------------------------------------------------------------- 视图五：商业运营
function Business({ onOpenNode }: { onOpenNode: (n: MapNode) => void }) {
  const [users, setUsers] = useState(1000);
  const [conv, setConv] = useState(3);
  const [price, setPrice] = useState(29);
  const paying = Math.round((users * conv) / 100);
  const mrr = paying * price;
  const slider = (
    label: string, value: number, set: (n: number) => void, min: number, max: number, unit: string,
  ) => (
    <div>
      <label className="flex items-center justify-between text-sm font-semibold text-[var(--text)]">
        {label}
        <span className="font-mono2 text-[var(--accent)]">{value.toLocaleString()}{unit}</span>
      </label>
      <input type="range" min={min} max={max} value={value} aria-label={label}
        onChange={(e) => set(Number(e.target.value))}
        className="mt-1.5 w-full accent-[#1677ff]" />
    </div>
  );
  return (
    <div>
      <section className={cardCls}>
        <SectionHead icon={TrendingUp} title="商业价值与成长" sub="推广增长 · 数据运营 · 迭代规模（收费已在全景第 5 步开发内接好）" />
        <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
          {BUSINESS_PILLARS.map((n) => (
            <button key={n.id} type="button" onClick={() => onOpenNode(n)}
              className="min-h-11 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-4 text-left">
              <p className="text-base font-black text-[var(--text)]">{n.title} <span className="text-xs font-medium text-[var(--dim)]">{n.subtitle}</span></p>
              <p className="mt-1 text-xs leading-5 text-[var(--dim)]">{n.positioning}</p>
              <p className="mt-1.5 font-mono2 text-[11px] text-[var(--accent)]">{n.knowledge.join("  ")}</p>
            </button>
          ))}
        </div>
        <div className="mt-3 grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
          {LIFECYCLE.slice(7).map((s) => (
            <button key={s.node.id} type="button" onClick={() => onOpenNode(s.node)}
              className="min-h-11 rounded-2xl border border-dashed border-[var(--border)] p-3.5 text-left">
              <p className="text-sm font-bold text-[var(--text)]">全景第 {s.num} 步 · {s.node.title}</p>
              <p className="mt-1 text-xs leading-5 text-[var(--dim)]">关口：{s.gate}</p>
            </button>
          ))}
        </div>
      </section>

      <section className={`${cardCls} mt-4`} aria-label="持续运营与商业化子层">
        <SectionHead icon={Globe} title="领域八 · 持续运营与商业化子层"
          sub="原出海经营十系统已按能力拆入领域：市场研究/品牌主归属领域二，AI 生产力/自动化主归属领域五，其余在此子层；易变层复核 2026-12-21，下次 2027-01-21" />
        <ol className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
          {INTEGRATED_NODES.filter((n) => n.sourceTags.some((t) => t.startsWith("十系统"))).map((n) => (
            <li key={n.key}>
              <button type="button" onClick={() => onOpenNode(n.node)}
                className="min-h-11 w-full rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-3.5 text-left">
                <p className="flex flex-wrap items-center gap-1.5">
                  <span className="text-sm font-bold text-[var(--text)]">{n.title}</span>
                  <span className="rounded-full bg-[var(--accent)]/10 px-2 py-0.5 text-[11px] font-semibold text-[var(--accent)]">
                    主归属领域{DOMAIN_CN[n.domain - 1]}
                  </span>
                  <span className="rounded-full border border-[var(--border)] px-2 py-0.5 text-[11px] text-[var(--dim)]">{n.sourceTags[0]}</span>
                </p>
                <p className="mt-1 text-xs leading-5 text-[var(--dim)]">{n.summary}</p>
              </button>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-xs leading-5 text-[var(--dim)]">
          配套已落地：六模式诊断、全球收款决策树与对比表、PAY_WEBHOOK_CHECKS 6 项、90 天计划与经营工作台见下方各区。
        </p>
      </section>

      <BizPlaybook />
      <WorkspaceSection />

      <section className={`${cardCls} mt-4`} aria-label="单位经济模拟器">
        <SectionHead icon={Calculator} title="单位经济模拟器"
          right={<span className="rounded-full bg-[#f59e0b]/15 px-2.5 py-1 text-xs font-bold text-[#b45309]">假设演练 · 非真实营收</span>} />
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="space-y-4">
            {slider("月活跃用户数（假设）", users, setUsers, 100, 50000, " 人")}
            {slider("付费转化率（假设）", conv, setConv, 1, 20, "%")}
            {slider("客单价 / 月（假设）", price, setPrice, 9, 299, " 元")}
          </div>
          <div className="grid grid-cols-3 content-center gap-2 text-center">
            <div className="rounded-2xl bg-[var(--surface-2)] p-4">
              <p className="text-xs text-[var(--dim)]">付费用户（推算）</p>
              <p className="mt-1 text-2xl font-black text-[var(--text)]">{paying.toLocaleString()}</p>
            </div>
            <div className="rounded-2xl bg-[var(--accent)]/8 p-4">
              <p className="text-xs text-[var(--dim)]">月经常性收入 MRR</p>
              <p className="mt-1 text-2xl font-black text-[var(--accent)]">¥{mrr.toLocaleString()}</p>
            </div>
            <div className="rounded-2xl bg-[var(--surface-2)] p-4">
              <p className="text-xs text-[var(--dim)]">年化 ARR（推算）</p>
              <p className="mt-1 text-2xl font-black text-[var(--text)]">¥{(mrr * 12).toLocaleString()}</p>
            </div>
            <p className="col-span-3 text-left text-xs leading-5 text-[var(--dim)]">
              全部输入为假设滑杆，输出为算术推算，不代表任何真实产品数据。真实决策须结合获客成本、留存与
              LTV/CAC（pf-c-breakeven 盈亏平衡、通识单位经济），并用真实转化记录替代假设。
            </p>
          </div>
        </div>
      </section>
      <Legend />
    </div>
  );
}

// ---------------------------------------------------------------- 融合决策台账
function FusionLedger() {
  const [filter, setFilter] = useState<"全部" | Disposition>("全部");
  const groups: Disposition[] = ["融入", "转化", "单独放置", "舍弃"];
  const shown = groups.filter((g) => filter === "全部" || filter === g);
  return (
    <>
      <section className={`${cardCls} mt-4`} aria-label="融合决策台账">
        <SectionHead icon={Layers} title="融合决策台账"
          sub="原体系内容逐项取舍：有用有价值的有机融入，确实不合适的明确舍弃 · 舍弃也是设计决策，不留僵尸入口" />
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5" aria-label="判断框架五问">
          {DECISION_QUESTIONS.map((q, i) => (
            <div key={q.name} className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-3">
              <p className="text-sm font-black text-[var(--text)]">{i + 1}. {q.name}</p>
              <p className="mt-1 text-xs leading-5 text-[var(--dim)]">{q.ask}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="按去向筛选台账">
          {(["全部", ...groups] as const).map((g) => {
            const count = g === "全部" ? INTEGRATION_LEDGER.length
              : INTEGRATION_LEDGER.filter((e) => e.disposition === g).length;
            return (
              <button key={g} type="button" aria-pressed={filter === g} onClick={() => setFilter(g)}
                className={`min-h-11 rounded-full border px-4 text-sm font-bold ${
                  filter === g ? "border-transparent text-white" : "border-[var(--border)] bg-[var(--surface)] text-[var(--text)]"}`}
                style={filter === g ? { background: g === "全部" ? "var(--accent)" : DISPOSITION_COLOR[g] } : undefined}>
                {g} · {count}
              </button>
            );
          })}
        </div>
        {shown.map((g) => (
          <div key={g} className="mt-4">
            <p className="flex items-center gap-2">
              <span className="rounded-full px-2.5 py-0.5 text-xs font-black text-white"
                style={{ background: DISPOSITION_COLOR[g] }}>{g}</span>
              <span className="text-xs text-[var(--dim)]">
                {g === "融入" && "原样进领域，唯一主归属"}
                {g === "转化" && "换形态进体系，不搬原文"}
                {g === "单独放置" && "有价值，但不属知识领域"}
                {g === "舍弃" && "明确不要，已移除入口，仅留此记录"}
              </span>
            </p>
            <div className="mt-2">
              {INTEGRATION_LEDGER.filter((e) => e.disposition === g).map((e) => (
                <div key={e.content}
                  className={`grid gap-1 border-b border-[var(--border)]/60 py-2.5 lg:grid-cols-[1.1fr_1.1fr_1.4fr] lg:gap-3 ${g === "舍弃" ? "opacity-75" : ""}`}>
                  <span className={`text-sm font-bold text-[var(--text)] ${g === "舍弃" ? "line-through decoration-[#dc2626]/60" : ""}`}>
                    {e.content}
                    {g === "舍弃" && <span className="ml-2 rounded-full bg-[#dc2626]/10 px-2 py-0.5 text-[11px] font-black text-[#dc2626] no-underline">已舍弃</span>}
                  </span>
                  <span className="text-sm text-[var(--accent)]">{e.destination}</span>
                  <span className="text-sm leading-6 text-[var(--dim)]">{e.reason}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className={`${cardCls} mt-4`} aria-label="融合完成度与后续批次">
        <SectionHead icon={CheckCircle2} title="融合完成度（诚实口径）"
          sub="431 条以索引 + 提炼覆盖，正文不整库复制是主动决策，不是遗漏" />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {FUSION_COMPLETION.map((c) => (
            <div key={c.layer} className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-4">
              <p className="flex items-center justify-between gap-2">
                <span className="text-sm font-black text-[var(--text)]">{c.layer}</span>
                <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-black text-white ${
                  c.status === "已完成" ? "bg-[#16a34a]" : c.status === "进行中" ? "bg-[#d97706]" : "bg-[#64748b]"}`}>
                  {c.status}
                </span>
              </p>
              <p className="mt-1.5 text-xs leading-5 text-[var(--dim)]">{c.detail}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm font-black text-[var(--text)]">后续批次（按价值排序）</p>
        <ol className="mt-2 space-y-2">
          {FUSION_BATCHES.map((b) => (
            <li key={b.no} className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] px-4 py-2.5">
              <span className="font-mono2 text-sm font-black text-[var(--accent)]">{b.no}</span>
              <span className="flex-1 text-sm text-[var(--text)]">{b.title}</span>
              <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-black text-white ${
                b.status === "进行中" ? "bg-[#d97706]" : "bg-[#64748b]"}`}>{b.status}</span>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}

// ---------------------------------------------------------------- 431 条目索引（融合第 1 批）
function ItemIndexSection({ initialQuery, onOpenNode }: {
  initialQuery: string;
  onOpenNode: (n: MapNode) => void;
}) {
  const [q, setQ] = useState(initialQuery);
  const [domain, setDomain] = useState("全部");
  const [kind, setKind] = useState("全部");
  const [level, setLevel] = useState("全部");
  const [shown, setShown] = useState(80);
  const [selected, setSelected] = useState<ItemRow | null>(null);
  useEffect(() => { setQ(initialQuery); }, [initialQuery]);
  useEffect(() => { setShown(80); }, [q, domain, kind, level]);

  const rows = ITEM_INDEX.filter((r) => {
    if (domain !== "全部" && r[5] !== Number(domain)) return false;
    if (kind !== "全部" && KIND_CN[r[2]] !== kind) return false;
    if (level !== "全部" && r[3] !== level) return false;
    if (q.trim()) {
      const hay = `${r[0]} ${r[1]} ${r[4]} ${r[6]}`.toLowerCase();
      if (!hay.includes(q.trim().toLowerCase())) return false;
    }
    return true;
  });

  const select = (label: string, value: string, set: (v: string) => void, options: string[]) => (
    <label className="flex min-h-11 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 text-sm">
      <span className="shrink-0 font-semibold text-[var(--dim)]">{label}</span>
      <select aria-label={`按${label}筛选条目`} value={value} onChange={(e) => set(e.target.value)}
        className="min-h-9 bg-transparent font-medium text-[var(--text)] outline-none">
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </label>
  );

  const openAssociated = (r: ItemRow) => {
    const byKey = r[10] ? INTEGRATED_NODES.find((n) => n.key === r[10])?.node : undefined;
    if (byKey) { setSelected(null); onOpenNode(byKey); return; }
    const d = DOMAIN8[r[5] - 1];
    if (!d) return;
    const idx = Math.max(0, d.modules.findIndex((m) => m.name === r[6]));
    const m = d.modules[idx];
    if (m) { setSelected(null); onOpenNode(domainModuleNode(d, m, idx)); }
  };

  return (
    <section className={`${cardCls} mt-4`} aria-label="431 条目索引">
      <SectionHead icon={Database} title="431 条目索引 · 逐条主领域"
        sub="原体系 ALL_ITEMS 每条指定唯一主领域，可审计清单；正文提炼进节点十字段，不整库复制" />
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4" aria-label="条目对账面板">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-3">
          <p className="text-xs font-semibold text-[var(--dim)]">提取总数（过滤后）</p>
          <p className="mt-0.5 text-2xl font-black text-[var(--text)]">{ITEM_INDEX.length} 条</p>
          <p className="text-xs text-[var(--dim)]">与门禁锁定 431 条差异 0</p>
        </div>
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-3">
          <p className="text-xs font-semibold text-[var(--dim)]">对账过程</p>
          <p className="mt-0.5 text-sm font-bold leading-6 text-[var(--text)]">
            原始 {ITEM_INDEX_META.rawTotal} − PRUNED {ITEM_INDEX_META.pruned} = {ITEM_INDEX_META.total}
          </p>
          <p className="text-xs text-[var(--dim)]">未确证 {ITEM_INDEX_META.unverified} 条，无编造 id 凑数</p>
        </div>
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-3">
          <p className="text-xs font-semibold text-[var(--dim)]">类别分布（与门禁一致）</p>
          <p className="mt-0.5 text-sm font-bold leading-6 text-[var(--text)]">
            知识 {ITEM_INDEX_META.byKind.knowledge} · 工具 {ITEM_INDEX_META.byKind.tool} · 概念 {ITEM_INDEX_META.byKind.concept}
          </p>
          <p className="text-xs text-[var(--dim)]">
            模板 {ITEM_INDEX_META.byKind.template} · 排错 {ITEM_INDEX_META.byKind.trouble} · 场景 {ITEM_INDEX_META.byKind.scenario}
          </p>
        </div>
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-3">
          <p className="text-xs font-semibold text-[var(--dim)]">领域分布</p>
          <p className="mt-0.5 text-sm font-bold leading-6 text-[var(--text)]">
            {DOMAIN8.map((d) => `${DOMAIN_CN[d.no - 1]} ${ITEM_INDEX.filter((r) => r[5] === d.no).length}`).join(" · ")}
          </p>
          <p className="text-xs text-[var(--dim)]">每条唯一主归属，不重复计数</p>
        </div>
      </div>
      <p className="mt-2 text-xs leading-5 text-[var(--dim)]">{ITEM_INDEX_META.note}</p>

      <div className="mt-3 flex flex-wrap gap-2">
        <label className="flex min-h-11 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5">
          <Search className="h-4 w-4 text-[var(--dim)]" aria-hidden />
          <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="搜索条目 id 与标题"
            placeholder="搜索 id / 标题…" className="w-40 bg-transparent text-sm text-[var(--text)] outline-none" />
        </label>
        {select("主领域", domain, setDomain, ["全部", ...DOMAIN8.map((d) => String(d.no))])}
        {select("类别", kind, setKind, ["全部", "知识", "工具", "概念", "模板", "排错", "场景"])}
        {select("等级", level, setLevel, ["全部", "必备", "常用", "进阶", "选修"])}
      </div>
      <p className="mt-2 text-xs text-[var(--dim)]">
        当前筛选 {rows.length} 条（索引共 {ITEM_INDEX.length} 条），已显示 {Math.min(shown, rows.length)} 条，点击行查看归位详情。
      </p>
      <div className="mt-3 hidden gap-3 border-b border-[var(--border)] pb-2 text-xs font-bold text-[var(--dim)] lg:grid lg:grid-cols-[170px_1.4fr_70px_60px_170px_1fr]">
        <span>条目 ID</span><span>标题</span><span>类别</span><span>等级</span><span>主领域</span><span>所属节点（模块）</span>
      </div>
      <div>
        {rows.slice(0, shown).map((r) => (
          <button key={r[0]} type="button" onClick={() => setSelected(r)}
            aria-label={`查看条目 ${r[0]} ${r[1]}`}
            className="mb-2 grid w-full gap-1 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-3.5 text-left lg:mb-0 lg:grid-cols-[170px_1.4fr_70px_60px_170px_1fr] lg:items-start lg:gap-3 lg:rounded-none lg:border-0 lg:border-b lg:border-[var(--border)]/60 lg:bg-transparent lg:px-0 lg:py-2.5">
            <span className="font-mono2 text-xs font-semibold leading-5 text-[var(--accent)]">{r[0]}</span>
            <span className="text-sm font-bold leading-5 text-[var(--text)]">{r[1]}</span>
            <span className="text-xs text-[var(--dim)]">{KIND_CN[r[2]]}</span>
            <span className="text-xs text-[var(--dim)]">{r[3]}</span>
            <span className="text-xs font-bold" style={{ color: CAT[DOMAIN8[r[5] - 1]?.cat ?? "product"].color }}>
              领域{DOMAIN_CN[r[5] - 1]} · {DOMAIN8[r[5] - 1]?.name}
            </span>
            <span className="text-xs leading-5 text-[var(--dim)]">{r[6]}</span>
          </button>
        ))}
        {rows.length === 0 && (
          <p className="py-8 text-center text-sm text-[var(--dim)]">
            没有符合筛选的条目。放宽筛选，或搜索真实 id（如 d6-k3、gh-k-harness-map、pf-k-payment）。
          </p>
        )}
      </div>
      {shown < rows.length && (
        <button type="button" onClick={() => setShown((v) => v + 120)}
          className="mt-3 inline-flex min-h-11 items-center gap-1 rounded-full border border-[var(--border)] px-4 py-2 text-sm font-semibold text-[var(--text)]">
          显示更多（剩余 {rows.length - shown} 条） <ChevronRight className="h-4 w-4" aria-hidden />
        </button>
      )}

      {selected && (
        <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={`条目 ${selected[0]}`}>
          <button type="button" aria-label="关闭条目详情" onClick={() => setSelected(null)}
            className="absolute inset-0 h-full w-full cursor-default bg-[#04122b]/50" />
          <div className="absolute inset-x-0 bottom-0 max-h-[88dvh] overflow-y-auto rounded-t-3xl bg-[var(--surface)] p-5 pb-safe sm:inset-x-auto sm:right-0 sm:top-0 sm:h-full sm:max-h-none sm:w-[440px] sm:rounded-none">
            <div className="flex items-start gap-3">
              <div className="min-w-0 flex-1">
                <p className="font-mono2 text-xs font-semibold text-[var(--accent)]">{selected[0]}</p>
                <h3 className="mt-0.5 text-xl font-bold leading-7 text-[var(--text)]">{selected[1]}</h3>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  <span className="rounded-full bg-[var(--accent)]/10 px-2 py-0.5 text-xs font-semibold text-[var(--accent)]">
                    {KIND_CN[selected[2]]} · {selected[3]}
                  </span>
                  <span className="rounded-full bg-[var(--surface-2)] px-2 py-0.5 text-xs font-semibold text-[var(--dim)]">
                    去向：{selected[2] === "knowledge" ? "融入（进领域节点）" : "转化（挂节点字段/产出物）"}
                  </span>
                </div>
              </div>
              <button type="button" onClick={() => setSelected(null)} aria-label="关闭"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text)]">
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>
            <dl className="mt-5 space-y-3.5 text-sm leading-6">
              <div>
                <dt className="text-xs font-bold tracking-wide text-[var(--dim)]">主领域（唯一主归属）</dt>
                <dd className="mt-0.5 font-bold text-[var(--text)]">
                  领域{DOMAIN_CN[selected[5] - 1]} · {DOMAIN8[selected[5] - 1]?.name}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold tracking-wide text-[var(--dim)]">所属节点（模块）</dt>
                <dd className="mt-0.5 text-[var(--text)]">{selected[6]}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold tracking-wide text-[var(--dim)]">来源文件 / 集合</dt>
                <dd className="mt-0.5 font-mono2 text-xs leading-5 text-[var(--text)]">
                  {selected[7]} · {selected[8]}（原类别：{selected[4]}）
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold tracking-wide text-[var(--dim)]">归位依据</dt>
                <dd className="mt-0.5 text-[var(--text)]">{selected[9]}</dd>
              </div>
              {selected[2] === "template" && TEMPLATE_PURPOSE[selected[0]] && (
                <div>
                  <dt className="text-xs font-bold tracking-wide text-[var(--dim)]">模板用途</dt>
                  <dd className="mt-0.5 text-[var(--text)]">{TEMPLATE_PURPOSE[selected[0]]?.purpose}</dd>
                </div>
              )}
              <p className="text-xs leading-5 text-[var(--dim)]">
                条目正文不整库复制：索引保证可追溯到原体系条目，提炼内容进入所属节点的十字段学习。
              </p>
            </dl>
            <button type="button" onClick={() => openAssociated(selected)}
              className="mt-5 inline-flex min-h-11 items-center gap-1 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white">
              打开所属节点 <ArrowRight className="h-4 w-4" aria-hidden />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

// ---------------------------------------------------------------- 视图六：知识地图
function Roadmap({ initialQuery, onOpenNode, personal, learning, onNavigate }: {
  initialQuery: string;
  onOpenNode: (n: MapNode) => void;
  personal: PersonalApi;
  learning: LearningApi;
  onNavigate: (v: View, q?: string) => void;
}) {
  const [q, setQ] = useState(initialQuery);
  const [domain, setDomain] = useState("全部");
  const [source, setSource] = useState("全部");
  const [form, setForm] = useState("全部");
  const [status, setStatus] = useState("全部");
  useEffect(() => { setQ(initialQuery); }, [initialQuery]);

  const sourceOf = (n: IntegratedNode) => {
    const t = n.sourceTags.join(" ");
    if (t.includes("19步")) return "19 步";
    if (t.includes("十系统")) return "十系统";
    if (t.includes("通识")) return "通识";
    if (n.form === "工具") return "工具";
    if (n.form === "模板") return "模板";
    if (n.form === "排错") return "排错";
    if (n.form === "场景") return "场景";
    if (t.includes("AI 方法论")) return "AI 方法论";
    if (n.stages.length > 0) return "Stage";
    return "其他";
  };
  const rows = INTEGRATED_NODES.filter((n) => {
    if (domain !== "全部" && n.domain !== Number(domain)) return false;
    if (source !== "全部" && sourceOf(n) !== source) return false;
    if (form !== "全部" && n.form !== form) return false;
    if (status !== "全部" && n.status !== status) return false;
    if (q.trim()) {
      const hay = `${n.title} ${n.summary} ${n.sourceTags.join(" ")} ${n.knowledge.join(" ")} 领域${DOMAIN_CN[n.domain - 1]}`.toLowerCase();
      if (!hay.includes(q.trim().toLowerCase())) return false;
    }
    return true;
  }).sort((a, b) => a.domain - b.domain || a.title.localeCompare(b.title, "zh"));

  const select = (label: string, value: string, set: (v: string) => void, options: string[]) => (
    <label className="flex min-h-11 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 text-sm">
      <span className="shrink-0 font-semibold text-[var(--dim)]">{label}</span>
      <select aria-label={`按${label}筛选`} value={value} onChange={(e) => set(e.target.value)}
        className="min-h-9 bg-transparent font-medium text-[var(--text)] outline-none">
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </label>
  );

  return (
    <div>
      <section className={cardCls}>
        <SectionHead icon={MapIcon} title="知识地图 · 融合映射表"
          sub={`主归属领域为第一列，来源为筛选列 · 每节点一行共 ${INTEGRATED_NODES.length} 行，不重复计数 · 只引用审计确证 ID`} />
        <div className="flex flex-wrap gap-2">
          <label className="flex min-h-11 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5">
            <Search className="h-4 w-4 text-[var(--dim)]" aria-hidden />
            <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="搜索映射表"
              placeholder="搜索节点 / 知识 ID…" className="w-40 bg-transparent text-sm text-[var(--text)] outline-none" />
          </label>
          {select("主归属领域", domain, setDomain, ["全部", ...DOMAIN8.map((d) => String(d.no))])}
          {select("来源视角", source, setSource, ["全部", "Stage", "19 步", "十系统", "通识", "AI 方法论", "工具", "模板", "排错", "场景"])}
          {select("内容形态", form, setForm, ["全部", "知识", "方法", "工具", "模板", "排错", "场景", "经营", "通识", "概念"])}
          {select("状态", status, setStatus, ["全部", "已映射", "部分映射", "待补充"])}
        </div>
        <p className="mt-2 text-xs text-[var(--dim)]">
          领域编号：{DOMAIN8.map((d) => `${d.no}=${d.name}`).join("；")}。当前显示 {rows.length} 行，点击行打开节点详情。
        </p>
        <div className="mt-3 hidden gap-3 border-b border-[var(--border)] pb-2 text-xs font-bold text-[var(--dim)] lg:grid lg:grid-cols-[150px_1.2fr_1fr_110px_1fr_90px]">
          <span>主归属领域</span><span>节点</span><span>来源视角（标签）</span>
          <span>形态 / 能力</span><span>知识条目（真实 ID）</span><span>状态</span>
        </div>
        <div>
          {rows.map((n) => (
            <button key={n.key} type="button" onClick={() => onOpenNode(n.node)}
              className="mb-2 grid w-full gap-1 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-3.5 text-left lg:mb-0 lg:grid-cols-[150px_1.2fr_1fr_110px_1fr_90px] lg:items-start lg:gap-3 lg:rounded-none lg:border-0 lg:border-b lg:border-[var(--border)]/60 lg:bg-transparent lg:px-0 lg:py-2.5">
              <span className="text-xs font-bold" style={{ color: CAT[DOMAIN8[n.domain - 1]?.cat ?? "product"].color }}>
                领域{DOMAIN_CN[n.domain - 1]} · {DOMAIN8[n.domain - 1]?.name}
              </span>
              <span className="text-sm font-bold text-[var(--text)]">{n.title}</span>
              <span className="flex flex-wrap gap-1">
                {n.sourceTags.map((t) => (
                  <span key={t} className="rounded-full border border-[var(--border)] px-2 py-0.5 text-[11px] text-[var(--dim)]">{t}</span>
                ))}
                {n.stages.filter((st) => !n.sourceTags.includes(`Stage ${st}`)).map((st) => (
                  <span key={st} className="rounded-full border border-[var(--border)] px-2 py-0.5 text-[11px] text-[var(--dim)]">Stage {st}</span>
                ))}
              </span>
              <span className="text-xs text-[var(--dim)]">{n.form} · {n.ability}</span>
              <span className="font-mono2 text-xs leading-5 text-[var(--accent)]">
                {n.knowledge.length ? n.knowledge.join("  ") : "—（无确证条目）"}
              </span>
              <span><StatusBadge status={n.status} /></span>
            </button>
          ))}
          {rows.length === 0 && (
            <p className="py-8 text-center text-sm text-[var(--dim)]">
              没有符合筛选的节点。放宽筛选条件，或搜索知识 ID（如 d6-k3、pf-k-payment）。
            </p>
          )}
        </div>
        <p className="mt-3 text-xs leading-5 text-[var(--dim)]">
          融合口径：每条原有内容只有一个主归属领域，跨领域以关系类型（前置/组成/实现/应用/对比/替代/风险）链接；
          Stage 是学习路径视角、19 步是创造流程执行视角、十系统是经营视角，均以标签与筛选存在，不再是并列目录。
          已精简 ID 一律用承接 ID（如 d10-k5→pf-k-growth）。进度分母（162/76/60/24/72）不因融合改变。
        </p>
      </section>

      <MappingTable onNavigate={(q: string) => {
        document.getElementById("item-index-anchor")?.scrollIntoView({ behavior: "smooth" });
        setQ(q);
      }} />

      <div id="item-index-anchor" className="scroll-mt-24">
        <ItemIndexSection initialQuery={initialQuery} onOpenNode={onOpenNode} />
      </div>

      <ProgressOverview learning={learning.state} personal={personal.state} onNavigate={onNavigate} />

      <ReviewSection learning={learning.state} personal={personal.state}
        onOpenNode={onOpenNode} onNavigate={onNavigate} />

      <FusionLedger />

      <QuizAndSelf personal={personal} onOpenNode={onOpenNode} />

      <DomainExams />

      <TemplateLibrary />

      <ExportPanel learning={learning.state} personal={personal.state} />

      <FreshnessQueue onNavigate={onNavigate} />

      <BackupPanel />

      <OriginalIndex onOpenNode={onOpenNode} />

      <section className={`${cardCls} mt-4`} aria-label="覆盖缺口清单">
        <SectionHead icon={ShieldCheck} title="知识覆盖缺口" sub="P0 阻断教学闭环 / P1 影响完整度 / P2 扩展 · 诚实标注，不假装已覆盖" />
        <div className="grid gap-3 lg:grid-cols-3">
          {(["P0", "P1", "P2"] as const).map((p) => (
            <div key={p} className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-4">
              <p className="flex items-center gap-2">
                <span className={`rounded-full px-2.5 py-0.5 font-mono2 text-xs font-black text-white ${
                  p === "P0" ? "bg-[#dc2626]" : p === "P1" ? "bg-[#d97706]" : "bg-[#64748b]"}`}>{p}</span>
                <span className="text-sm font-bold text-[var(--text)]">
                  {p === "P0" ? "阻断教学闭环" : p === "P1" ? "影响完整度" : "扩展项"}
                </span>
              </p>
              <ul className="mt-2.5 space-y-2.5">
                {GAPS.filter((g) => g.priority === p).map((g) => (
                  <li key={g.title} className="text-sm leading-6">
                    <span className="font-medium text-[var(--text)]">{g.title}</span>
                    <span className="block text-xs leading-5 text-[var(--dim)]">补法：{g.fix}</span>
                    <span className="mt-0.5 inline-block rounded-full px-2 py-0.5 text-[11px] font-bold"
                      style={{
                        color: g.status === "已补齐" ? "#16a34a" : g.status === "部分补齐" ? "#d97706" : "#dc2626",
                        backgroundColor: g.status === "已补齐" ? "#16a34a1a" : g.status === "部分补齐" ? "#d977061a" : "#dc26261a",
                      }}>
                      状态：{g.status}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <Legend />
    </div>
  );
}

// ---------------------------------------------------------------- 应用外壳
export function App() {
  const [view, setView] = useState<View>("panorama");
  const [dark, setDark] = useState(false);
  const [node, setNodeState] = useState<MapNode | null>(null);
  const [nodeStack, setNodeStack] = useState<MapNode[]>([]);
  const lastFocusRef = useRef<HTMLElement | null>(null);
  const setNode = useCallback((n: MapNode | null) => {
    if (n) {
      if (!node) lastFocusRef.current = document.activeElement as HTMLElement | null;
      setNodeState((cur) => {
        if (cur && cur.id !== n.id) setNodeStack((st) => [...st.slice(-9), cur]);
        return n;
      });
    } else {
      setNodeState(null); setNodeStack([]);
      lastFocusRef.current?.focus?.();
    }
  }, [node]);
  const backNode = useCallback(() => {
    setNodeStack((st) => {
      const prev = st[st.length - 1];
      if (prev) setNodeState(prev);
      return st.slice(0, -1);
    });
  }, []);
  const [searchOpen, setSearchOpen] = useState(false);
  const [focusDomain, setFocusDomain] = useState<number | null>(null);
  const [focusFlow, setFocusFlow] = useState<string | null>(null);
  const [roadmapQuery, setRoadmapQuery] = useState("");
  const learning = useLearning();
  const personal = usePersonal();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typing = target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement
        || target instanceof HTMLSelectElement || target?.isContentEditable;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault(); setSearchOpen(true);
      } else if (e.key === "/" && !typing) {
        e.preventDefault(); setSearchOpen(true);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const navigate = useCallback((v: View, q?: string) => {
    setNode(null);
    setView(v);
    if (v === "roadmap") setRoadmapQuery(q ?? "");
    window.scrollTo({ top: 0 });
  }, []);

  const openDomain = useCallback((no: number) => {
    setFocusDomain(no);
    setView("knowledge");
    window.scrollTo({ top: 0 });
  }, []);

  const pickSearch = useCallback((nodeId: string) => {
    setSearchOpen(false);
    if (nodeId.startsWith("item:")) {
      setRoadmapQuery(nodeId.slice(5));
      setView("roadmap");
      window.scrollTo({ top: 0 });
      return;
    }
    if (nodeId.startsWith("template:")) {
      setRoadmapQuery(nodeId.slice(9));
      setView("roadmap");
      window.scrollTo({ top: 0 });
      return;
    }
    if (nodeId.startsWith("case:")) {
      const fid = nodeId.slice(5);
      setFocusFlow(fid === "features" ? null : fid);
      setView("projects");
      window.scrollTo({ top: 0 });
      return;
    }
    const n = NODE_BY_ID.get(nodeId);
    if (n) setNode(n);
  }, []);

  return (
    <div className={dark ? "app-dark" : ""}>
      <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
        {/* 顶部深蓝导航 */}
        <header className="sticky top-0 z-40 bg-[var(--nav-bg)] pt-safe shadow-md">
          <div className="mx-auto flex max-w-[1560px] flex-wrap items-center gap-x-2 gap-y-1.5 px-3 py-2.5 sm:px-5">
            <button type="button" onClick={() => navigate("panorama")} aria-label="Alvibecoding 回到全景图"
              className="flex min-h-11 shrink-0 items-center gap-2 rounded-full pr-1 text-white">
              <BrandMark className="h-9 w-9 shrink-0" />
              <span className="text-lg font-bold tracking-tight">Alvibecoding</span>
            </button>
            <nav className="order-3 grid w-full grid-cols-3 gap-1 lg:order-2 lg:flex lg:w-auto lg:flex-1 lg:items-center" aria-label="主导航">
              {NAV.map((item) => (
                <button key={item.id} type="button" onClick={() => navigate(item.id)}
                  aria-current={view === item.id ? "page" : undefined}
                  className={`min-h-11 shrink-0 rounded-full px-2.5 py-2 text-center text-[13px] font-semibold transition sm:px-4 sm:text-sm ${
                    view === item.id ? "bg-[#1677ff] text-white" : "text-[#c7dcff] hover:bg-white/10"}`}>
                  {item.label}
                </button>
              ))}
            </nav>
            <div className="order-2 ml-auto flex items-center gap-2 lg:order-3 lg:ml-0">
            <button type="button" onClick={() => setSearchOpen(true)} aria-label="搜索知识"
              className="flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-white/12 px-3.5 py-2 text-sm text-[#c7dcff] ring-1 ring-white/20">
              <Search className="h-4 w-4" aria-hidden />
              <span className="hidden md:inline">搜索知识… <kbd className="rounded bg-white/15 px-1 text-[10px]">⌘K</kbd></span>
            </button>
            <button type="button" onClick={() => setDark((d) => !d)}
              aria-label={dark ? "切换浅色模式" : "切换深色模式"}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[#c7dcff] ring-1 ring-white/20">
              {dark ? <Sun className="h-5 w-5" aria-hidden /> : <Moon className="h-5 w-5" aria-hidden />}
            </button>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-[1560px] px-3 pb-8 pt-4 sm:px-5">
          {view === "panorama" && (
            <Panorama dark={dark} learning={learning} personal={personal} onOpenNode={setNode} onNavigate={navigate} onDomain={openDomain} />
          )}
          {view === "knowledge" && (
            <Knowledge learning={learning} personal={personal} onOpenNode={setNode} focusDomain={focusDomain} onNavigate={navigate} onSearch={() => setSearchOpen(true)} />
          )}
          {view === "projects" && <Projects focusFlow={focusFlow} onOpenNode={setNode} onNavigate={navigate} />}
          {view === "delivery" && <Delivery onOpenNode={setNode} />}
          {view === "business" && <Business onOpenNode={setNode} />}
          {view === "roadmap" && <Roadmap initialQuery={roadmapQuery} onOpenNode={setNode} personal={personal} learning={learning} onNavigate={navigate} />}
        </main>

        {/* 深蓝页脚 */}
        <footer className="bg-[var(--nav-bg)] pb-safe text-white">
          <div className="mx-auto flex max-w-[1560px] flex-wrap items-center gap-3 px-5 py-6">
            <p className="flex items-center gap-2 text-base font-bold">
              <Sparkles className="h-5 w-5 text-[#fbbf24]" aria-hidden />
              Alvibecoding — 让每个人都能掌握全栈开发，独立创造产品，走向全球市场！
            </p>
            <div className="ml-auto flex flex-wrap gap-2">
              {["系统化学习", "实战驱动", "持续成长"].map((t) => (
                <span key={t} className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-medium">
                  <CheckCircle2 className="h-4 w-4 text-[#4ade80]" aria-hidden /> {t}
                </span>
              ))}
            </div>
            <p className="w-full text-xs leading-5 text-[#93b4e8]">
              内容依据 AIvibecoding 只读审计（2026-12-23）：知识 ID 只引用确证条目，团长订单助手为设计演练案例（虚构），
              模拟器与单位经济均为假设演练；工具价格等易变信息复核日期 2026-12-21，以官网为准。
            </p>
          </div>
        </footer>

        {node && (
          <NodeDrawer node={node} learning={learning} onClose={() => setNode(null)} onBack={nodeStack.length ? backNode : null} onNavigate={navigate} onOpenNode={setNode} />
        )}
        {searchOpen && <SearchOverlay onClose={() => setSearchOpen(false)} onPick={pickSearch} />}
      </div>
    </div>
  );
}
