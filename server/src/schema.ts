import { integer, primaryKey, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";

// One row per learning mark. kind: favorite | mastered | list | check.
// check rows carry check_index (the practice item index within the node);
// other kinds use -1. Presence of a row means the mark is on.
export const learningMarks = sqliteTable(
  "learning_marks",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    nodeId: text("node_id").notNull(),
    kind: text("kind", { enum: ["favorite", "mastered", "list", "check"] }).notNull(),
    checkIndex: integer("check_index").notNull().default(-1),
    createdAt: integer("created_at", { mode: "timestamp_ms" })
      .notNull()
      .$defaultFn(() => new Date()),
  },
  (t) => [uniqueIndex("learning_marks_unique").on(t.nodeId, t.kind, t.checkIndex)],
);

// L1–L5 自评：独立存储，一领域一行（level 1–5），不占用学习清单计数。
export const selfAssessments = sqliteTable("self_assessments", {
  domain: integer("domain").primaryKey(),
  level: integer("level").notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

// 测验作答记录：每题保留最近一次作答（错题回流与诊断推荐的数据源）。
export const quizAttempts = sqliteTable("quiz_attempts", {
  quizId: text("quiz_id").primaryKey(),
  chosen: integer("chosen").notNull(),
  correct: integer("correct").notNull(),
  attempts: integer("attempts").notNull().default(1),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

// 经营工作台记录（单独放置的用户数据）：竞品 / CRM / 周报 / 月报。
export const workspaceRecords = sqliteTable("workspace_records", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  kind: text("kind", { enum: ["competitor", "crm", "weekly", "monthly"] }).notNull(),
  title: text("title").notNull(),
  fields: text("fields").notNull().default("{}"),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

// 模板变量填充草稿：一模板一行，values 为 JSON（变量名 → 填写值）。
export const templateFills = sqliteTable("template_fills", {
  templateId: text("template_id").primaryKey(),
  values: text("fill_values").notNull().default("{}"),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

// 实战项目工作台打卡：六个递进项目的任务/证据/架构决策勾选，存在即完成。
export const projectChecks = sqliteTable(
  "project_checks",
  {
    projectNo: integer("project_no").notNull(),
    kind: text("kind", { enum: ["task", "evidence", "decision"] }).notNull(),
    idx: integer("idx").notNull(),
    createdAt: integer("created_at", { mode: "timestamp_ms" })
      .notNull()
      .$defaultFn(() => new Date()),
  },
  (t) => [primaryKey({ columns: [t.projectNo, t.kind, t.idx] })],
);

// 实战项目规格草稿与复盘记录：一项目一行，用户自己填写，初始为空。
export const projectNotes = sqliteTable("project_notes", {
  projectNo: integer("project_no").primaryKey(),
  spec: text("spec").notNull().default(""),
  retro: text("retro").notNull().default(""),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

// 八领域结业测评成绩：服务端判分，通过（≥70%）回写 L 级证据。
export const domainExams = sqliteTable("domain_exams", {
  domain: integer("domain").primaryKey(),
  bestScore: integer("best_score").notNull().default(0),
  total: integer("total").notNull().default(0),
  passed: integer("passed").notNull().default(0),
  attempts: integer("attempts").notNull().default(0),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

// 内容时效复核记录：易变层条目（工具 52）标记已复核后按周期排下次到期。
export const freshnessReviews = sqliteTable("freshness_reviews", {
  itemId: text("item_id").primaryKey(),
  reviewedAt: integer("reviewed_at").notNull(),
  nextDueAt: integer("next_due_at").notNull(),
});

// 用户偏好（新手引导目标/完成状态等）：键值存储，初始为空。
export const userPrefs = sqliteTable("user_prefs", {
  key: text("key").primaryKey(),
  value: text("value").notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

// 间隔复习队列（简化艾宾浩斯 1/3/7/14 天）：错题与未掌握节点各一行。
// stage 0..3 对应下次间隔；due_at 为到期毫秒时间戳。
export const reviewItems = sqliteTable(
  "review_items",
  {
    refKind: text("ref_kind", { enum: ["quiz", "node"] }).notNull(),
    refId: text("ref_id").notNull(),
    stage: integer("stage").notNull().default(0),
    dueAt: integer("due_at").notNull(),
    lastResult: text("last_result", { enum: ["know", "again"] }).notNull().default("again"),
    reviews: integer("reviews").notNull().default(0),
    updatedAt: integer("updated_at", { mode: "timestamp_ms" })
      .notNull()
      .$defaultFn(() => new Date()),
  },
  (t) => [primaryKey({ columns: [t.refKind, t.refId] })],
);
