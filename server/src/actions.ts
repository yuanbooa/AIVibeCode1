import { defineAction, z, type ActionsModule, type Ctx } from "@hatch/space-sdk";
import { and, asc, desc, eq } from "drizzle-orm";
import { QUIZ_BANK } from "./quiz-bank";
import * as schema from "./schema";

const markKind = z.enum(["favorite", "mastered", "list"]);

const stateResponse = z.object({
  favorites: z.array(z.string()),
  mastered: z.array(z.string()),
  list: z.array(z.string()),
  checks: z.array(z.object({ nodeId: z.string(), index: z.number() })),
});

type State = z.infer<typeof stateResponse>;

// 12 环节 → 10 步全景的标记承接：旧节点 id 迁移到合并后的新步，
// 实践打卡索引按合并后 practice 列表的偏移平移，不丢用户标记。
const LEGACY_NODE_MAP: Record<string, { to: string; checkOffset: number }> = {
  "lc-8-launch": { to: "lc-7-build-deploy", checkOffset: 3 },
  "lc-9-monetization": { to: "lc-5-development", checkOffset: 3 },
};

async function loadState(ctx: Ctx): Promise<State> {
  const db = ctx.db<typeof schema>();
  let rows = await db
    .select()
    .from(schema.learningMarks)
    .orderBy(asc(schema.learningMarks.id));
  const legacy = rows.filter((r) => LEGACY_NODE_MAP[r.nodeId]);
  if (legacy.length > 0) {
    for (const r of legacy) {
      const map = LEGACY_NODE_MAP[r.nodeId];
      if (!map) continue;
      await db
        .insert(schema.learningMarks)
        .values({
          nodeId: map.to,
          kind: r.kind,
          checkIndex: r.kind === "check" ? r.checkIndex + map.checkOffset : r.checkIndex,
        })
        .onConflictDoNothing();
      await db
        .delete(schema.learningMarks)
        .where(eq(schema.learningMarks.id, r.id));
    }
    rows = await db
      .select()
      .from(schema.learningMarks)
      .orderBy(asc(schema.learningMarks.id));
  }
  // 旧版自评占用学习清单（ability-self-d{domain}-l{level}）：迁移到独立表并清除，
  // 多级叠加时取最高一级，不再占用清单计数。
  const selfRows = rows.filter((r) => /^ability-self-d[1-8]-l[1-5]$/.test(r.nodeId));
  if (selfRows.length > 0) {
    const best = new Map<number, number>();
    for (const r of selfRows) {
      const m = r.nodeId.match(/^ability-self-d([1-8])-l([1-5])$/);
      if (!m) continue;
      const d = Number(m[1]); const l = Number(m[2]);
      best.set(d, Math.max(best.get(d) ?? 0, l));
      await db.delete(schema.learningMarks).where(eq(schema.learningMarks.id, r.id));
    }
    for (const [domain, level] of best) {
      const existing = await db.select().from(schema.selfAssessments)
        .where(eq(schema.selfAssessments.domain, domain));
      if (existing.length === 0) {
        await db.insert(schema.selfAssessments).values({ domain, level });
      } else if (level > (existing[0]?.level ?? 0)) {
        await db.update(schema.selfAssessments).set({ level, updatedAt: new Date() })
          .where(eq(schema.selfAssessments.domain, domain));
      }
    }
    rows = await db.select().from(schema.learningMarks).orderBy(asc(schema.learningMarks.id));
  }
  return {
    favorites: rows.filter((r) => r.kind === "favorite").map((r) => r.nodeId),
    mastered: rows.filter((r) => r.kind === "mastered").map((r) => r.nodeId),
    list: rows.filter((r) => r.kind === "list").map((r) => r.nodeId),
    checks: rows
      .filter((r) => r.kind === "check")
      .map((r) => ({ nodeId: r.nodeId, index: r.checkIndex })),
  };
}


const examRecord = z.object({
  domain: z.number(), bestScore: z.number(), total: z.number(),
  passed: z.boolean(), attempts: z.number(),
});

const personalResponse = z.object({
  selfAssessments: z.array(z.object({ domain: z.number(), level: z.number() })),
  exams: z.array(examRecord),
  quiz: z.object({
    total: z.number(), answered: z.number(), correct: z.number(),
    wrongIds: z.array(z.string()),
    results: z.array(z.object({ quizId: z.string(), chosen: z.number(), correct: z.boolean(), attempts: z.number() })),
  }),
});
type Personal = z.infer<typeof personalResponse>;

async function loadPersonal(ctx: Ctx): Promise<Personal> {
  const db = ctx.db<typeof schema>();
  const self = await db.select().from(schema.selfAssessments).orderBy(asc(schema.selfAssessments.domain));
  const attempts = await db.select().from(schema.quizAttempts);
  const exams = await db.select().from(schema.domainExams).orderBy(asc(schema.domainExams.domain));
  return {
    selfAssessments: self.map((r) => ({ domain: r.domain, level: r.level })),
    exams: exams.map((r) => ({
      domain: r.domain, bestScore: r.bestScore, total: r.total,
      passed: r.passed === 1, attempts: r.attempts,
    })),
    quiz: {
      total: QUIZ_BANK.length,
      answered: attempts.length,
      correct: attempts.filter((a) => a.correct === 1).length,
      wrongIds: attempts.filter((a) => a.correct === 0).map((a) => a.quizId),
      results: attempts.map((a) => ({ quizId: a.quizId, chosen: a.chosen, correct: a.correct === 1, attempts: a.attempts })),
    },
  };
}

const workspaceKind = z.enum(["competitor", "crm", "weekly", "monthly"]);
const workspaceRecord = z.object({
  id: z.number(), kind: workspaceKind, title: z.string(),
  fields: z.record(z.string(), z.string()),
  createdAt: z.number(), updatedAt: z.number(),
});
const workspaceResponse = z.object({ records: z.array(workspaceRecord) });
type WorkspaceState = z.infer<typeof workspaceResponse>;

async function loadWorkspace(ctx: Ctx): Promise<WorkspaceState> {
  const db = ctx.db<typeof schema>();
  const rows = await db.select().from(schema.workspaceRecords)
    .orderBy(desc(schema.workspaceRecords.updatedAt), desc(schema.workspaceRecords.id));
  return {
    records: rows.map((r) => {
      let fields: Record<string, string> = {};
      try {
        const parsed: unknown = JSON.parse(r.fields);
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
          for (const [k, v] of Object.entries(parsed)) if (typeof v === "string") fields[k] = v;
        }
      } catch { fields = {}; }
      return { id: r.id, kind: r.kind, title: r.title, fields,
        createdAt: r.createdAt.getTime(), updatedAt: r.updatedAt.getTime() };
    }),
  };
}


// ---- 间隔复习（简化艾宾浩斯 1/3/7/14 天）----
export const REVIEW_INTERVALS_DAYS = [1, 3, 7, 14];
const reviewResponse = z.object({
  items: z.array(z.object({
    kind: z.enum(["quiz", "node"]), refId: z.string(), stage: z.number(),
    dueAt: z.number(), lastResult: z.enum(["know", "again"]), reviews: z.number(),
  })),
  intervalsDays: z.array(z.number()),
});
type ReviewState = z.infer<typeof reviewResponse>;

async function loadReview(ctx: Ctx): Promise<ReviewState> {
  const db = ctx.db<typeof schema>();
  const rows = await db.select().from(schema.reviewItems).orderBy(asc(schema.reviewItems.dueAt));
  return {
    intervalsDays: REVIEW_INTERVALS_DAYS,
    items: rows.map((r) => ({
      kind: r.refKind, refId: r.refId, stage: r.stage, dueAt: r.dueAt,
      lastResult: r.lastResult, reviews: r.reviews,
    })),
  };
}

// 记录一次复习结果：know 推进一级（间隔 1→3→7→14 天，封顶后保持 14 天），
// again 回到第 0 级、明天再来。节点复习推进到 7 天档（stage>=2）回写已掌握；
// again 回写取消已掌握。错题答对/答错由 submitQuizAnswer 自动调用。
async function recordReviewResult(
  ctx: Ctx, kind: "quiz" | "node", refId: string, result: "know" | "again",
): Promise<void> {
  const db = ctx.db<typeof schema>();
  const existing = await db.select().from(schema.reviewItems).where(and(
    eq(schema.reviewItems.refKind, kind), eq(schema.reviewItems.refId, refId)));
  const prev = existing[0];
  const stage = result === "know"
    ? Math.min((prev?.stage ?? -1) + 1, REVIEW_INTERVALS_DAYS.length - 1)
    : 0;
  const days = REVIEW_INTERVALS_DAYS[stage] ?? 1;
  const dueAt = Date.now() + days * 24 * 60 * 60 * 1000;
  if (prev) {
    await db.update(schema.reviewItems)
      .set({ stage, dueAt, lastResult: result, reviews: prev.reviews + 1, updatedAt: new Date() })
      .where(and(eq(schema.reviewItems.refKind, kind), eq(schema.reviewItems.refId, refId)));
  } else {
    await db.insert(schema.reviewItems)
      .values({ refKind: kind, refId, stage, dueAt, lastResult: result, reviews: 1 });
  }
  if (kind === "node") {
    if (result === "know" && stage >= 2) {
      await db.insert(schema.learningMarks)
        .values({ nodeId: refId, kind: "mastered", checkIndex: -1 }).onConflictDoNothing();
    } else if (result === "again") {
      await db.delete(schema.learningMarks).where(and(
        eq(schema.learningMarks.nodeId, refId),
        eq(schema.learningMarks.kind, "mastered"),
        eq(schema.learningMarks.checkIndex, -1)));
    }
  }
}

// ---- 工程实践层：项目工作台 / 领域结业测评 / 时效复核 / 偏好 / 备份 ----
const practiceResponse = z.object({
  projectChecks: z.array(z.object({
    projectNo: z.number(), kind: z.enum(["task", "evidence", "decision"]), idx: z.number(),
  })),
  projectNotes: z.array(z.object({ projectNo: z.number(), spec: z.string(), retro: z.string() })),
  exams: z.array(examRecord),
  freshness: z.array(z.object({ itemId: z.string(), reviewedAt: z.number(), nextDueAt: z.number() })),
  prefs: z.record(z.string(), z.string()),
});
type PracticeState = z.infer<typeof practiceResponse>;

async function loadPractice(ctx: Ctx): Promise<PracticeState> {
  const db = ctx.db<typeof schema>();
  const checks = await db.select().from(schema.projectChecks);
  const notes = await db.select().from(schema.projectNotes);
  const exams = await db.select().from(schema.domainExams).orderBy(asc(schema.domainExams.domain));
  const fresh = await db.select().from(schema.freshnessReviews);
  const prefs = await db.select().from(schema.userPrefs);
  return {
    projectChecks: checks.map((r) => ({ projectNo: r.projectNo, kind: r.kind, idx: r.idx })),
    projectNotes: notes.map((r) => ({ projectNo: r.projectNo, spec: r.spec, retro: r.retro })),
    exams: exams.map((r) => ({
      domain: r.domain, bestScore: r.bestScore, total: r.total,
      passed: r.passed === 1, attempts: r.attempts,
    })),
    freshness: fresh.map((r) => ({ itemId: r.itemId, reviewedAt: r.reviewedAt, nextDueAt: r.nextDueAt })),
    prefs: Object.fromEntries(prefs.map((r) => [r.key, r.value])),
  };
}

// 领域结业测评组卷：72 题按 Stage→领域映射归属（与客户端诊断映射一致），
// 条目练习按场景主题人工归属；一题可属多领域（测评视角），不重复计数进度分母。
const STAGE_DOMAINS: Record<number, number[]> = {
  0: [1, 5], 1: [4, 1], 2: [4, 3], 3: [4, 3, 7], 4: [4, 3, 6],
  5: [6], 6: [8], 7: [7, 5], 8: [6, 5], 9: [8, 7],
};
const ITEM_DOMAINS: Record<string, number[]> = {
  "mig-sc-spec-guardrail": [2, 5],
  "mig-sc-state-machine": [2, 4],
  "mig-sc-rag-isolation": [6, 7],
  "mig-sc-agent-react": [5, 6],
};
export const EXAM_SIZE = 10;
export const EXAM_PASS_RATIO = 0.7;
function examPool(domain: number) {
  return QUIZ_BANK.filter((q) => {
    const byItem = q.itemId ? ITEM_DOMAINS[q.itemId] : undefined;
    const domains = byItem ?? STAGE_DOMAINS[q.stageNo] ?? [];
    return domains.includes(domain);
  }).sort((a, b) => a.id.localeCompare(b.id));
}
// 组卷：题池超过 10 题时按尝试次数轮转窗口，避免每次同一套；不足 10 题全量出题并明示缺口。
function examPaper(domain: number, attempt: number) {
  const pool = examPool(domain);
  if (pool.length <= EXAM_SIZE) return pool;
  const start = (attempt * EXAM_SIZE) % pool.length;
  return Array.from({ length: EXAM_SIZE }, (_, i) => pool[(start + i) % pool.length])
    .filter((q): q is (typeof pool)[number] => !!q);
}

// 易变层复核周期：工具条目 90 天（价格/平台规则以官网为准，复核只更新日期不固化数字）。
export const FRESHNESS_CYCLE_DAYS = 90;
export const FRESHNESS_BASE = Date.UTC(2026, 11, 21); // 2026-12-21 审计复核日期

const backupPayload = z.object({
  version: z.literal(1),
  exportedAt: z.number(),
  marks: z.array(z.object({
    nodeId: z.string().max(120), kind: z.enum(["favorite", "mastered", "list", "check"]),
    checkIndex: z.number().int().min(-1).max(50),
  })).max(5000),
  selfAssessments: z.array(z.object({
    domain: z.number().int().min(1).max(8), level: z.number().int().min(1).max(5),
  })).max(8),
  quizAttempts: z.array(z.object({
    quizId: z.string().max(80), chosen: z.number().int().min(0).max(9),
    correct: z.boolean(), attempts: z.number().int().min(1).max(10000),
  })).max(500),
  reviewItems: z.array(z.object({
    kind: z.enum(["quiz", "node"]), refId: z.string().max(120),
    stage: z.number().int().min(0).max(3), dueAt: z.number(),
    lastResult: z.enum(["know", "again"]), reviews: z.number().int().min(0).max(10000),
  })).max(2000),
  workspace: z.array(z.object({
    kind: workspaceKind, title: z.string().max(120),
    fields: z.record(z.string().max(60), z.string().max(2000)),
  })).max(1000),
  templateFills: z.record(z.string().max(80), z.record(z.string().max(60), z.string().max(2000))),
  projectChecks: z.array(z.object({
    projectNo: z.number().int().min(1).max(6),
    kind: z.enum(["task", "evidence", "decision"]), idx: z.number().int().min(0).max(50),
  })).max(1000),
  projectNotes: z.array(z.object({
    projectNo: z.number().int().min(1).max(6),
    spec: z.string().max(20000), retro: z.string().max(20000),
  })).max(6),
  exams: z.array(z.object({
    domain: z.number().int().min(1).max(8), bestScore: z.number().int().min(0).max(100),
    total: z.number().int().min(0).max(100), passed: z.boolean(),
    attempts: z.number().int().min(0).max(10000),
  })).max(8),
  freshness: z.array(z.object({
    itemId: z.string().max(120), reviewedAt: z.number(), nextDueAt: z.number(),
  })).max(1000),
  prefs: z.record(z.string().max(60), z.string().max(500)),
});
type BackupPayload = z.infer<typeof backupPayload>;

async function buildBackup(ctx: Ctx): Promise<BackupPayload> {
  const db = ctx.db<typeof schema>();
  const marks = await db.select().from(schema.learningMarks);
  const self = await db.select().from(schema.selfAssessments);
  const quiz = await db.select().from(schema.quizAttempts);
  const review = await db.select().from(schema.reviewItems);
  const workspace = await loadWorkspace(ctx);
  const fillsRows = await db.select().from(schema.templateFills);
  const practice = await loadPractice(ctx);
  const templateFills: Record<string, Record<string, string>> = {};
  for (const r of fillsRows) {
    try {
      const parsed: unknown = JSON.parse(r.values);
      const vals: Record<string, string> = {};
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        for (const [k, v] of Object.entries(parsed)) if (typeof v === "string") vals[k] = v;
      }
      templateFills[r.templateId] = vals;
    } catch { templateFills[r.templateId] = {}; }
  }
  return {
    version: 1,
    exportedAt: Date.now(),
    marks: marks.map((r) => ({ nodeId: r.nodeId, kind: r.kind, checkIndex: r.checkIndex })),
    selfAssessments: self.map((r) => ({ domain: r.domain, level: r.level })),
    quizAttempts: quiz.map((r) => ({
      quizId: r.quizId, chosen: r.chosen, correct: r.correct === 1, attempts: r.attempts,
    })),
    reviewItems: review.map((r) => ({
      kind: r.refKind, refId: r.refId, stage: r.stage, dueAt: r.dueAt,
      lastResult: r.lastResult, reviews: r.reviews,
    })),
    workspace: workspace.records.map((r) => ({ kind: r.kind, title: r.title, fields: r.fields })),
    templateFills,
    projectChecks: practice.projectChecks,
    projectNotes: practice.projectNotes,
    exams: practice.exams,
    freshness: practice.freshness,
    prefs: practice.prefs,
  };
}

export const Actions = {
  getLearningState: defineAction({
    description: "读取全部学习状态：收藏、已掌握、学习清单与实践打卡。",
    request: z.object({}),
    response: stateResponse,
    async handler(ctx) {
      return loadState(ctx);
    },
  }),

  toggleMark: defineAction({
    description: "切换某节点的收藏 / 已掌握 / 学习清单标记，返回最新学习状态。",
    request: z.object({
      nodeId: z.string().trim().min(1).max(120),
      kind: markKind,
    }),
    response: stateResponse,
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const existing = await db
        .select()
        .from(schema.learningMarks)
        .where(
          and(
            eq(schema.learningMarks.nodeId, args.nodeId),
            eq(schema.learningMarks.kind, args.kind),
            eq(schema.learningMarks.checkIndex, -1),
          ),
        );
      if (existing.length > 0) {
        await db
          .delete(schema.learningMarks)
          .where(
            and(
              eq(schema.learningMarks.nodeId, args.nodeId),
              eq(schema.learningMarks.kind, args.kind),
              eq(schema.learningMarks.checkIndex, -1),
            ),
          );
      } else {
        await db
          .insert(schema.learningMarks)
          .values({ nodeId: args.nodeId, kind: args.kind, checkIndex: -1 })
          .onConflictDoNothing();
      }
      ctx.invalidateQueries();
      return loadState(ctx);
    },
  }),

  toggleCheck: defineAction({
    description: "切换某节点某条实践任务的打卡状态，返回最新学习状态。",
    request: z.object({
      nodeId: z.string().trim().min(1).max(120),
      index: z.number().int().min(0).max(50),
    }),
    response: stateResponse,
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const existing = await db
        .select()
        .from(schema.learningMarks)
        .where(
          and(
            eq(schema.learningMarks.nodeId, args.nodeId),
            eq(schema.learningMarks.kind, "check"),
            eq(schema.learningMarks.checkIndex, args.index),
          ),
        );
      if (existing.length > 0) {
        await db
          .delete(schema.learningMarks)
          .where(
            and(
              eq(schema.learningMarks.nodeId, args.nodeId),
              eq(schema.learningMarks.kind, "check"),
              eq(schema.learningMarks.checkIndex, args.index),
            ),
          );
      } else {
        await db
          .insert(schema.learningMarks)
          .values({ nodeId: args.nodeId, kind: "check", checkIndex: args.index })
          .onConflictDoNothing();
      }
      ctx.invalidateQueries();
      return loadState(ctx);
    },
  }),

  clearLearningState: defineAction({
    description: "清空全部学习状态（收藏、已掌握、清单与打卡）。",
    request: z.object({}),
    response: stateResponse,
    async handler(ctx) {
      const db = ctx.db<typeof schema>();
      await db.delete(schema.learningMarks);
      await db.delete(schema.selfAssessments);
      await db.delete(schema.quizAttempts);
      await db.delete(schema.reviewItems);
      await db.delete(schema.projectChecks);
      await db.delete(schema.projectNotes);
      await db.delete(schema.domainExams);
      await db.delete(schema.freshnessReviews);
      await db.delete(schema.userPrefs);
      ctx.invalidateQueries();
      return { favorites: [], mastered: [], list: [], checks: [] };
    },
  }),

  getPersonalState: defineAction({
    description: "读取个人层状态：L1–L5 自评（独立存储）与 72 题测验作答/错题。",
    request: z.object({}),
    response: personalResponse,
    async handler(ctx) {
      // 触发旧自评标记迁移（若有）
      await loadState(ctx);
      return loadPersonal(ctx);
    },
  }),

  setSelfAssessment: defineAction({
    description: "设置某领域 L1–L5 自评（level 0 为清除），一领域只保留一级，返回个人层状态。",
    request: z.object({ domain: z.number().int().min(1).max(8), level: z.number().int().min(0).max(5) }),
    response: personalResponse,
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      if (args.level === 0) {
        await db.delete(schema.selfAssessments).where(eq(schema.selfAssessments.domain, args.domain));
      } else {
        const existing = await db.select().from(schema.selfAssessments)
          .where(eq(schema.selfAssessments.domain, args.domain));
        if (existing.length === 0) {
          await db.insert(schema.selfAssessments).values({ domain: args.domain, level: args.level });
        } else {
          await db.update(schema.selfAssessments)
            .set({ level: args.level, updatedAt: new Date() })
            .where(eq(schema.selfAssessments.domain, args.domain));
        }
      }
      ctx.invalidateQueries();
      return loadPersonal(ctx);
    },
  }),

  listQuizQuestions: defineAction({
    description: "列出测验题目（72 题，含题干/选项/提示/关联小节，不含正确答案与解析）。",
    request: z.object({ part: z.string().trim().max(20).optional() }),
    response: z.object({
      total: z.number(),
      questions: z.array(z.object({
        id: z.string(), stageNo: z.number(), part: z.string(), question: z.string(),
        options: z.array(z.string()), hint: z.string(),
        sectionLabel: z.string(), itemId: z.string().nullable(),
      })),
    }),
    async handler(_ctx, args) {
      const qs = QUIZ_BANK.filter((q) => !args.part || q.part === args.part);
      return {
        total: QUIZ_BANK.length,
        questions: qs.map((q) => ({
          id: q.id, stageNo: q.stageNo, part: q.part, question: q.question,
          options: q.options.map((o) => o.text), hint: q.hint,
          sectionLabel: q.sectionLabel, itemId: q.itemId,
        })),
      };
    },
  }),

  submitQuizAnswer: defineAction({
    description: "提交测验答案并由服务端判分，返回对错、正确选项与解析，错题记录供回流复习。",
    request: z.object({ quizId: z.string().trim().min(1).max(80), choice: z.number().int().min(0).max(9) }),
    response: z.object({
      correct: z.boolean(), correctIndex: z.number(), explanation: z.string(),
      feedback: z.string(), sectionLabel: z.string(), personal: personalResponse,
    }),
    async handler(ctx, args) {
      const q = QUIZ_BANK.find((x) => x.id === args.quizId);
      if (!q) throw new Error("题目不存在");
      if (args.choice >= q.options.length) throw new Error("选项不存在");
      const correct = args.choice === q.correctIndex;
      const db = ctx.db<typeof schema>();
      const existing = await db.select().from(schema.quizAttempts)
        .where(eq(schema.quizAttempts.quizId, q.id));
      if (existing.length === 0) {
        await db.insert(schema.quizAttempts)
          .values({ quizId: q.id, chosen: args.choice, correct: correct ? 1 : 0, attempts: 1 });
      } else {
        await db.update(schema.quizAttempts)
          .set({ chosen: args.choice, correct: correct ? 1 : 0,
            attempts: (existing[0]?.attempts ?? 1) + 1, updatedAt: new Date() })
          .where(eq(schema.quizAttempts.quizId, q.id));
      }
      await recordReviewResult(ctx, "quiz", q.id, correct ? "know" : "again");
      ctx.invalidateQueries();
      return {
        correct, correctIndex: q.correctIndex, explanation: q.explanation,
        feedback: q.options[args.choice]?.feedback ?? "",
        sectionLabel: q.sectionLabel,
        personal: await loadPersonal(ctx),
      };
    },
  }),

  listWorkspace: defineAction({
    description: "读取经营工作台记录（竞品/CRM/周报/月报），初始为空不造数。",
    request: z.object({}),
    response: workspaceResponse,
    async handler(ctx) { return loadWorkspace(ctx); },
  }),

  saveWorkspaceRecord: defineAction({
    description: "新增或更新一条经营工作台记录（竞品/CRM/周报/月报），返回全部记录。",
    request: z.object({
      id: z.number().int().positive().optional(),
      kind: workspaceKind,
      title: z.string().trim().min(1).max(120),
      fields: z.record(z.string().max(60), z.string().max(2000)),
    }),
    response: workspaceResponse,
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const fields = JSON.stringify(args.fields);
      if (args.id) {
        await db.update(schema.workspaceRecords)
          .set({ kind: args.kind, title: args.title, fields, updatedAt: new Date() })
          .where(eq(schema.workspaceRecords.id, args.id));
      } else {
        await db.insert(schema.workspaceRecords)
          .values({ kind: args.kind, title: args.title, fields });
      }
      ctx.invalidateQueries();
      return loadWorkspace(ctx);
    },
  }),

  deleteWorkspaceRecord: defineAction({
    description: "删除一条经营工作台记录，返回全部记录。",
    request: z.object({ id: z.number().int().positive() }),
    response: workspaceResponse,
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      await db.delete(schema.workspaceRecords).where(eq(schema.workspaceRecords.id, args.id));
      ctx.invalidateQueries();
      return loadWorkspace(ctx);
    },
  }),

  getTemplateFills: defineAction({
    description: "读取全部模板变量填充草稿。",
    request: z.object({}),
    response: z.object({ fills: z.record(z.string(), z.record(z.string(), z.string())) }),
    async handler(ctx) {
      const db = ctx.db<typeof schema>();
      const rows = await db.select().from(schema.templateFills);
      const fills: Record<string, Record<string, string>> = {};
      for (const r of rows) {
        try {
          const parsed: unknown = JSON.parse(r.values);
          const vals: Record<string, string> = {};
          if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
            for (const [k, v] of Object.entries(parsed)) if (typeof v === "string") vals[k] = v;
          }
          fills[r.templateId] = vals;
        } catch { fills[r.templateId] = {}; }
      }
      return { fills };
    },
  }),

  saveTemplateFill: defineAction({
    description: "保存某模板的变量填充草稿（服务端持久化）。",
    request: z.object({
      templateId: z.string().trim().min(1).max(80),
      values: z.record(z.string().max(60), z.string().max(2000)),
    }),
    response: z.object({ ok: z.boolean() }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const values = JSON.stringify(args.values);
      const existing = await db.select().from(schema.templateFills)
        .where(eq(schema.templateFills.templateId, args.templateId));
      if (existing.length === 0) {
        await db.insert(schema.templateFills).values({ templateId: args.templateId, values });
      } else {
        await db.update(schema.templateFills)
          .set({ values, updatedAt: new Date() })
          .where(eq(schema.templateFills.templateId, args.templateId));
      }
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  getReviewState: defineAction({
    description: "读取间隔复习队列（错题与未掌握节点，1/3/7/14 天档位与到期时间）。",
    request: z.object({}),
    response: reviewResponse,
    async handler(ctx) { return loadReview(ctx); },
  }),

  recordReview: defineAction({
    description: "记录一次复习结果（记得推进间隔档位、忘了回到 1 天档），节点结果回写已掌握状态，返回复习队列与学习状态。",
    request: z.object({
      kind: z.enum(["quiz", "node"]),
      refId: z.string().trim().min(1).max(120),
      result: z.enum(["know", "again"]),
    }),
    response: z.object({ review: reviewResponse, learning: stateResponse }),
    async handler(ctx, args) {
      await recordReviewResult(ctx, args.kind, args.refId, args.result);
      ctx.invalidateQueries();
      return { review: await loadReview(ctx), learning: await loadState(ctx) };
    },
  }),
  getPracticeState: defineAction({
    description: "读取工程实践层状态：项目打卡/规格与复盘、领域结业成绩、时效复核记录与用户偏好。",
    request: z.object({}),
    response: practiceResponse,
    async handler(ctx) { return loadPractice(ctx); },
  }),

  toggleProjectCheck: defineAction({
    description: "切换实战项目某项任务/验收证据/架构决策的勾选状态，返回实践层状态。",
    request: z.object({
      projectNo: z.number().int().min(1).max(6),
      kind: z.enum(["task", "evidence", "decision"]),
      idx: z.number().int().min(0).max(50),
    }),
    response: practiceResponse,
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const where = and(
        eq(schema.projectChecks.projectNo, args.projectNo),
        eq(schema.projectChecks.kind, args.kind),
        eq(schema.projectChecks.idx, args.idx));
      const existing = await db.select().from(schema.projectChecks).where(where);
      if (existing.length > 0) await db.delete(schema.projectChecks).where(where);
      else await db.insert(schema.projectChecks)
        .values({ projectNo: args.projectNo, kind: args.kind, idx: args.idx })
        .onConflictDoNothing();
      ctx.invalidateQueries();
      return loadPractice(ctx);
    },
  }),

  saveProjectNote: defineAction({
    description: "保存实战项目的规格草稿与复盘记录（服务端持久化），返回实践层状态。",
    request: z.object({
      projectNo: z.number().int().min(1).max(6),
      spec: z.string().max(20000),
      retro: z.string().max(20000),
    }),
    response: practiceResponse,
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const existing = await db.select().from(schema.projectNotes)
        .where(eq(schema.projectNotes.projectNo, args.projectNo));
      if (existing.length === 0) {
        await db.insert(schema.projectNotes)
          .values({ projectNo: args.projectNo, spec: args.spec, retro: args.retro });
      } else {
        await db.update(schema.projectNotes)
          .set({ spec: args.spec, retro: args.retro, updatedAt: new Date() })
          .where(eq(schema.projectNotes.projectNo, args.projectNo));
      }
      ctx.invalidateQueries();
      return loadPractice(ctx);
    },
  }),

  listDomainExams: defineAction({
    description: "列出八领域结业测评的题池规模、组卷题量与已有成绩（不含题目与答案）。",
    request: z.object({}),
    response: z.object({
      examSize: z.number(), passRatio: z.number(),
      domains: z.array(z.object({
        domain: z.number(), poolSize: z.number(), paperSize: z.number(),
        record: examRecord.nullable(),
      })),
    }),
    async handler(ctx) {
      const db = ctx.db<typeof schema>();
      const rows = await db.select().from(schema.domainExams);
      return {
        examSize: EXAM_SIZE, passRatio: EXAM_PASS_RATIO,
        domains: [1, 2, 3, 4, 5, 6, 7, 8].map((domain) => {
          const pool = examPool(domain);
          const r = rows.find((x) => x.domain === domain);
          return {
            domain, poolSize: pool.length,
            paperSize: Math.min(EXAM_SIZE, pool.length),
            record: r ? {
              domain: r.domain, bestScore: r.bestScore, total: r.total,
              passed: r.passed === 1, attempts: r.attempts,
            } : null,
          };
        }),
      };
    },
  }),

  startDomainExam: defineAction({
    description: "开始某领域结业测评并返回试卷题目（不含正确答案），题池不足时如实返回实际题量。",
    request: z.object({ domain: z.number().int().min(1).max(8) }),
    response: z.object({
      domain: z.number(), poolSize: z.number(), passRatio: z.number(),
      questions: z.array(z.object({
        id: z.string(), question: z.string(), options: z.array(z.string()),
        hint: z.string(), sectionLabel: z.string(), part: z.string(),
      })),
    }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const existing = await db.select().from(schema.domainExams)
        .where(eq(schema.domainExams.domain, args.domain));
      const attempt = existing[0]?.attempts ?? 0;
      const paper = examPaper(args.domain, attempt);
      return {
        domain: args.domain, poolSize: examPool(args.domain).length,
        passRatio: EXAM_PASS_RATIO,
        questions: paper.map((q) => ({
          id: q.id, question: q.question, options: q.options.map((o) => o.text),
          hint: q.hint, sectionLabel: q.sectionLabel, part: q.part,
        })),
      };
    },
  }),

  submitDomainExam: defineAction({
    description: "提交领域结业测评答案并由服务端判分，≥70% 通过并回写 L 级证据，错题自动入间隔复习。",
    request: z.object({
      domain: z.number().int().min(1).max(8),
      answers: z.array(z.object({
        quizId: z.string().trim().min(1).max(80),
        choice: z.number().int().min(0).max(9),
      })).min(1).max(20),
    }),
    response: z.object({
      domain: z.number(), score: z.number(), total: z.number(), passed: z.boolean(),
      results: z.array(z.object({
        quizId: z.string(), correct: z.boolean(), correctIndex: z.number(),
        explanation: z.string(), sectionLabel: z.string(),
      })),
      personal: personalResponse, practice: practiceResponse,
    }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const existing = await db.select().from(schema.domainExams)
        .where(eq(schema.domainExams.domain, args.domain));
      const attempt = existing[0]?.attempts ?? 0;
      const paper = examPaper(args.domain, attempt);
      const paperIds = new Set(paper.map((q) => q.id));
      const answered = args.answers.filter((a) => paperIds.has(a.quizId));
      if (answered.length !== paper.length) throw new Error("试卷题目不完整，请重新开始测评");
      const results = paper.map((q) => {
        const a = answered.find((x) => x.quizId === q.id);
        const choice = a?.choice ?? -1;
        return {
          quizId: q.id, correct: choice === q.correctIndex,
          correctIndex: q.correctIndex, explanation: q.explanation,
          sectionLabel: q.sectionLabel, choice,
        };
      });
      const score = results.filter((r) => r.correct).length;
      const total = paper.length;
      const passed = total > 0 && score / total >= EXAM_PASS_RATIO;
      for (const r of results) {
        const prev = await db.select().from(schema.quizAttempts)
          .where(eq(schema.quizAttempts.quizId, r.quizId));
        if (prev.length === 0) {
          await db.insert(schema.quizAttempts).values({
            quizId: r.quizId, chosen: Math.max(r.choice, 0),
            correct: r.correct ? 1 : 0, attempts: 1,
          });
        } else {
          await db.update(schema.quizAttempts).set({
            chosen: Math.max(r.choice, 0), correct: r.correct ? 1 : 0,
            attempts: (prev[0]?.attempts ?? 1) + 1, updatedAt: new Date(),
          }).where(eq(schema.quizAttempts.quizId, r.quizId));
        }
        await recordReviewResult(ctx, "quiz", r.quizId, r.correct ? "know" : "again");
      }
      const prevExam = existing[0];
      const bestScore = Math.max(prevExam?.bestScore ?? 0, score);
      const everPassed = (prevExam?.passed ?? 0) === 1 || passed;
      if (prevExam) {
        await db.update(schema.domainExams).set({
          bestScore, total, passed: everPassed ? 1 : 0,
          attempts: prevExam.attempts + 1, updatedAt: new Date(),
        }).where(eq(schema.domainExams.domain, args.domain));
      } else {
        await db.insert(schema.domainExams).values({
          domain: args.domain, bestScore, total,
          passed: passed ? 1 : 0, attempts: 1,
        });
      }
      ctx.invalidateQueries();
      return {
        domain: args.domain, score, total, passed,
        results: results.map(({ choice: _choice, ...r }) => r),
        personal: await loadPersonal(ctx),
        practice: await loadPractice(ctx),
      };
    },
  }),

  markFreshnessReviewed: defineAction({
    description: "标记某易变层条目已复核，按 90 天周期排下次到期，返回实践层状态。",
    request: z.object({ itemId: z.string().trim().min(1).max(120) }),
    response: practiceResponse,
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const now = Date.now();
      const nextDueAt = now + FRESHNESS_CYCLE_DAYS * 24 * 60 * 60 * 1000;
      const existing = await db.select().from(schema.freshnessReviews)
        .where(eq(schema.freshnessReviews.itemId, args.itemId));
      if (existing.length === 0) {
        await db.insert(schema.freshnessReviews)
          .values({ itemId: args.itemId, reviewedAt: now, nextDueAt });
      } else {
        await db.update(schema.freshnessReviews)
          .set({ reviewedAt: now, nextDueAt })
          .where(eq(schema.freshnessReviews.itemId, args.itemId));
      }
      ctx.invalidateQueries();
      return loadPractice(ctx);
    },
  }),

  setPref: defineAction({
    description: "保存用户偏好（如新手引导目标与完成状态），返回实践层状态。",
    request: z.object({
      key: z.string().trim().min(1).max(60),
      value: z.string().max(500),
    }),
    response: practiceResponse,
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const existing = await db.select().from(schema.userPrefs)
        .where(eq(schema.userPrefs.key, args.key));
      if (existing.length === 0) {
        await db.insert(schema.userPrefs).values({ key: args.key, value: args.value });
      } else {
        await db.update(schema.userPrefs)
          .set({ value: args.value, updatedAt: new Date() })
          .where(eq(schema.userPrefs.key, args.key));
      }
      ctx.invalidateQueries();
      return loadPractice(ctx);
    },
  }),

  exportBackup: defineAction({
    description: "导出全部学习数据备份 JSON（标记/自评/测验/复习/工作台/模板/项目/结业/复核/偏好）。",
    request: z.object({}),
    response: z.object({ backup: backupPayload }),
    async handler(ctx) {
      return { backup: await buildBackup(ctx) };
    },
  }),

  importBackup: defineAction({
    description: "导入学习数据备份：merge 取并集与较优值，replace 清空后整体替换；导入前由界面校验并说明冲突。",
    request: z.object({ backup: backupPayload, mode: z.enum(["merge", "replace"]) }),
    response: z.object({
      mode: z.enum(["merge", "replace"]),
      counts: z.object({
        marks: z.number(), selfAssessments: z.number(), quizAttempts: z.number(),
        reviewItems: z.number(), workspace: z.number(), projectChecks: z.number(),
        exams: z.number(),
      }),
      learning: stateResponse, personal: personalResponse, practice: practiceResponse,
    }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const b = args.backup;
      if (args.mode === "replace") {
        await db.delete(schema.learningMarks);
        await db.delete(schema.selfAssessments);
        await db.delete(schema.quizAttempts);
        await db.delete(schema.reviewItems);
        await db.delete(schema.workspaceRecords);
        await db.delete(schema.templateFills);
        await db.delete(schema.projectChecks);
        await db.delete(schema.projectNotes);
        await db.delete(schema.domainExams);
        await db.delete(schema.freshnessReviews);
        await db.delete(schema.userPrefs);
      }
      for (const m of b.marks) {
        await db.insert(schema.learningMarks)
          .values({ nodeId: m.nodeId, kind: m.kind, checkIndex: m.checkIndex })
          .onConflictDoNothing();
      }
      for (const s of b.selfAssessments) {
        const prev = await db.select().from(schema.selfAssessments)
          .where(eq(schema.selfAssessments.domain, s.domain));
        const level = args.mode === "merge"
          ? Math.max(prev[0]?.level ?? 0, s.level) : s.level;
        if (prev.length === 0) {
          await db.insert(schema.selfAssessments).values({ domain: s.domain, level });
        } else {
          await db.update(schema.selfAssessments)
            .set({ level, updatedAt: new Date() })
            .where(eq(schema.selfAssessments.domain, s.domain));
        }
      }
      for (const q of b.quizAttempts) {
        if (!QUIZ_BANK.some((x) => x.id === q.quizId)) continue;
        const prev = await db.select().from(schema.quizAttempts)
          .where(eq(schema.quizAttempts.quizId, q.quizId));
        if (prev.length === 0) {
          await db.insert(schema.quizAttempts).values({
            quizId: q.quizId, chosen: q.chosen, correct: q.correct ? 1 : 0, attempts: q.attempts,
          });
        } else if (args.mode === "replace" || q.attempts >= (prev[0]?.attempts ?? 0)) {
          await db.update(schema.quizAttempts).set({
            chosen: q.chosen, correct: q.correct ? 1 : 0,
            attempts: Math.max(q.attempts, prev[0]?.attempts ?? 0), updatedAt: new Date(),
          }).where(eq(schema.quizAttempts.quizId, q.quizId));
        }
      }
      for (const r of b.reviewItems) {
        const where = and(
          eq(schema.reviewItems.refKind, r.kind), eq(schema.reviewItems.refId, r.refId));
        const prev = await db.select().from(schema.reviewItems).where(where);
        if (prev.length === 0) {
          await db.insert(schema.reviewItems).values({
            refKind: r.kind, refId: r.refId, stage: r.stage, dueAt: r.dueAt,
            lastResult: r.lastResult, reviews: r.reviews,
          });
        } else if (args.mode === "replace" || r.stage >= (prev[0]?.stage ?? 0)) {
          await db.update(schema.reviewItems).set({
            stage: r.stage, dueAt: r.dueAt, lastResult: r.lastResult,
            reviews: Math.max(r.reviews, prev[0]?.reviews ?? 0), updatedAt: new Date(),
          }).where(where);
        }
      }
      if (args.mode === "replace") {
        for (const w of b.workspace) {
          await db.insert(schema.workspaceRecords)
            .values({ kind: w.kind, title: w.title, fields: JSON.stringify(w.fields) });
        }
      } else {
        const existingWs = await loadWorkspace(ctx);
        const seen = new Set(existingWs.records.map((r) => `${r.kind}|${r.title}|${JSON.stringify(r.fields)}`));
        for (const w of b.workspace) {
          const key = `${w.kind}|${w.title}|${JSON.stringify(w.fields)}`;
          if (seen.has(key)) continue;
          seen.add(key);
          await db.insert(schema.workspaceRecords)
            .values({ kind: w.kind, title: w.title, fields: JSON.stringify(w.fields) });
        }
      }
      for (const [templateId, values] of Object.entries(b.templateFills)) {
        const prev = await db.select().from(schema.templateFills)
          .where(eq(schema.templateFills.templateId, templateId));
        if (prev.length === 0) {
          await db.insert(schema.templateFills)
            .values({ templateId, values: JSON.stringify(values) });
        } else if (Object.values(values).some((v) => v.trim())) {
          await db.update(schema.templateFills)
            .set({ values: JSON.stringify(values), updatedAt: new Date() })
            .where(eq(schema.templateFills.templateId, templateId));
        }
      }
      for (const c of b.projectChecks) {
        await db.insert(schema.projectChecks)
          .values({ projectNo: c.projectNo, kind: c.kind, idx: c.idx })
          .onConflictDoNothing();
      }
      for (const n of b.projectNotes) {
        const prev = await db.select().from(schema.projectNotes)
          .where(eq(schema.projectNotes.projectNo, n.projectNo));
        if (prev.length === 0) {
          await db.insert(schema.projectNotes)
            .values({ projectNo: n.projectNo, spec: n.spec, retro: n.retro });
        } else {
          await db.update(schema.projectNotes).set({
            spec: n.spec.trim() ? n.spec : (prev[0]?.spec ?? ""),
            retro: n.retro.trim() ? n.retro : (prev[0]?.retro ?? ""),
            updatedAt: new Date(),
          }).where(eq(schema.projectNotes.projectNo, n.projectNo));
        }
      }
      for (const e of b.exams) {
        const prev = await db.select().from(schema.domainExams)
          .where(eq(schema.domainExams.domain, e.domain));
        if (prev.length === 0) {
          await db.insert(schema.domainExams).values({
            domain: e.domain, bestScore: e.bestScore, total: e.total,
            passed: e.passed ? 1 : 0, attempts: e.attempts,
          });
        } else {
          await db.update(schema.domainExams).set({
            bestScore: Math.max(prev[0]?.bestScore ?? 0, e.bestScore),
            total: e.total || (prev[0]?.total ?? 0),
            passed: (prev[0]?.passed ?? 0) === 1 || e.passed ? 1 : 0,
            attempts: Math.max(prev[0]?.attempts ?? 0, e.attempts),
            updatedAt: new Date(),
          }).where(eq(schema.domainExams.domain, e.domain));
        }
      }
      for (const f of b.freshness) {
        const prev = await db.select().from(schema.freshnessReviews)
          .where(eq(schema.freshnessReviews.itemId, f.itemId));
        if (prev.length === 0) {
          await db.insert(schema.freshnessReviews)
            .values({ itemId: f.itemId, reviewedAt: f.reviewedAt, nextDueAt: f.nextDueAt });
        } else if (f.reviewedAt >= (prev[0]?.reviewedAt ?? 0)) {
          await db.update(schema.freshnessReviews)
            .set({ reviewedAt: f.reviewedAt, nextDueAt: f.nextDueAt })
            .where(eq(schema.freshnessReviews.itemId, f.itemId));
        }
      }
      for (const [key, value] of Object.entries(b.prefs)) {
        const prev = await db.select().from(schema.userPrefs)
          .where(eq(schema.userPrefs.key, key));
        if (prev.length === 0) await db.insert(schema.userPrefs).values({ key, value });
        else await db.update(schema.userPrefs)
          .set({ value, updatedAt: new Date() }).where(eq(schema.userPrefs.key, key));
      }
      ctx.invalidateQueries();
      return {
        mode: args.mode,
        counts: {
          marks: b.marks.length, selfAssessments: b.selfAssessments.length,
          quizAttempts: b.quizAttempts.length, reviewItems: b.reviewItems.length,
          workspace: b.workspace.length, projectChecks: b.projectChecks.length,
          exams: b.exams.length,
        },
        learning: await loadState(ctx),
        personal: await loadPersonal(ctx),
        practice: await loadPractice(ctx),
      };
    },
  }),
} satisfies ActionsModule;
