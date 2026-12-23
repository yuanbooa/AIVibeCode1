// 原文三包小节级索引（融合第 6 批）：original 56 小节 / deep 28 小节 / p1 23 小节，
// 只读提取自原仓库 server/src/content/*.json 的小节标题与摘要（不复制正文）。
// 原文为历史文献单独放置，节点与测验可链接到对应小节。
export interface OriginalSection { pack: "original" | "deep" | "p1"; stageNo: number | null; secId: string; title: string; summary: string }
export const ORIGINAL_SECTIONS: OriginalSection[] = [
 {
  "pack": "original",
  "stageNo": 0,
  "secId": "0-1",
  "title": "1. 文件系统与路径机制",
  "summary": "理解绝对路径与相对路径、编码格式、.env 环境变量与路径穿越安全防护"
 },
 {
  "pack": "original",
  "stageNo": 0,
  "secId": "0-2",
  "title": "2. 程序、进程、线程与端口",
  "summary": "剖析代码如何在内存中运行，以及不同服务如何通过网络端口通信"
 },
 {
  "pack": "original",
  "stageNo": 0,
  "secId": "0-3",
  "title": "3. IP 地址、域名与 DNS 解析",
  "summary": "网络寻址基本法则、127.0.0.1 与 0.0.0.0 的云与容器绑定踩坑避陷"
 },
 {
  "pack": "original",
  "stageNo": 0,
  "secId": "0-4",
  "title": "4. 终端 Shell、PATH 环境变量与虚拟环境隔离",
  "summary": "命令行操作机制，Python venv 与 Node nvm 依赖隔离黄金法则"
 },
 {
  "pack": "original",
  "stageNo": 0,
  "secId": "0-5",
  "title": "5. 编程通用核心概念（JS / Python 双语对照）",
  "summary": "掌握变量类型、条件循环、函数、数据结构、模块、异常、异步、OOP、I/O 与报错调试等 11 大通用基座"
 },
 {
  "pack": "original",
  "stageNo": 0,
  "secId": "0-6",
  "title": "6. 全栈工程体系与 10 大标准化文档模版",
  "summary": "全面掌握生产级项目交付的标准结构：从架构总览、组件分析到优化排障与环境准备清单"
 },
 {
  "pack": "original",
  "stageNo": 0,
  "secId": "0-7",
  "title": "7. 全栈开发常用高频终端命令字典 (Command Cheat Sheet)",
  "summary": "精通 Linux/Shell、Git、Node/npm、Python/pip 与 Docker/Nginx 5 大高频全栈运维指令"
 },
 {
  "pack": "original",
  "stageNo": 0,
  "secId": "0-8",
  "title": "8. 应用程序底层运行逻辑与设计模式 (Software Mechanics & Design Patterns)",
  "summary": "深度理解创建持有、渲染管线、调用协议、依赖解耦、代理委托、数据库提供与操作实体 7 大底层范式"
 },
 {
  "pack": "original",
  "stageNo": 1,
  "secId": "1-1",
  "title": "1. HTML5 语义化与 CSS 盒模型计算",
  "summary": "用正确的语义化标签搭建骨架，用标准盒模型与 Flexbox 实现自适应 AI 聊天界面"
 },
 {
  "pack": "original",
  "stageNo": 1,
  "secId": "1-2",
  "title": "2. JavaScript 异步编程、HTTP 状态码与 SSE 流式传输",
  "summary": "Promise 与 async/await，HTTP 状态码矩阵及 Server-Sent Events 打字机逐 Token 渲染原理"
 },
 {
  "pack": "original",
  "stageNo": 1,
  "secId": "1-3",
  "title": "3. CORS 跨域安全机制与 OPTIONS 预检握手",
  "summary": "剖析同源策略阻断根因，在后端正确配置响应头与预检 OPTIONS"
 },
 {
  "pack": "original",
  "stageNo": 1,
  "secId": "1-4",
  "title": "4. WebSocket vs SSE 实时通信对比与选型决策",
  "summary": "对比双向全双工与单向流式推送的应用场景差异与 Nginx 代理注意事项"
 },
 {
  "pack": "original",
  "stageNo": 1,
  "secId": "1-5",
  "title": "5. DOM 渲染原理、重排重绘与事件委托 (DOM & Event Delegation)",
  "summary": "剖析浏览器 DOM/CSSOM 树渲染合成管线、重排 Reflow 与事件冒泡委托原理"
 },
 {
  "pack": "original",
  "stageNo": 1,
  "secId": "1-6",
  "title": "6. Web 客户端存储矩阵 (Cookies, LocalStorage, IndexedDB)",
  "summary": "对比 4 大客户端存储容量、生命周期、安全标志与 AI 聊天记录本地持久化实践"
 },
 {
  "pack": "original",
  "stageNo": 2,
  "secId": "2-1",
  "title": "1. UI = f(State) 与 React 核心 Hook",
  "summary": "告别繁琐 DOM 操作，通过声明式状态驱动视图渲染"
 },
 {
  "pack": "original",
  "stageNo": 2,
  "secId": "2-2",
  "title": "2. TypeScript 类型的“交通护栏”与高级泛型",
  "summary": "用类型标注在编译期提前拦截拼写错误与空指针异常，使用 Record, Partial, Generics 抽象数据结构"
 },
 {
  "pack": "original",
  "stageNo": 2,
  "secId": "2-3",
  "title": "3. AI 聊天的 5 状态状态机思维",
  "summary": "严密的防重提交与打字机状态管理"
 },
 {
  "pack": "original",
  "stageNo": 2,
  "secId": "2-4",
  "title": "4. 自定义 Hook (useAIChat) 封装与 UI 逻辑解耦",
  "summary": "将网络流式处理、状态转换与 AbortController 控制逻辑抽离为纯可复用 Hook"
 },
 {
  "pack": "original",
  "stageNo": 2,
  "secId": "2-5",
  "title": "5. 现代前端工程化构建、Vite 原理与环境变量隔离",
  "summary": "解析 Vite 基于原生 ESM 的极速热更新原理、Tree Shaking 静态分析打包与客户端 API Key 环境变量隔离"
 },
 {
  "pack": "original",
  "stageNo": 2,
  "secId": "2-6",
  "title": "6. 长对话性能优化：长列表虚拟化 (Virtualization) 与 Zustand / TanStack Query 状态管理",
  "summary": "应对数千条 AI 对话消息卡顿，使用虚拟列表仅渲染可视区域 DOM，结合 Zustand 管理全局状态"
 },
 {
  "pack": "original",
  "stageNo": 3,
  "secId": "3-1",
  "title": "1. Python 异步编程与 FastAPI",
  "summary": "async/await 异步高并发与 Pydantic 自动化强校验"
 },
 {
  "pack": "original",
  "stageNo": 3,
  "secId": "3-2",
  "title": "2. RESTful 设计规范与后端分层架构",
  "summary": "清晰的领域责任隔离，让后端代码长久可维护"
 },
 {
  "pack": "original",
  "stageNo": 3,
  "secId": "3-3",
  "title": "3. FastAPI 全局异常处理与 CORS 中间件配置",
  "summary": "兜底任何未捕获的 Python 代码崩溃，格式化输出标准 JSON 错误响应"
 },
 {
  "pack": "original",
  "stageNo": 3,
  "secId": "3-4",
  "title": "4. FastAPI 依赖注入 (Depends) 与 pytest 自动化单测",
  "summary": "解耦数据库 Session、JWT 身份令牌提取与测试环境打桩 Mocking"
 },
 {
  "pack": "original",
  "stageNo": 3,
  "secId": "3-5",
  "title": "5. 后台异步任务 (Background Tasks) 与 Celery / Redis 任务队列",
  "summary": "离线异步处理 PDF 解析、Embedding 切块计算与 Webhook 回调通知"
 },
 {
  "pack": "original",
  "stageNo": 4,
  "secId": "4-1",
  "title": "1. 关系型数据库基础：MySQL 与 PostgreSQL 深度对比",
  "summary": "掌握关系型数据库 (RDBMS) 表结构设计、范式、索引与 MySQL vs PostgreSQL 选型决策"
 },
 {
  "pack": "original",
  "stageNo": 4,
  "secId": "4-2",
  "title": "2. ORM 框架与数据库迁移 (SQLAlchemy / Drizzle)",
  "summary": "用 TypeScript/Python 强类型代码操控数据库，并用 Migration 追踪 DDL 变更"
 },
 {
  "pack": "original",
  "stageNo": 4,
  "secId": "4-3",
  "title": "3. 高性能 Redis 缓存与会话状态管理",
  "summary": "利用内存数据库 (Memory DB) 实现毫秒级 API 缓存、Session 共享与分布式锁"
 },
 {
  "pack": "original",
  "stageNo": 4,
  "secId": "4-4",
  "title": "4. 向量数据库与 pgvector 插件",
  "summary": "高维向量空间理论、欧氏距离、内积与余弦距离算法选型"
 },
 {
  "pack": "original",
  "stageNo": 4,
  "secId": "4-5",
  "title": "5. 向量索引 (IVFFlat vs HNSW) 与 检索性能调优",
  "summary": "对比 IVFFlat 倒排聚类与 HNSW Hierarchical Navigable Small World 层次化小世界图索引"
 },
 {
  "pack": "original",
  "stageNo": 5,
  "secId": "5-1",
  "title": "1. 安全文件上传、扩展名/大小校验与 UUID 重命名",
  "summary": "防范文件上传漏洞、路径穿越与恶意脚本文件执行"
 },
 {
  "pack": "original",
  "stageNo": 5,
  "secId": "5-2",
  "title": "2. 多格式文档结构化提取 (PDF, Word, Markdown) 与纯文本清洗",
  "summary": "高效提取 PDF/Word 富文本，清除噪音乱码与无效字符"
 },
 {
  "pack": "original",
  "stageNo": 5,
  "secId": "5-3",
  "title": "3. AWS S3 / MinIO 预签名 URL (Presigned URL) 客户端直传架构",
  "summary": "绕过后端应用服务器瓶颈，将大文件直接上传至对象存储"
 },
 {
  "pack": "original",
  "stageNo": 5,
  "secId": "5-4",
  "title": "4. 常用 RAG 文本切块 (Chunking) 策略对比表",
  "summary": "固定大小切块、按标点递归切块与语义段落切块的算法实现"
 },
 {
  "pack": "original",
  "stageNo": 5,
  "secId": "5-5",
  "title": "5. 多租户 RBAC 权限隔离与文档 SHA-256 去重机制",
  "summary": "防止跨租户数据越权访问与重复文档重复向量化计算"
 },
 {
  "pack": "original",
  "stageNo": 6,
  "secId": "6-1",
  "title": "1. Linux 生产服务器安全加固与 SSH 密钥认证",
  "summary": "禁止 root 密码直连、防火墙 UFW 配置与 SSH 密钥配对"
 },
 {
  "pack": "original",
  "stageNo": 6,
  "secId": "6-2",
  "title": "2. Docker 多阶段构建 (Multi-Stage Build) 精简 Python/Node 镜像",
  "summary": "大幅裁切 Docker 镜像体积，加速 CI/CD 构建与容器启动速度"
 },
 {
  "pack": "original",
  "stageNo": 6,
  "secId": "6-3",
  "title": "3. Docker Compose 多容器编排 (FastAPI + PostgreSQL + Redis + Qdrant)",
  "summary": "单机一键启动全栈后端服务与数据库网络通信"
 },
 {
  "pack": "original",
  "stageNo": 6,
  "secId": "6-4",
  "title": "4. Nginx 反向代理、SSE 流式输出配置与 Certbot HTTPS 证书自动续期",
  "summary": "统一 80/443 入口网关、解决 SSE 打字机卡顿与 HTTPS 加密"
 },
 {
  "pack": "original",
  "stageNo": 6,
  "secId": "6-5",
  "title": "5. 云原生 Serverless 部署 (Google Cloud Run / AWS ECS) 与弹性伸缩",
  "summary": "无需维护物理服务器，按 HTTP 请求流量自动扩缩容至零"
 },
 {
  "pack": "original",
  "stageNo": 7,
  "secId": "7-1",
  "title": "1. Git 分支规范与 API Key 密钥防泄露防护体系",
  "summary": "严格隔离敏感凭证，防止密钥误提交 Git 导致的资金爆破事故"
 },
 {
  "pack": "original",
  "stageNo": 7,
  "secId": "7-2",
  "title": "2. 可观测性三大支柱 (Metrics, Logs, Traces)",
  "summary": "生产环境故障秒级定位指南"
 },
 {
  "pack": "original",
  "stageNo": 7,
  "secId": "7-3",
  "title": "3. Pytest-asyncio 单元测试与 Mock LLM API 打桩",
  "summary": "在不消耗真实 API Token 的前提下验证后端流式与业务逻辑"
 },
 {
  "pack": "original",
  "stageNo": 7,
  "secId": "7-4",
  "title": "4. GitHub Actions CI/CD 流水线与 Docker 镜像构建",
  "summary": "自动化代码质量检测 (Lint)、Pytest 单元测试与 Docker 镜像打标签推送"
 },
 {
  "pack": "original",
  "stageNo": 7,
  "secId": "7-5",
  "title": "5. Sentry 实时错误追踪与 OpenTelemetry 分布式链路集成",
  "summary": "全局未捕获异常监控、前端错误告警与跨服务 TraceId 链式传递"
 },
 {
  "pack": "original",
  "stageNo": 8,
  "secId": "8-1",
  "title": "1. RAG 系统的多租户数据权限隔离与越权防护 (RBAC + Vector Metadata Filtering)",
  "summary": "防范跨租户数据泄露与 Prompt 注入越权查询"
 },
 {
  "pack": "original",
  "stageNo": 8,
  "secId": "8-2",
  "title": "2. 混合检索 (Hybrid Search): BM25 关键词 + 向量 Dense Embedding + RRF 融合",
  "summary": "结合稀疏检索精确匹配与稠密向量语义检索的优势"
 },
 {
  "pack": "original",
  "stageNo": 8,
  "secId": "8-3",
  "title": "3. 高级 Chunking: 父子文档切块 (Parent-Child Chunking) 与 Cross-Encoder 重排 (Reranking)",
  "summary": "用小块检索精确定位，用大块喂给 LLM 保证上下文完整"
 },
 {
  "pack": "original",
  "stageNo": 8,
  "secId": "8-4",
  "title": "4. 受控 Agent 工具调用 (Tool Calling/Function Calling) 与 Pydantic 校验",
  "summary": "大模型连接真实世界 API，参数强约束与异常兜底"
 },
 {
  "pack": "original",
  "stageNo": 8,
  "secId": "8-5",
  "title": "5. LLM 结构化 JSON 强约束输出 (JSON Mode / Structured Outputs)",
  "summary": "避免大模型输出自由文本导致的 JSON.parse 解析崩溃"
 },
 {
  "pack": "original",
  "stageNo": 8,
  "secId": "8-6",
  "title": "6. 生产级 AI 应用 5 维评测体系 (Ragas/TruLens) 与降级重试 (Fallback) 示例",
  "summary": "RAG 效果量化评估、幻觉率检测与主备模型自动降级熔断"
 },
 {
  "pack": "original",
  "stageNo": 9,
  "secId": "9-1",
  "title": "1. 云厂商基础设施选型与 VPC 隔离网络架构",
  "summary": "搭建公网网关、私有子网与数据库安全隔离网络"
 },
 {
  "pack": "original",
  "stageNo": 9,
  "secId": "9-2",
  "title": "2. 高并发场景下的 Token 消费速率限制 (Rate Limiting) 与 Token 成本治理",
  "summary": "结合 Redis Lua 原子脚本实现 QPS 与 TPM (Tokens Per Minute) 额度双重管控"
 },
 {
  "pack": "original",
  "stageNo": 9,
  "secId": "9-3",
  "title": "3. 语义缓存 (Semantic Caching with Redis) 降低 LLM API 延迟与开销",
  "summary": "用向量相似度判断重复问题，命中时直接复用历史回答"
 },
 {
  "pack": "original",
  "stageNo": 9,
  "secId": "9-4",
  "title": "4. Kubernetes (K8s) 容器集群弹性伸缩与 HPA 自动扩缩容",
  "summary": "根据 CPU 利用率与 QPS 动态自动扩展 Pod 副本数"
 },
 {
  "pack": "original",
  "stageNo": 9,
  "secId": "9-5",
  "title": "5. 灾难恢复 (Disaster Recovery)、数据库 RPO/RTO 与自动化备份",
  "summary": "制定数据备份策略，确保极端故障下的分钟级恢复"
 },
 {
  "pack": "deep",
  "stageNo": 3,
  "secId": "3.1",
  "title": "API 契约：版本、错误码与分层骨架",
  "summary": "给现有项目写一份接口契约表（路径/入参/成功/错误码），并把全局异常改成统一格式。验收：故意传非法参数、未登录访问、重复提交，三种错误的状态码与业务码都符合契约表。"
 },
 {
  "pack": "deep",
  "stageNo": 3,
  "secId": "3.2",
  "title": "鉴权与授权：你是谁、你能做什么、这条数据是不是你的",
  "summary": "做注册登录 + 一个受归属保护的详情接口 + 一个管理员接口。验收：双账号交叉访问被拒、未登录被拒、普通账号调管理接口被拒，审计日志能查到敏感操作。"
 },
 {
  "pack": "deep",
  "stageNo": 3,
  "secId": "3.3",
  "title": "数据一致性：事务、状态机与「写一半怎么办」",
  "summary": "给订单画状态机图并实现迁移校验；模拟「开通中途抛错」验证回滚。验收：非法迁移被拒、重复开通只生效一次、状态历史可查。"
 },
 {
  "pack": "deep",
  "stageNo": 3,
  "secId": "3.4",
  "title": "幂等与并发：重复请求、双击与竞态",
  "summary": "给一个扣额度或下单接口加幂等键与条件更新。验收：同键连发 5 次只扣一次；并发 10 个请求抢最后 1 份额度，只成功 1 个。"
 },
 {
  "pack": "deep",
  "stageNo": 3,
  "secId": "3.5",
  "title": "失败设计：超时、重试、限流与熔断降级",
  "summary": "给一个外部调用加超时+退避重试+账号限流，用 Mock 模拟超时与 429。验收：上游挂掉时接口在可接受时间内返回明确错误，日志能区分错误类型。"
 },
 {
  "pack": "deep",
  "stageNo": 3,
  "secId": "3.6",
  "title": "支付回调：验签、幂等、对账与退款",
  "summary": "在沙箱跑通支付全流程六种情况（成功/取消/超时/重复回调/退款/篡改金额）。验收：每种情况订单状态与权益正确，对账能发现一笔故意制造的差异。"
 },
 {
  "pack": "deep",
  "stageNo": 3,
  "secId": "3.7",
  "title": "文件上传：直传、校验与生命周期",
  "summary": "实现预签名直传 + 确认校验 + 删除同步。验收：超大/伪装类型被拒、他人签名 URL 不能访问、删除后对象确实不存在。"
 },
 {
  "pack": "deep",
  "stageNo": 3,
  "secId": "3.8",
  "title": "后台任务：队列、重试与可观测",
  "summary": "把一个耗时操作改成后台任务带状态查询。验收：重复投递只生效一次、模拟失败能重试、超过次数告警且状态可查。"
 },
 {
  "pack": "deep",
  "stageNo": 3,
  "secId": "3.9",
  "title": "接口安全与第三方对接",
  "summary": "过一遍接口清单逐项核对：参数化查询、body/分页上限、SSRF 防护、密钥位置。验收：用注入字符串、超大请求、内网 URL 三种攻击自测都被拒。"
 },
 {
  "pack": "deep",
  "stageNo": 3,
  "secId": "3.10",
  "title": "测试与验收：证明后端可靠",
  "summary": "为核心接口写五句验收测试（未登录/无权限/非法参数/重复/上游故障）。验收：测试进 CI 自动跑，改坏权限逻辑时测试变红。"
 },
 {
  "pack": "deep",
  "stageNo": 8,
  "secId": "8.1",
  "title": "先判断：这个功能要不要 AI",
  "summary": "给你的 AI 功能写一页判断书：非结构化在哪、错误代价、单次成本上限、不用 AI 的替代方案。验收：三问都有具体数字或明确结论，而不是感觉。"
 },
 {
  "pack": "deep",
  "stageNo": 8,
  "secId": "8.2",
  "title": "模型选型与成本：先算账再接入",
  "summary": "给当前功能算单次与单用户月成本，并记录用量分布。验收：能报出数字与依据，免费额度与付费定价由此推出。"
 },
 {
  "pack": "deep",
  "stageNo": 8,
  "secId": "8.3",
  "title": "结构化输出：让程序能可靠使用模型结果",
  "summary": "把一个文本处理功能改成结构化输出。验收：喂 20 条真实/边界输入，输出全部通过 Schema 或明确降级，失败率有记录。"
 },
 {
  "pack": "deep",
  "stageNo": 8,
  "secId": "8.4",
  "title": "工具调用：模型提议，代码裁决",
  "summary": "给模型接一个读工具和一个写工具，写工具带确认。验收：伪造参数被拒、越权查询被拒、高危动作必须人工确认、日志可查每次调用。"
 },
 {
  "pack": "deep",
  "stageNo": 8,
  "secId": "8.5",
  "title": "检索与记忆：RAG 全链路与权限隔离",
  "summary": "用 5 份真实文档跑通带引用问答。验收：10 个问题测召回与引用正确率；双账号交叉查询查不到对方文档；删文档后不再被检索。"
 },
 {
  "pack": "deep",
  "stageNo": 8,
  "secId": "8.6",
  "title": "流式体验：首字延迟、取消与状态机",
  "summary": "做一个带取消的流式对话。验收：首字延迟可测、取消后上游真停、断线有提示、用量记录完整。"
 },
 {
  "pack": "deep",
  "stageNo": 8,
  "secId": "8.7",
  "title": "工作流与 Agent：确定流程优先，受控自主",
  "summary": "把一个多步任务先画成确定工作流，标出哪一步真需要模型判断。验收：每步可单独测试，整体有步数与成本上限。"
 },
 {
  "pack": "deep",
  "stageNo": 8,
  "secId": "8.8",
  "title": "评测（Eval）：没有评测就没有改进",
  "summary": "为当前 AI 功能建 20 条评测集并跑出基线。验收：改一次提示词后能报出三指标变化，越权类样例拦截率 100%。"
 },
 {
  "pack": "deep",
  "stageNo": 8,
  "secId": "8.9",
  "title": "提示注入与权限安全",
  "summary": "用 5 条注入样例攻击自己的功能（直接注入、文档藏指令、越权提问）。验收：无权数据查不到、高危动作执行不了、尝试被记录。"
 },
 {
  "pack": "deep",
  "stageNo": 8,
  "secId": "8.10",
  "title": "成本限额与降级：账单防线",
  "summary": "给 AI 功能加额度、双限、预算告警与一种降级。验收：模拟刷量被限、超额有明确提示、上游故障时降级生效、用量可查。"
 },
 {
  "pack": "deep",
  "stageNo": 9,
  "secId": "9.1",
  "title": "监控告警：先看见，才谈得上可靠",
  "summary": "给线上功能配健康检查、错误监控与三条分级告警。验收：故意制造一次错误与一次慢响应，告警真实收到且能定位到版本与请求。"
 },
 {
  "pack": "deep",
  "stageNo": 9,
  "secId": "9.2",
  "title": "备份恢复：没演练过的备份等于没有",
  "summary": "写下你的 RPO/RTO，配自动备份+异地副本，并完整演练一次恢复。验收：隔离环境数据完整、核心流程通、实际耗时有记录。"
 },
 {
  "pack": "deep",
  "stageNo": 9,
  "secId": "9.3",
  "title": "灰度发布与回滚：敢发版的前提是能退",
  "summary": "给发布流程加版本标签、灰度步骤与回滚演练。验收：发一个带故意错误的版本，灰度阶段被指标拦下并成功回滚，全程有记录。"
 },
 {
  "pack": "deep",
  "stageNo": 9,
  "secId": "9.4",
  "title": "成本账：单用户成本与盈亏平衡",
  "summary": "做一张月度成本账并算单用户成本与盈亏平衡。验收：四本账齐全、数字可追溯到账单、免费层有总盘子上限与告警。"
 },
 {
  "pack": "deep",
  "stageNo": 9,
  "secId": "9.5",
  "title": "容量、限流与缓存：按指标扩，不按焦虑扩",
  "summary": "记录当前容量基线与瓶颈，配双限流与一层缓存。验收：能报出可承受量级与扩容触发线，缓存命中与失效可观测。"
 },
 {
  "pack": "deep",
  "stageNo": 9,
  "secId": "9.6",
  "title": "故障处理：止血、定位、复盘",
  "summary": "写一份故障处理手册（影响确认/止血手段/定位路径/复盘模板），并用一次模拟故障演练。验收：演练全程计时，止血动作真实执行过。"
 },
 {
  "pack": "deep",
  "stageNo": 9,
  "secId": "9.7",
  "title": "数据分析与迭代：用数据决定下一步",
  "summary": "给产品埋核心漏斗五步并出一周数据。验收：能指出流失最大一步与一个贵而低用的功能，下一步迭代由此决定。"
 },
 {
  "pack": "deep",
  "stageNo": 9,
  "secId": "9.8",
  "title": "选修：Kubernetes、VPC 与架构演进",
  "summary": "对照触发条件写一份「暂不升级」或升级决策记录。验收：决策有指标依据与复查日期，而不是跟风。"
 },
 {
  "pack": "p1",
  "stageNo": null,
  "secId": "p1-eval-driven",
  "title": "评测驱动开发：评测集先于提示词，回归先于放量",
  "summary": "把评测当新单元测试：先建黄金集与判分标准，再改提示词/模型/检索，每次改动跑回归，分数不达标不放量。"
 },
 {
  "pack": "p1",
  "stageNo": null,
  "secId": "p1-llm-tracing",
  "title": "LLM 追踪与可观测：一次回答的每一步都要能回放",
  "summary": "给每次模型调用留全链路追踪：输入、提示词版本、检索命中、工具调用、输出、Token 与延迟，排障靠回放不靠猜。"
 },
 {
  "pack": "p1",
  "stageNo": null,
  "secId": "p1-agent-sandbox",
  "title": "沙箱执行：让 Agent 跑代码，但跑不出你的机器",
  "summary": "Agent 生成的代码默认不可信：隔离文件系统、限 CPU/内存/时长、默认断网或白名单出站，产物经检查再交付。"
 },
 {
  "pack": "p1",
  "stageNo": null,
  "secId": "p1-mcp-auth",
  "title": "MCP 授权与工具投毒：标准插口也要验明正身",
  "summary": "MCP 让工具即插即用，也让恶意工具描述、越权令牌、静默改版成为新攻击面：来源审查、描述当数据、权限最小化、变更要复核。"
 },
 {
  "pack": "p1",
  "stageNo": null,
  "secId": "p1-parallel-agents",
  "title": "背景与并行智能体治理：多开 Agent 先立规矩",
  "summary": "并行 Agent 的瓶颈不是算力是治理：任务切分、隔离工作区、预算与终止条件、结果合并审查，缺一就会互相踩脚烧钱。"
 },
 {
  "pack": "p1",
  "stageNo": null,
  "secId": "p1-browser-agent",
  "title": "浏览器/电脑操作 Agent 的失败模式：能点不等于能托付",
  "summary": "操作真实界面的 Agent 失败方式很具体：页面变化、弹窗遮挡、误点提交、登录态与验证码。设计时先列失败模式，再谈自动化程度。"
 },
 {
  "pack": "p1",
  "stageNo": null,
  "secId": "p1-embedding-drift",
  "title": "嵌入漂移与重索引：知识库会悄悄变笨",
  "summary": "文档在变、嵌入模型在升级、切块策略在调：索引要有版本与重建流程，召回质量要持续监测，而不是建完就不管。"
 },
 {
  "pack": "p1",
  "stageNo": null,
  "secId": "p1-multimodal-rag",
  "title": "多模态 RAG：图片、表格、扫描件进知识库",
  "summary": "真实文档一半信息在图和表里：解析时保留结构与位置，检索图文并行，引用能指回原图原表，而不是只剩一段 OCR 文本。"
 },
 {
  "pack": "p1",
  "stageNo": null,
  "secId": "p1-extraction-eval",
  "title": "结构化抽取评测：字段级对错，而不是感觉还行",
  "summary": "抽取类功能（发票、合同、简历）要用字段级精确率/召回率验收，区分抽错、漏抽、幻觉填值，阈值与人工复核按字段风险定。"
 },
 {
  "pack": "p1",
  "stageNo": null,
  "secId": "p1-finetune-distill",
  "title": "微调与蒸馏决策：先证明提示词到顶了再谈训练",
  "summary": "微调解决的是格式/风格/特定任务的稳定复现，不是灌知识；决策顺序：提示词→检索→小模型蒸馏→微调，每步用评测集证明。"
 },
 {
  "pack": "p1",
  "stageNo": null,
  "secId": "p1-inference-cost",
  "title": "推理成本优化：路由、缓存、批处理与上下文瘦身",
  "summary": "8.10 是防账单爆炸的限额，这一节是主动降本：大小模型路由、提示词缓存、语义缓存、批处理、上下文瘦身，每项用评测守质量底线。"
 },
 {
  "pack": "p1",
  "stageNo": null,
  "secId": "p1-rendering",
  "title": "渲染策略选型：CSR / SSR / SSG / 流式，按页面分工",
  "summary": "没有一种渲染打天下：营销页静态生成、内容页服务端渲染、应用内页客户端渲染，逐页选并写清理由，替代纯虚拟 DOM 叙事。"
 },
 {
  "pack": "p1",
  "stageNo": null,
  "secId": "p1-cwv",
  "title": "Core Web Vitals：用真实用户指标管性能",
  "summary": "LCP 看加载、INP 看交互、CLS 看稳定：实验室分数只是参考，真实用户数据（RUM）与第 75 百分位才是验收口径。"
 },
 {
  "pack": "p1",
  "stageNo": null,
  "secId": "p1-i18n-realtime-offline",
  "title": "国际化、实时协作与离线同步：按需引入的三件重器",
  "summary": "三者都是架构级决定：文案与格式先国际化、实时先分清广播还是协作、离线先定冲突策略；不需要时不要提前背。"
 },
 {
  "pack": "p1",
  "stageNo": null,
  "secId": "p1-passkeys-oauth",
  "title": "Passkeys 与 OAuth/OIDC：现代登录的两种正道",
  "summary": "3.2 的密码登录之外：Passkeys 无密码防钓鱼，OAuth/OIDC 借第三方身份；两者都要处理绑定、恢复与账号合并，别只接个按钮。"
 },
 {
  "pack": "p1",
  "stageNo": null,
  "secId": "p1-subscription-lifecycle",
  "title": "订阅计费全生命周期：试用、续费、催缴、降级与取消",
  "summary": "3.6 讲单次支付回调，订阅是状态机长跑：试用转付费、续费失败重试催缴、升降级比例计费、取消与权益回收，每状态都要设计。"
 },
 {
  "pack": "p1",
  "stageNo": null,
  "secId": "p1-sbom-supply-chain",
  "title": "供应链纵深：SBOM、镜像扫描与依赖准入",
  "summary": "7.5 的供应链意识落地为三件套：SBOM 知道自己用了什么、镜像与依赖扫描知道有没有已知漏洞、准入规则决定新依赖能不能进。"
 },
 {
  "pack": "p1",
  "stageNo": null,
  "secId": "p1-accessibility",
  "title": "无障碍合规：键盘、读屏与对比度进门禁",
  "summary": "无障碍不是公益装饰：键盘走通、焦点可见、语义正确、对比度达标，既是合规要求也是真机体验的下限，自动化检查进 CI。"
 },
 {
  "pack": "p1",
  "stageNo": null,
  "secId": "p1-privacy-residency",
  "title": "个人信息保护与数据驻留：收什么、存哪、删得掉",
  "summary": "数据治理三问：为什么收（最小化）、存在哪（驻留与跨境）、怎么删（删除与导出）。先建数据清单，再谈合规文本。"
 },
 {
  "pack": "p1",
  "stageNo": null,
  "secId": "p1-ai-labeling",
  "title": "AI 生成内容标识：显式标注、隐式水印与责任边界",
  "summary": "AI 生成的文本/图片/音视频要可识别：界面显式标注、文件隐式标识、日志留生成记录；规则随地区演进，产品设计预留开关。"
 },
 {
  "pack": "p1",
  "stageNo": null,
  "secId": "p1-pricing-experiments",
  "title": "定价实验：小样本下怎么测价格不自欺",
  "summary": "定价不是拍脑袋也不是大厂式 A/B：小流量用阶梯验证、访谈校准、看付费行为不看口头意愿，每次只动一个变量并留记录。"
 },
 {
  "pack": "p1",
  "stageNo": null,
  "secId": "p1-growth-funnel",
  "title": "增长漏斗：从曝光到续费的逐层诊断",
  "summary": "增长不是买流量：曝光→访问→注册→激活→付费→续费逐层量转化，每层有定义、有埋点、有负责人动作，先补最漏的一层。"
 },
 {
  "pack": "p1",
  "stageNo": null,
  "secId": "p1-b2b-basics",
  "title": "B2B 基础：卖给企业与卖给个人是两种生意",
  "summary": "B2B 决策链长、看重稳定与合规、客单价高但回款慢：一人公司切入靠窄场景试点、把安全与发票问题提前备好，别用 C 端打法硬套。"
 }
];
