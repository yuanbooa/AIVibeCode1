// 全面补齐功能区：测验题库（服务端判分）/ 模板全文与变量填充 / 经营工作台 /
// 六模式诊断与全球收款决策树与 90 天计划 / 原文三包小节索引 / 任务映射表。
import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api, type ApiResponse } from "./api";
import { actionFields } from "@hatch/space-sdk/fields" with { type: "macro" };
import type { Actions } from "../../server/src/actions";
import {
  ABILITY_LEVELS, DOMAIN8, DOMAIN_CN, INTEGRATED_NODES, MAPPING_DOMAIN, MAPPING_ROWS,
  STATUS_COLOR, type MapNode,
} from "./data";
import { BIZ_MODES, BIZ_QUESTIONS, PAY_COMPARE, PAY_QUESTIONS, PAY_WEBHOOK_CHECKS, PLAN90 } from "./biz-detail";
import { BIZ_TEMPLATES_FULL, TEMPLATE_ITEMS_FULL } from "./template-library";
import { ORIGINAL_SECTIONS } from "./original-index";
import { AUTOMATION_WORKFLOWS } from "./item-index";
import {
  ArrowRight, BookOpen, Check, ClipboardList, GraduationCap, MapIcon,
  Bot, Rocket, Search, ShieldCheck, Sparkles, type SvgIcon
} from "./icons";

const FIELDS = actionFields<typeof Actions>();

export const cardCls = "rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5 shadow-[0_2px_14px_rgba(11,61,145,0.06)]";

export function SectionHead({ icon: Icon, title, sub, right }: {
  icon: SvgIcon; title: string; sub?: string; right?: React.ReactNode;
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

export type Personal = ApiResponse<typeof api, "getPersonalState">;
export const EMPTY_PERSONAL: Personal = {
  selfAssessments: [], exams: [],
  quiz: { total: 72, answered: 0, correct: 0, wrongIds: [], results: [] },
};
export function usePersonal() {
  const queryClient = useQueryClient();
  const query = useQuery({ queryKey: ["personal"], queryFn: () => api.getPersonalState({}) });
  const apply = (data: Personal) => queryClient.setQueryData(["personal"], data);
  const setSelf = useMutation({
    mutationFn: (args: { domain: number; level: number }) => api.setSelfAssessment(args),
    onSuccess: apply,
  });
  return { state: query.data ?? EMPTY_PERSONAL, setSelf };
}
export type PersonalApi = ReturnType<typeof usePersonal>;

const inputCls = "min-h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text)] outline-none";
const btnCls = "inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-bold text-white disabled:opacity-50";
const ghostBtn = "inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[var(--border)] px-4 py-2 text-sm font-semibold text-[var(--text)]";

// ---------------------------------------------------------------- 测验 + 自评 + 诊断
const STAGE_DOMAINS: Record<number, number[]> = {
  0: [1, 5], 1: [4, 1], 2: [4, 3], 3: [4, 3, 7], 4: [4, 3, 6],
  5: [6], 6: [8], 7: [7, 5], 8: [6, 5], 9: [8, 7],
};

export function QuizAndSelf({ personal, onOpenNode }: {
  personal: PersonalApi;
  onOpenNode: (n: MapNode) => void;
}) {
  const [domain, setDomain] = useState(5);
  const [part, setPart] = useState("全部");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [choice, setChoice] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [result, setResult] = useState<ApiResponse<typeof api, "submitQuizAnswer"> | null>(null);
  const queryClient = useQueryClient();
  const questionsQ = useQuery({
    queryKey: ["quiz-questions"],
    queryFn: () => api.listQuizQuestions({}),
  });
  const submit = useMutation({
    mutationFn: (args: { quizId: string; choice: number }) => api.submitQuizAnswer(args),
    onSuccess: (data) => {
      setResult(data);
      queryClient.setQueryData(["personal"], data.personal);
    },
  });
  const questions = questionsQ.data?.questions ?? [];
  const shown = questions.filter((q) => part === "全部" || q.part === part);
  const active = questions.find((q) => q.id === activeId) ?? null;
  const resultById = new Map(personal.state.quiz.results.map((r) => [r.quizId, r]));
  const selfLevel = personal.state.selfAssessments.find((a) => a.domain === domain)?.level ?? 0;

  const wrongQuestions = questions.filter((q) => personal.state.quiz.wrongIds.includes(q.id));
  const wrongByDomain = new Map<number, number>();
  for (const q of wrongQuestions) {
    for (const d of STAGE_DOMAINS[q.stageNo] ?? []) {
      wrongByDomain.set(d, (wrongByDomain.get(d) ?? 0) + 1);
    }
  }
  const weakest = [...wrongByDomain.entries()].sort((a, b) => b[1] - a[1])[0];
  const lowestSelf = [...personal.state.selfAssessments].sort((a, b) => a.level - b.level)[0];

  const openWrongNode = (itemId: string | null, stageNo: number) => {
    const byItem = itemId
      ? INTEGRATED_NODES.find((n) => n.knowledge.includes(itemId))
      : undefined;
    const byStage = INTEGRATED_NODES.find((n) => n.key === `stage-${stageNo}`);
    const target = byItem ?? byStage;
    if (target) onOpenNode(target.node);
  };

  return (
    <>
      <section className={`${cardCls} mt-4`} aria-label="能力证据层与自评">
        <SectionHead icon={GraduationCap} title="能力证据层 · 72 题测验与 L1–L5 自评"
          sub="题目与答案在服务端判分，答错先给提示与解析，错题回流到对应节点复习" />
        <div className="grid gap-2 sm:grid-cols-3">
          {[
            ["原文测验", 30, "Stage 0–9 每阶段 3 题，挂阶段溶解节点"],
            ["阶段互动练习", 30, "Stage 0–9 每阶段 3 题，挂阶段节点实践"],
            ["条目练习", 12, "4 个场景条目各 3 题，挂场景节点"],
          ].map(([name, count, mount]) => (
            <button key={name as string} type="button" aria-pressed={part === name}
              onClick={() => setPart(part === name ? "全部" : (name as string))}
              className={`rounded-2xl border p-4 text-left ${part === name ? "border-[var(--accent)] bg-[var(--accent)]/8" : "border-[var(--border)] bg-[var(--surface-2)]"}`}>
              <span className="flex items-center justify-between gap-2">
                <span className="text-sm font-black text-[var(--text)]">{name}</span>
                <span className="rounded-full bg-[var(--accent)] px-2.5 py-0.5 text-xs font-black text-white">{count} 题</span>
              </span>
              <span className="mt-1.5 block text-xs leading-5 text-[var(--dim)]">{mount}</span>
            </button>
          ))}
        </div>
        <p className="mt-2 text-sm text-[var(--dim)]" aria-live="polite">
          已答 {personal.state.quiz.answered}/{personal.state.quiz.total} · 答对 {personal.state.quiz.correct} ·
          错题 {personal.state.quiz.wrongIds.length}（重答答对后自动移出错题）
        </p>

        <div className="mt-3 grid gap-3 lg:grid-cols-[1fr_1.2fr]">
          <div className="max-h-[420px] overflow-y-auto rounded-2xl border border-[var(--border)] p-2" aria-label="题目列表">
            {questionsQ.isPending && <p className="p-3 text-sm text-[var(--dim)]">题目加载中…</p>}
            {shown.map((q) => {
              const r = resultById.get(q.id);
              return (
                <button key={q.id} type="button" aria-pressed={activeId === q.id}
                  onClick={() => { setActiveId(q.id); setChoice(null); setResult(null); setShowHint(false); }}
                  className={`flex min-h-11 w-full items-start gap-2 rounded-xl px-3 py-2.5 text-left ${activeId === q.id ? "bg-[var(--accent)]/10" : "hover:bg-[var(--surface-2)]"}`}>
                  <span className={`mt-0.5 shrink-0 rounded-full px-2 py-0.5 text-[11px] font-bold ${
                    r ? (r.correct ? "bg-[#16a34a]/15 text-[#16a34a]" : "bg-[#dc2626]/12 text-[#dc2626]")
                      : "bg-[var(--surface-2)] text-[var(--dim)]"}`}>
                    {r ? (r.correct ? "已答对" : "错题") : q.part}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold leading-5 text-[var(--text)]">{q.question}</span>
                    <span className="block text-xs text-[var(--dim)]">{q.sectionLabel}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-4" aria-label="答题区">
            {!active && <p className="text-sm leading-6 text-[var(--dim)]">从左侧选一道题开始。答案在服务端判分，提交后才显示解析；答错的题会进入错题回流，并推荐复习节点。</p>}
            {active && (
              <div>
                <p className="text-xs font-bold text-[var(--accent)]">{active.part} · Stage {active.stageNo} · {active.sectionLabel}</p>
                <p className="mt-1.5 text-base font-bold leading-7 text-[var(--text)]">{active.question}</p>
                <div className="mt-3 space-y-2" role="radiogroup" aria-label="选项">
                  {active.options.map((opt, i) => {
                    const isChosen = choice === i;
                    const isCorrect = result !== null && result.correctIndex === i;
                    const isWrongChosen = result !== null && isChosen && !result.correct;
                    return (
                      <button key={i} type="button" role="radio" aria-checked={isChosen}
                        onClick={() => setChoice(i)}
                        className={`flex min-h-11 w-full items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-sm leading-6 ${
                          isCorrect ? "border-[#16a34a] bg-[#16a34a]/10 text-[var(--text)]"
                          : isWrongChosen ? "border-[#dc2626] bg-[#dc2626]/8 text-[var(--text)]"
                          : isChosen ? "border-[var(--accent)] bg-[var(--accent)]/8 text-[var(--text)]"
                          : "border-[var(--border)] bg-[var(--surface)] text-[var(--text)]"}`}>
                        <span className="font-mono2 font-black text-[var(--accent)]">{"ABCD"[i]}</span>
                        <span>{opt}</span>
                        {isCorrect && <Check className="ml-auto mt-1 h-4 w-4 shrink-0 text-[#16a34a]" aria-hidden />}
                      </button>
                    );
                  })}
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button type="button" className={btnCls} disabled={choice === null || submit.isPending}
                    onClick={() => choice !== null && submit.mutate({ quizId: active.id, choice })}>
                    {submit.isPending ? "判分中…" : "提交答案"}
                  </button>
                  <button type="button" className={ghostBtn} aria-expanded={showHint}
                    onClick={() => setShowHint((v) => !v)}>
                    {showHint ? "收起提示" : "看提示（不揭示答案）"}
                  </button>
                </div>
                {showHint && <p className="mt-2 rounded-xl bg-[#f59e0b]/10 px-3 py-2 text-sm leading-6 text-[var(--text)]">提示：{active.hint}</p>}
                {submit.isError && <p className="mt-2 text-sm font-semibold text-[#dc2626]">提交失败，请重试。</p>}
                {result && (
                  <div className={`mt-3 rounded-xl px-3.5 py-3 ${result.correct ? "bg-[#16a34a]/10" : "bg-[#dc2626]/8"}`} aria-live="polite">
                    <p className="text-sm font-black text-[var(--text)]">
                      {result.correct ? "答对了" : "答错了，已记入错题回流"}
                    </p>
                    {result.feedback && <p className="mt-1 text-sm leading-6 text-[var(--text)]">{result.feedback}</p>}
                    <p className="mt-1 text-sm leading-6 text-[var(--dim)]">解析：{result.explanation}</p>
                    {!result.correct && (
                      <button type="button" className={`${ghostBtn} mt-2 bg-[var(--surface)]`}
                        onClick={() => openWrongNode(active.itemId, active.stageNo)}>
                        回流复习对应节点 <ArrowRight className="h-4 w-4" aria-hidden />
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {(weakest || lowestSelf) && (
          <div className="mt-3 rounded-2xl border border-dashed border-[var(--accent)]/50 p-4" aria-label="诊断推荐">
            <p className="text-sm font-black text-[var(--text)]">诊断推荐（由错题分布与自评派生，非认证结论）</p>
            <ul className="mt-1.5 space-y-1 text-sm leading-6 text-[var(--dim)]">
              {weakest && (
                <li>错题最集中在领域{DOMAIN_CN[weakest[0] - 1]} · {DOMAIN8[weakest[0] - 1]?.name}（关联 {weakest[1]} 题），建议先回流复习该领域节点再重答错题。</li>
              )}
              {lowestSelf && (
                <li>自评最低为领域{DOMAIN_CN[lowestSelf.domain - 1]} · {DOMAIN8[lowestSelf.domain - 1]?.name}（L{lowestSelf.level}），建议作为起始领域，按创造流程顺序推进。</li>
              )}
            </ul>
          </div>
        )}

        <div className="mt-4 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-4">
          <p className="text-sm font-black text-[var(--text)]">L1–L5 自评（独立存储，不占学习清单）</p>
          <p className="mt-1 text-xs leading-5 text-[var(--dim)]">
            入学诊断已转化为能力自评：选领域，点你当前能做到的最高一级（一领域只保留一级，再点同一级清除）。
            自评是起始路径参考，能力等级的正式判定由节点掌握分布与测验证据派生（见知识体系能力带）。
          </p>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="选择自评领域">
            {DOMAIN8.map((d) => (
              <button key={d.no} type="button" aria-pressed={domain === d.no} onClick={() => setDomain(d.no)}
                className={`min-h-11 rounded-full border px-3.5 text-sm font-bold ${
                  domain === d.no ? "border-transparent bg-[var(--accent)] text-white" : "border-[var(--border)] bg-[var(--surface)] text-[var(--text)]"}`}>
                领域{DOMAIN_CN[d.no - 1]}
              </button>
            ))}
          </div>
          <p className="mt-2 text-sm font-bold text-[var(--text)]">
            领域{DOMAIN_CN[domain - 1]} · {DOMAIN8[domain - 1]?.name}
            {selfLevel > 0 ? `：当前自评 L${selfLevel}` : "：尚未自评"}
          </p>
          <div className="mt-2 grid gap-2 sm:grid-cols-5">
            {ABILITY_LEVELS.map((a, i) => {
              const l = i + 1;
              const activeBtn = selfLevel === l;
              return (
                <button key={a.level} type="button" aria-pressed={activeBtn}
                  aria-label={`领域${DOMAIN_CN[domain - 1]}自评 ${a.level} ${a.name}`}
                  onClick={() => personal.setSelf.mutate({ domain, level: activeBtn ? 0 : l })}
                  className={`min-h-11 rounded-2xl border p-3 text-left ${
                    activeBtn ? "border-transparent bg-[var(--accent)] text-white" : "border-[var(--border)] bg-[var(--surface)] text-[var(--text)]"}`}>
                  <span className="block text-sm font-black">{a.level} · {a.name}</span>
                  <span className={`mt-0.5 block text-xs leading-5 ${activeBtn ? "text-white/85" : "text-[var(--dim)]"}`}>{a.desc}</span>
                </button>
              );
            })}
          </div>
          {personal.state.selfAssessments.length > 0 && (
            <p className="mt-2 text-xs text-[var(--dim)]">
              已自评：{personal.state.selfAssessments.map((a) => `领域${DOMAIN_CN[a.domain - 1]} L${a.level}`).join(" · ")}
            </p>
          )}
        </div>
      </section>
    
      <section className={`${cardCls} mt-4`} aria-label="自动化工作流节点">
        <SectionHead icon={Bot} title="自动化工作流节点 · auto-* 节点化"
          sub="6 条工作流已转为领域节点（触发 / 步骤 / 人工关口），平台细节易变、流程定义长青" />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {AUTOMATION_WORKFLOWS.map((w) => {
            const node = INTEGRATED_NODES.find((n) => n.key === `${w.id}-node`)?.node;
            return (
              <div key={w.id} className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-4">
                <p className="font-mono2 text-xs font-semibold text-[var(--accent)]">{w.id}</p>
                <p className="mt-0.5 text-sm font-black text-[var(--text)]">{w.name}</p>
                <p className="mt-1 text-xs leading-5 text-[var(--dim)]">
                  领域{DOMAIN_CN[w.domain - 1]} · {DOMAIN8[w.domain - 1]?.name}
                </p>
                <p className="mt-1.5 text-sm leading-6 text-[var(--text)]">{w.goal}</p>
                <p className="mt-1.5 text-xs leading-5 text-[var(--dim)]">
                  <span className="font-bold text-[var(--text)]">触发：</span>{w.trigger}
                </p>
                <p className="mt-1 text-xs leading-5 text-[var(--dim)]">
                  <span className="font-bold text-[var(--text)]">人工关口：</span>{w.approvals.join("；")}
                </p>
                {node && (
                  <button type="button" onClick={() => onOpenNode(node)}
                    aria-label={`打开工作流节点 ${w.name}`}
                    className="mt-3 inline-flex min-h-11 items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-sm font-semibold text-[var(--text)]">
                    打开节点（步骤/边界/验收） <ArrowRight className="h-4 w-4" aria-hidden />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}

// ---------------------------------------------------------------- 模板库
function templateVars(body: string): string[] {
  return [...new Set([...body.matchAll(/\{\{([^}]+)\}\}/g)].map((m) => (m[1] ?? "").trim()))].filter(Boolean);
}

export function TemplateLibrary() {
  const [tab, setTab] = useState<"biz" | "item">("biz");
  const [q, setQ] = useState("");
  const [selectedId, setSelectedId] = useState<string>(BIZ_TEMPLATES_FULL[0]?.id ?? "");
  const [values, setValues] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);
  const fillsQ = useQuery({ queryKey: ["template-fills"], queryFn: () => api.getTemplateFills({}) });
  const saveFill = useMutation({
    mutationFn: (args: { templateId: string; values: Record<string, string> }) => api.saveTemplateFill(args),
    onSuccess: () => setSaved(true),
  });
  const biz = BIZ_TEMPLATES_FULL.find((t) => t.id === selectedId);
  const item = TEMPLATE_ITEMS_FULL.find((t) => t.id === selectedId);
  const body = tab === "biz" ? (biz?.body ?? "") : (item?.body ?? "");
  const vars = useMemo(() => templateVars(body), [body]);
  const filled = vars.reduce(
    (text, v) => text.split(`{{${v}}}`).join(values[v]?.trim() ? values[v] : `{{${v}}}`), body);
  const pick = (id: string) => {
    setSelectedId(id);
    setValues(fillsQ.data?.fills[id] ?? {});
    setCopied(false); setSaved(false);
  };
  const list = tab === "biz"
    ? BIZ_TEMPLATES_FULL.filter((t) => !q.trim() || `${t.title} ${t.category} ${t.purpose}`.includes(q.trim()))
    : TEMPLATE_ITEMS_FULL.filter((t) => !q.trim() || `${t.id} ${t.title} ${t.module}`.includes(q.trim()));
  return (
    <section className={`${cardCls} mt-4`} aria-label="模板库全文与变量填充">
      <SectionHead icon={ClipboardList} title="模板库 · 全文与变量填充"
        sub="经营模板 32/32 全文 + 模板条目 23/23 正文；填变量实时预览，草稿服务端保存" />
      <div className="flex flex-wrap gap-2">
        {([["biz", "经营模板 32"], ["item", "模板条目 23"]] as const).map(([key, label]) => (
          <button key={key} type="button" aria-pressed={tab === key}
            onClick={() => {
              setTab(key);
              const first = key === "biz" ? BIZ_TEMPLATES_FULL[0]?.id : TEMPLATE_ITEMS_FULL[0]?.id;
              if (first) pick(first);
            }}
            className={`min-h-11 rounded-full border px-4 text-sm font-bold ${
              tab === key ? "border-transparent bg-[var(--accent)] text-white" : "border-[var(--border)] text-[var(--text)]"}`}>
            {label}
          </button>
        ))}
        <label className="flex min-h-11 items-center gap-2 rounded-full border border-[var(--border)] px-3.5">
          <Search className="h-4 w-4 text-[var(--dim)]" aria-hidden />
          <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="搜索模板"
            placeholder="搜索模板…" className="w-36 bg-transparent text-sm text-[var(--text)] outline-none" />
        </label>
      </div>
      <div className="mt-3 grid gap-3 lg:grid-cols-[1fr_1.4fr]">
        <div className="max-h-[480px] overflow-y-auto rounded-2xl border border-[var(--border)] p-2" aria-label="模板列表">
          {list.map((t) => (
            <button key={t.id} type="button" aria-pressed={selectedId === t.id} onClick={() => pick(t.id)}
              className={`min-h-11 w-full rounded-xl px-3 py-2.5 text-left ${selectedId === t.id ? "bg-[var(--accent)]/10" : "hover:bg-[var(--surface-2)]"}`}>
              <span className="block text-sm font-bold text-[var(--text)]">{t.title}</span>
              <span className="block text-xs text-[var(--dim)]">
                {"category" in t ? `${t.category} · ${t.purpose}` : `${t.id} · 领域${DOMAIN_CN[t.domain - 1]} · ${t.module}`}
              </span>
            </button>
          ))}
          {list.length === 0 && <p className="p-3 text-sm text-[var(--dim)]">没有符合搜索的模板。</p>}
        </div>
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-4">
          {tab === "biz" && biz && (
            <div className="space-y-1.5 text-sm leading-6 text-[var(--text)]">
              <p className="text-base font-black">{biz.title}</p>
              <p><span className="font-bold">用途：</span>{biz.purpose}</p>
              <p><span className="font-bold">填写说明：</span>{biz.instructions}</p>
              <p className="text-xs text-[var(--dim)]">注意：{biz.notes}</p>
            </div>
          )}
          {tab === "item" && item && (
            <p className="text-base font-black text-[var(--text)]">
              {item.title}
              <span className="ml-2 font-mono2 text-xs font-semibold text-[var(--accent)]">{item.id}</span>
            </p>
          )}
          {vars.length > 0 ? (
            <div className="mt-3 grid gap-2 sm:grid-cols-2" aria-label="变量填充">
              {vars.map((v) => (
                <label key={v} className="block">
                  <span className="text-xs font-bold text-[var(--dim)]">{`{{${v}}}`}</span>
                  <input value={values[v] ?? ""} aria-label={`填写变量 ${v}`}
                    onChange={(e) => { setValues((prev) => ({ ...prev, [v]: e.target.value })); setSaved(false); }}
                    className={`${inputCls} mt-1`} placeholder={v} />
                </label>
              ))}
            </div>
          ) : (
            <p className="mt-2 text-xs text-[var(--dim)]">本模板为下划线/清单式填空，无 {"{{变量}}"} 占位符，直接复制全文填写。</p>
          )}
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" className={btnCls}
              onClick={() => saveFill.mutate({ templateId: selectedId, values })}>
              {saved ? "草稿已保存" : "保存填充草稿"}
            </button>
            <button type="button" className={ghostBtn}
              onClick={() => {
                void navigator.clipboard?.writeText(filled).then(() => setCopied(true)).catch(() => setCopied(false));
              }}>
              {copied ? "已复制填充后全文" : "复制填充后全文"}
            </button>
          </div>
          <pre className="mt-3 max-h-[420px] overflow-y-auto whitespace-pre-wrap rounded-xl bg-[var(--surface)] p-3.5 text-sm leading-6 text-[var(--text)]"
            aria-label="模板全文预览">{filled}</pre>
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------- 经营工作台
type WorkspaceKind = "competitor" | "crm" | "weekly" | "monthly";
const WORKSPACE_FIELDS: Record<WorkspaceKind, { label: string; fields: [string, string][] }> = {
  competitor: { label: "竞品记录", fields: [["定位", "一句话定位"], ["定价", "定价与档位"], ["渠道", "获客渠道"], ["弱点", "差评与弱点"], ["切入点", "我的切入点"], ["证据", "证据链接/查看日期"]] },
  crm: { label: "客户 CRM", fields: [["来源", "来源"], ["需求", "需求原话"], ["阶段", "新线索/已沟通/已报价/成交/流失"], ["金额", "预计金额"], ["下次跟进", "下次跟进日期"], ["备注", "备注"]] },
  weekly: { label: "经营周报", fields: [["访问", "访问"], ["注册", "注册"], ["付费", "付费用户"], ["收入", "收入"], ["支出", "支出"], ["完成", "本周完成"], ["问题", "最大问题"], ["下周重点", "下周重点"]] },
  monthly: { label: "经营月报", fields: [["收入", "收入"], ["交易费", "交易费"], ["工具", "工具订阅"], ["广告", "广告"], ["净利润", "净利润"], ["完成", "本月完成"], ["问题", "问题与教训"], ["决策", "下月决策"]] },
};

export function WorkspaceSection() {
  const [kind, setKind] = useState<WorkspaceKind>("competitor");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [title, setTitle] = useState("");
  const [fields, setFields] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const queryClient = useQueryClient();
  const recordsQ = useQuery({ queryKey: ["workspace"], queryFn: () => api.listWorkspace({}) });
  const apply = (data: ApiResponse<typeof api, "listWorkspace">) =>
    queryClient.setQueryData(["workspace"], data);
  const save = useMutation({
    mutationFn: () => api.saveWorkspaceRecord({
      ...(editingId ? { id: editingId } : {}), kind, title: title.trim(), fields,
    }),
    onSuccess: (data) => { apply(data); setEditingId(null); setTitle(""); setFields({}); setError(""); },
    onError: () => setError("保存失败，请重试。"),
  });
  const remove = useMutation({
    mutationFn: (id: number) => api.deleteWorkspaceRecord({ id }),
    onSuccess: apply,
  });
  const records = (recordsQ.data?.records ?? []).filter((r) => r.kind === kind);
  const weekly = (recordsQ.data?.records ?? []).filter((r) => r.kind === "weekly");
  const sumField = (name: string) => weekly.reduce((acc, r) => acc + (Number(r.fields[name]) || 0), 0);
  return (
    <section className={`${cardCls} mt-4`} aria-label="经营工作台（单独放置）">
      <SectionHead icon={ClipboardList} title="经营工作台（单独放置）"
        sub="你自己的经营数据工具，不是知识；空状态真实录入，服务端持久化，不预填不造数" />
      <div className="flex flex-wrap gap-2" role="group" aria-label="工作台模块">
        {(Object.keys(WORKSPACE_FIELDS) as WorkspaceKind[]).map((k) => (
          <button key={k} type="button" aria-pressed={kind === k}
            onClick={() => { setKind(k); setEditingId(null); setTitle(""); setFields({}); }}
            className={`min-h-11 rounded-full border px-4 text-sm font-bold ${
              kind === k ? "border-transparent bg-[var(--accent)] text-white" : "border-[var(--border)] text-[var(--text)]"}`}>
            {WORKSPACE_FIELDS[k].label}
            <span className="ml-1.5 text-xs opacity-80">
              {(recordsQ.data?.records ?? []).filter((r) => r.kind === k).length}
            </span>
          </button>
        ))}
      </div>
      {kind === "monthly" && weekly.length > 0 && (
        <p className="mt-3 rounded-xl bg-[var(--surface-2)] px-3.5 py-2.5 text-sm leading-6 text-[var(--text)]">
          周报汇总（{weekly.length} 条真实记录）：收入合计 {sumField("收入")} · 支出合计 {sumField("支出")} ·
          净额 {sumField("收入") - sumField("支出")}（月报填写时可对照，数字来自你的周报录入）
        </p>
      )}
      <form className="mt-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-4"
        onSubmit={(e) => {
          e.preventDefault();
          if (!title.trim()) { setError("请填写标题。"); return; }
          save.mutate();
        }}>
        <p className="text-sm font-black text-[var(--text)]">
          {editingId ? `编辑${WORKSPACE_FIELDS[kind].label}` : `新增${WORKSPACE_FIELDS[kind].label}`}
        </p>
        <label className="mt-2 block">
          <span className="text-xs font-bold text-[var(--dim)]">标题（必填）</span>
          <input {...FIELDS.saveWorkspaceRecord.title} value={title} onChange={(e) => setTitle(e.target.value)} aria-label="记录标题"
            className={`${inputCls} mt-1`} placeholder={kind === "competitor" ? "竞品名" : kind === "crm" ? "客户名" : "如 2026-W52 / 2026-12"} />
        </label>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {WORKSPACE_FIELDS[kind].fields.map(([name, label]) => (
            <label key={name} className="block">
              <span className="text-xs font-bold text-[var(--dim)]">{label}</span>
              <input value={fields[name] ?? ""} aria-label={label}
                onChange={(e) => setFields((prev) => ({ ...prev, [name]: e.target.value }))}
                className={`${inputCls} mt-1`} />
            </label>
          ))}
        </div>
        {error && <p className="mt-2 text-sm font-semibold text-[#dc2626]">{error}</p>}
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="submit" className={btnCls} disabled={save.isPending}>
            {save.isPending ? "保存中…" : editingId ? "保存修改" : "添加记录"}
          </button>
          {editingId && (
            <button type="button" className={ghostBtn}
              onClick={() => { setEditingId(null); setTitle(""); setFields({}); }}>
              取消编辑
            </button>
          )}
        </div>
      </form>
      <div className="mt-3 space-y-2">
        {recordsQ.isPending && <p className="text-sm text-[var(--dim)]">记录加载中…</p>}
        {!recordsQ.isPending && records.length === 0 && (
          <p className="rounded-2xl border border-dashed border-[var(--border)] p-4 text-center text-sm text-[var(--dim)]">
            暂无{WORKSPACE_FIELDS[kind].label}数据。用上方表单录入第一条，记录保存在服务端。
          </p>
        )}
        {records.map((r) => (
          <article key={r.id} className="rounded-2xl border border-[var(--border)] p-3.5">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-sm font-black text-[var(--text)]">{r.title}</p>
              <span className="text-xs text-[var(--dim)]">
                更新于 {new Date(r.updatedAt).toLocaleDateString("zh-CN")}
              </span>
              <span className="ml-auto flex gap-1.5">
                <button type="button" className="min-h-9 rounded-full border border-[var(--border)] px-3 text-xs font-bold text-[var(--text)]"
                  aria-label={`编辑记录 ${r.title}`}
                  onClick={() => { setEditingId(r.id); setTitle(r.title); setFields(r.fields); }}>
                  编辑
                </button>
                <button type="button" className="min-h-9 rounded-full border border-[#dc2626]/40 px-3 text-xs font-bold text-[#dc2626]"
                  aria-label={`删除记录 ${r.title}`} onClick={() => remove.mutate(r.id)}>
                  删除
                </button>
              </span>
            </div>
            <dl className="mt-1.5 grid gap-x-4 gap-y-1 text-sm leading-6 sm:grid-cols-2">
              {Object.entries(r.fields).filter(([, v]) => v.trim()).map(([k, v]) => (
                <div key={k} className="flex gap-2">
                  <dt className="shrink-0 font-bold text-[var(--dim)]">{k}</dt>
                  <dd className="text-[var(--text)]">{v}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
}

// ---------------------------------------------------------------- 经营打法：六模式诊断 + 收款决策树 + 90 天
function payAdvice(answers: number[]): { route: string; why: string; verify: string[]; avoid: string } {
  const [subject, product, market, model, ops, risk] = answers;
  if (subject === 3 || risk === 2) return {
    route: "先停：主体与合规未定，不接收款",
    why: "没有合法主体或不愿承担合规责任时，任何收款通道都可能被冻结资金或追责。先完成主体设立与税务/法律咨询，再选通道。",
    verify: ["主体形式与注册地", "税务居民与申报义务", "目标市场消费者保护与退款规则"],
    avoid: "不要借用他人账户收款，不要用个人账户冒充商户。",
  };
  if (product === 2 || market === 2) return {
    route: "MoR（Merchant of Record）平台优先",
    why: "数字产品卖全球或多国市场时，MoR 代收代缴多国 VAT/GST 并处理发票与拒付，省去逐国税务登记；代价是费率更高、品牌与客户数据受限。",
    verify: ["产品类目是否在平台允许清单", "结算币种与周期", "退款与拒付处理规则", "客户数据导出能力"],
    avoid: "不要假设 MoR 覆盖所有国家与类目，签约前逐项核对。",
  };
  if (subject === 0 && market === 0) return {
    route: "国内商户通道 + 订阅/一次性按模式选",
    why: "主体与市场都在国内时，国内支付通道费率与到账最优；订阅模式需确认周期扣款资质与用户授权流程。",
    verify: ["商户资质与类目", "订阅扣款授权与取消路径", "Webhook 验签与幂等", "发票开具方式"],
    avoid: "不要把支付成功页当开通依据，必须以服务端通知为准。",
  };
  if (model === 0 || ops === 0) return {
    route: "托管结账（Hosted Checkout）+ Webhook 开通权益",
    why: "订阅为主或运维精力有限时，托管结账把卡信息、3DS、重试与发票交给支付商，你只维护 Webhook 权益状态机。",
    verify: ["订阅状态机：试用/续费失败/宽限/取消", "Webhook 验签与幂等", "退款后权益回收", "每日对账"],
    avoid: "不要自建卡表单，不要在前端判断支付成功。",
  };
  return {
    route: "自建商户账户 + 标准 API 集成",
    why: "有海外主体、市场集中、能承担对账与拒付运营时，自建商户账户费率与控制力最佳。",
    verify: ["KYC 材料与类目审核", "结算账户与币种", "拒付率阈值与风控规则", "税务申报责任边界"],
    avoid: "不要低估拒付与合规运营成本，先小流量验证再放量。",
  };
}

export function BizPlaybook() {
  const [modeAnswers, setModeAnswers] = useState<(number | null)[]>(Array(BIZ_QUESTIONS.length).fill(null));
  const [payAnswers, setPayAnswers] = useState<(number | null)[]>(Array(PAY_QUESTIONS.length).fill(null));
  const modeDone = modeAnswers.every((a) => a !== null);
  const modeResult = useMemo(() => {
    if (!modeDone) return null;
    const scores = new Map<string, number>(BIZ_MODES.map((m) => [m.key, 0]));
    modeAnswers.forEach((a, qi) => {
      const opt = BIZ_QUESTIONS[qi]?.options[a ?? 0];
      if (opt) for (const [key, sc] of Object.entries(opt.scores)) {
        scores.set(key, (scores.get(key) ?? 0) + sc);
      }
    });
    return [...BIZ_MODES].sort((x, y) => (scores.get(y.key) ?? 0) - (scores.get(x.key) ?? 0))[0] ?? null;
  }, [modeAnswers, modeDone]);
  const payDone = payAnswers.every((a) => a !== null);
  const advice = payDone ? payAdvice(payAnswers.map((a) => a ?? 0)) : null;
  const questionBlock = (
    questions: { question: string; options: string[] }[],
    answers: (number | null)[],
    setAnswers: (next: (number | null)[]) => void,
    label: string,
  ) => (
    <div className="space-y-3">
      {questions.map((item, qi) => (
        <fieldset key={item.question} className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-3.5">
          <legend className="px-1 text-sm font-bold text-[var(--text)]">{qi + 1}. {item.question}</legend>
          <div className="mt-1 flex flex-wrap gap-1.5">
            {item.options.map((opt, oi) => (
              <button key={opt} type="button" aria-pressed={answers[qi] === oi}
                aria-label={`${label}第 ${qi + 1} 题：${opt}`}
                onClick={() => setAnswers(answers.map((a, i) => (i === qi ? oi : a)))}
                className={`min-h-11 rounded-full border px-3.5 text-sm font-semibold ${
                  answers[qi] === oi ? "border-transparent bg-[var(--accent)] text-white" : "border-[var(--border)] bg-[var(--surface)] text-[var(--text)]"}`}>
                {opt}
              </button>
            ))}
          </div>
        </fieldset>
      ))}
    </div>
  );
  return (
    <>
      <section className={`${cardCls} mt-4`} aria-label="六模式诊断">
        <SectionHead icon={Sparkles} title="六模式诊断 · 你适合哪种经营模式"
          sub="6 个问题按原体系评分规则判定；诊断是起始参考，不是保证" />
        {questionBlock(BIZ_QUESTIONS.map((q) => ({ question: q.question, options: q.options.map((o) => o.label) })), modeAnswers, setModeAnswers, "六模式诊断")}
        {modeResult && (
          <div className="mt-3 rounded-2xl bg-[var(--accent)]/8 p-4" aria-label="诊断结果">
            <p className="text-base font-black text-[var(--text)]">
              推荐模式：{modeResult.name}
              <span className="ml-2 text-sm font-semibold text-[var(--dim)]">{modeResult.tagline}</span>
            </p>
            <ul className="mt-1.5 space-y-1">{modeResult.focus.map((f) => <li key={f} className="text-sm leading-6 text-[var(--text)]">· {f}</li>)}</ul>
            <p className="mt-1 text-sm leading-6 text-[var(--text)]">
              <span className="font-bold">主要风险：</span>{modeResult.risks.join("；")}
            </p>
            <p className="mt-1 text-sm leading-6 text-[var(--text)]">
              <span className="font-bold">先建系统：</span>{modeResult.firstSystems.join("、")}；
              <span className="font-bold">工具档位：</span>{modeResult.tier}；
              <span className="font-bold">90 天入口：</span>{modeResult.planEntry}
            </p>
          </div>
        )}
        <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {BIZ_MODES.map((m) => (
            <div key={m.key} className="rounded-2xl border border-[var(--border)] p-3.5">
              <p className="text-sm font-black text-[var(--text)]">{m.name}</p>
              <p className="text-xs font-semibold text-[var(--dim)]">{m.tagline}</p>
              <p className="mt-1 text-sm leading-6 text-[var(--text)]">{m.focus[0]}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={`${cardCls} mt-4`} aria-label="全球收款决策树">
        <SectionHead icon={ShieldCheck} title="全球收款决策树"
          sub="6 个问题分流主体/市场/模式；易变层（平台资格、费率、法规）复核日期 2026-12-21，以官网与专业意见为准" />
        {questionBlock(PAY_QUESTIONS, payAnswers, setPayAnswers, "收款决策")}
        {advice && (
          <div className="mt-3 rounded-2xl bg-[#16a34a]/8 p-4" aria-label="收款建议">
            <p className="text-base font-black text-[var(--text)]">建议路线：{advice.route}</p>
            <p className="mt-1.5 text-sm leading-6 text-[var(--text)]">{advice.why}</p>
            <p className="mt-2 text-sm font-bold text-[var(--text)]">签约前逐项核实</p>
            <ul className="mt-1 space-y-1">
              {advice.verify.map((v) => (
                <li key={v} className="flex gap-2 text-sm leading-6 text-[var(--text)]">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#16a34a]" aria-hidden />{v}
                </li>
              ))}
            </ul>
            <p className="mt-2 text-sm leading-6 text-[#dc2626]">不要做：{advice.avoid}</p>
          </div>
        )}
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <caption className="pb-2 text-left text-sm font-black text-[var(--text)]">收款方式对比（定性口径，不固化费率）</caption>
            <thead>
              <tr className="border-b border-[var(--border)] text-xs text-[var(--dim)]">
                {(PAY_COMPARE[0] ?? []).map((h) => <th key={h} className="px-2 py-2 font-bold">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {PAY_COMPARE.slice(1).map((row) => (
                <tr key={row[0]} className="border-b border-[var(--border)]/60">
                  {row.map((cell, i) => (
                    <td key={i} className={`px-2 py-2 leading-6 ${i === 0 ? "font-bold text-[var(--text)]" : "text-[var(--dim)]"}`}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-3">
          <p className="text-sm font-black text-[var(--text)]">Webhook 验收 6 项（上线前逐项过）</p>
          <ul className="mt-1.5 grid gap-1.5 sm:grid-cols-2">
            {PAY_WEBHOOK_CHECKS.map((c) => (
              <li key={c} className="flex gap-2 rounded-xl bg-[var(--surface-2)] px-3 py-2 text-sm leading-6 text-[var(--text)]">
                <Check className="mt-1 h-4 w-4 shrink-0 text-[#16a34a]" aria-hidden />{c}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${cardCls} mt-4`} aria-label="90 天计划">
        <SectionHead icon={Rocket} title="90 天计划 · 从零到经营闭环"
          sub="四阶段任务、交付物与关口；关口不过不进下一阶段" />
        <ol className="grid gap-3 lg:grid-cols-2">
          {PLAN90.map((phase) => (
            <li key={phase.id} className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-4">
              <p className="text-xs font-black tracking-wide text-[var(--accent)]">{phase.days}</p>
              <p className="mt-0.5 text-base font-black text-[var(--text)]">{phase.name}</p>
              <p className="mt-1 text-sm leading-6 text-[var(--text)]">{phase.goal}</p>
              <ul className="mt-2 space-y-1">
                {phase.tasks.map((t) => (
                  <li key={t} className="flex gap-2 text-sm leading-6 text-[var(--text)]">
                    <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden />{t}
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-sm leading-6 text-[var(--text)]">
                <span className="font-bold">交付物：</span>{phase.deliverables.join("、")}
              </p>
              <p className="mt-1 rounded-xl bg-[#d97706]/10 px-3 py-2 text-sm leading-6 text-[var(--text)]">
                <span className="font-bold">关口：</span>{phase.gate.join("；")}
              </p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}

// ---------------------------------------------------------------- 原文三包小节索引
export function OriginalIndex({ onOpenNode }: { onOpenNode: (n: MapNode) => void }) {
  const [pack, setPack] = useState<string>("all");
  const [q, setQ] = useState("");
  const packs = [
    ["all", `全部 ${ORIGINAL_SECTIONS.length}`],
    ["original", `original ${ORIGINAL_SECTIONS.filter((s) => s.pack === "original").length}`],
    ["deep", `deep ${ORIGINAL_SECTIONS.filter((s) => s.pack === "deep").length}`],
    ["p1", `p1 ${ORIGINAL_SECTIONS.filter((s) => s.pack === "p1").length}`],
  ] as const;
  const rows = ORIGINAL_SECTIONS.filter((s) =>
    (pack === "all" || s.pack === pack) &&
    (!q.trim() || `${s.secId} ${s.title} ${s.summary}`.toLowerCase().includes(q.trim().toLowerCase())));
  return (
    <section className={`${cardCls} mt-4`} aria-label="原文三包小节索引（单独放置）">
      <SectionHead icon={BookOpen} title="原文三包小节索引（单独放置）"
        sub="original 56 + deep 28 + p1 23 = 107 小节；标题与摘要索引，点击链接对应 Stage 融入节点，正文不复制避免双口径" />
      <div className="flex flex-wrap gap-2">
        {packs.map(([key, label]) => (
          <button key={key} type="button" aria-pressed={pack === key} onClick={() => setPack(key)}
            className={`min-h-11 rounded-full border px-4 text-sm font-bold ${
              pack === key ? "border-transparent bg-[var(--accent)] text-white" : "border-[var(--border)] text-[var(--text)]"}`}>
            {label}
          </button>
        ))}
        <label className="flex min-h-11 items-center gap-2 rounded-full border border-[var(--border)] px-3.5">
          <Search className="h-4 w-4 text-[var(--dim)]" aria-hidden />
          <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="搜索原文小节"
            placeholder="搜小节 ID / 标题…" className="w-40 bg-transparent text-sm text-[var(--text)] outline-none" />
        </label>
      </div>
      <div className="mt-3 max-h-[520px] overflow-y-auto rounded-2xl border border-[var(--border)] p-2">
        {rows.map((s) => {
          const node = s.stageNo === null ? undefined
            : INTEGRATED_NODES.find((n) => n.key === `stage-${s.stageNo}`)?.node;
          return (
            <button key={`${s.pack}-${s.secId}`} type="button"
              aria-label={`原文小节 ${s.title}${s.stageNo === null ? "" : `，打开 Stage ${s.stageNo} 节点`}`}
              onClick={() => node && onOpenNode(node)}
              className="min-h-11 w-full rounded-xl px-3 py-2.5 text-left hover:bg-[var(--surface-2)]">
              <span className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[var(--accent)]/10 px-2 py-0.5 text-[11px] font-bold text-[var(--accent)]">{s.pack}</span>
                {s.stageNo !== null && <span className="rounded-full bg-[var(--surface-2)] px-2 py-0.5 text-[11px] font-bold text-[var(--dim)]">Stage {s.stageNo}</span>}
                <span className="font-mono2 text-xs text-[var(--dim)]">{s.secId}</span>
                <span className="text-sm font-bold text-[var(--text)]">{s.title}</span>
              </span>
              {s.summary && <span className="mt-0.5 block text-xs leading-5 text-[var(--dim)]">{s.summary}</span>}
            </button>
          );
        })}
        {rows.length === 0 && <p className="p-3 text-sm text-[var(--dim)]">没有符合筛选的小节。</p>}
      </div>
    </section>
  );
}

// ---------------------------------------------------------------- 26 行任务映射表
export function MappingTable({ onNavigate }: { onNavigate: (q: string) => void }) {
  return (
    <section className={`${cardCls} mt-4`} aria-label="产品任务到知识的映射表">
      <SectionHead icon={MapIcon} title="产品任务 → 知识映射表 · 26 行"
        sub="每个产品任务对应全景步、19 步、Stage、主领域与真实知识 ID；点 ID 跳条目索引" />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[860px] text-left text-sm">
          <thead>
            <tr className="border-b border-[var(--border)] text-xs text-[var(--dim)]">
              {["产品任务", "全景步", "19 步", "Stage", "主领域", "真实知识 ID", "实践", "等级", "状态"].map((h) => (
                <th key={h} className="px-2 py-2 font-bold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {MAPPING_ROWS.map((r) => (
              <tr key={r.task} className="border-b border-[var(--border)]/60 align-top">
                <td className="px-2 py-2 font-bold leading-6 text-[var(--text)]">{r.task}</td>
                <td className="px-2 py-2 leading-6 text-[var(--dim)]">{r.lifecycle}</td>
                <td className="px-2 py-2 font-mono2 text-xs leading-6 text-[var(--dim)]">{r.steps}</td>
                <td className="px-2 py-2 leading-6 text-[var(--dim)]">{r.stage}</td>
                <td className="px-2 py-2 leading-6 text-[var(--dim)]">
                  {(() => { const d = MAPPING_DOMAIN[r.task] ?? 0; return d ? `领域${DOMAIN_CN[d - 1]} · ${DOMAIN8[d - 1]?.name}` : "—"; })()}
                </td>
                <td className="px-2 py-2">
                  {r.knowledge.length > 0 ? (
                    <span className="flex flex-wrap gap-1">
                      {r.knowledge.map((id) => (
                        <button key={id} type="button" onClick={() => onNavigate(id)}
                          aria-label={`在条目索引中查看 ${id}`}
                          className="min-h-8 rounded-full bg-[var(--accent)]/10 px-2 py-1 font-mono2 text-[11px] font-semibold text-[var(--accent)]">
                          {id}
                        </button>
                      ))}
                    </span>
                  ) : (
                    <span className="text-xs font-semibold text-[#d97706]">无确证条目 · 缺口</span>
                  )}
                </td>
                <td className="px-2 py-2 leading-6 text-[var(--dim)]">{r.practice}</td>
                <td className="px-2 py-2 leading-6 text-[var(--dim)]">{r.level}</td>
                <td className="px-2 py-2">
                  <span className="rounded-full px-2 py-0.5 text-[11px] font-bold"
                    style={{ color: STATUS_COLOR[r.status], backgroundColor: `${STATUS_COLOR[r.status]}1a` }}>
                    {r.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs leading-5 text-[var(--dim)]">
        深度口径：已映射 = 有真实条目与实践；部分映射 = 条目存在但正文提炼未尽；待补充 = 原体系无确证条目，缺口在下方清单回写状态。
        五层架构组成项已在全景图架构层逐项渲染。
      </p>
    </section>
  );
}
