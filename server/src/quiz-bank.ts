// 72 题题库（服务端保存，答案不进客户端）：只读纯文本提取自
// AIVibeCode-current/client/src/learning-data.ts（未运行该仓库代码），
// 选项轮转与解析口径按源文件 ex()/orig() 定义复刻。构成：原文 30 + 阶段互动 30 + 条目练习 12。
export interface QuizQuestion {
  id: string; stageNo: number; part: string; question: string;
  options: { text: string; feedback?: string }[];
  correctIndex: number; hint: string; explanation: string;
  sectionLabel: string; sectionHash: string; itemId: string | null;
}
export const QUIZ_BANK: QuizQuestion[] = [
 {
  "id": "q0-1",
  "stageNo": 0,
  "part": "原文测验",
  "question": "启动开发服务时提示 EADDRINUSE: address already in use :::3000，根因是什么？",
  "options": [
   {
    "text": "该端口已被另一个进程占用，旧服务还没停"
   },
   {
    "text": "当前用户对项目目录没有写入权限，无法启动"
   },
   {
    "text": "配置文件里的端口号写成了字符串而非数字"
   },
   {
    "text": "本机 DNS 解析失败，域名无法指向本地服务"
   }
  ],
  "correctIndex": 0,
  "hint": "先看错误名：Address In Use 字面是什么意思？",
  "explanation": "EADDRINUSE 明确指出该端口已被本地其他进程绑定，需要关闭旧进程或更换端口；权限、类型、DNS 问题会报完全不同的错误。",
  "sectionLabel": "阶段 0 · 小节 0-2 程序、进程、线程与端口",
  "sectionHash": "#/stage/0/orig-sec-0-2",
  "itemId": null
 },
 {
  "id": "q0-2",
  "stageNo": 0,
  "part": "原文测验",
  "question": "处理耗时的 AI API 调用或文件读取时，为什么推荐 async / await 异步语法？",
  "options": [
   {
    "text": "async 会把单线程程序自动拆成多线程并行"
   },
   {
    "text": "等待网络或磁盘时让出执行权，主线程不被卡住"
   },
   {
    "text": "async 能让慢接口本身变快，减少服务器耗时"
   },
   {
    "text": "只要加上 async，异常就不会再抛到调用方"
   }
  ],
  "correctIndex": 1,
  "hint": "区分「等待时去干别的」和「事情本身变快」。",
  "explanation": "async/await 在等待异步 I/O（网络、磁盘、数据库）时让出 CPU 执行权，不卡死主线程事件循环；它不改变接口本身的耗时，也不吞异常。",
  "sectionLabel": "阶段 0 · 小节 0-5 编程通用核心概念",
  "sectionHash": "#/stage/0/orig-sec-0-5",
  "itemId": null
 },
 {
  "id": "q0-3",
  "stageNo": 0,
  "part": "原文测验",
  "question": "在云服务器或 Docker 容器部署 Web 服务时，为什么监听 Host 要绑定 0.0.0.0 而不是 127.0.0.1？",
  "options": [
   {
    "text": "绑定 0.0.0.0 能自动开启 HTTPS 加密传输"
   },
   {
    "text": "绑定 127.0.0.1 时端口会被防火墙默认放行"
   },
   {
    "text": "127.0.0.1 只接受本机回环，外部流量进不来"
   },
   {
    "text": "0.0.0.0 表示随机端口，每次启动都会变化"
   }
  ],
  "correctIndex": 2,
  "hint": "想想容器外、反向代理的流量是从哪条路进来的。",
  "explanation": "127.0.0.1（localhost）仅响应本机回环请求；容器或云服务器上绑定 0.0.0.0 才能接收宿主机与外网代理的流量。HTTPS 与端口随机都与 Host 无关。",
  "sectionLabel": "阶段 0 · 小节 0-2 程序、进程、线程与端口",
  "sectionHash": "#/stage/0/orig-sec-0-2",
  "itemId": null
 },
 {
  "id": "q1-1",
  "stageNo": 1,
  "part": "原文测验",
  "question": "向大模型 API 发请求，接口返回 HTTP 429 状态码，最可能的含义是？",
  "options": [
   {
    "text": "请求参数格式错误，服务端无法解析请求体"
   },
   {
    "text": "登录凭证已经过期，需要重新获取访问令牌"
   },
   {
    "text": "请求频率超限或配额用尽，被服务端限流"
   },
   {
    "text": "服务端内部异常，处理请求时发生崩溃"
   }
  ],
  "correctIndex": 2,
  "hint": "4xx 是客户端侧问题；429 的英文名是 Too Many Requests。",
  "explanation": "429 Too Many Requests 是标准的频控与配额限流状态码；参数错误是 400，凭证问题是 401/403，服务端崩溃是 5xx。",
  "sectionLabel": "阶段 1 · 小节 1-2 JavaScript 异步编程、HTTP 状态码与 SSE",
  "sectionHash": "#/stage/1/orig-sec-1-2",
  "itemId": null
 },
 {
  "id": "q1-2",
  "stageNo": 1,
  "part": "原文测验",
  "question": "关于 CORS 跨域问题，下列哪项是正确的？",
  "options": [
   {
    "text": "后端服务没有启动时，浏览器才会报 CORS 错误"
   },
   {
    "text": "改用 form 表单提交，就能绕过所有跨域限制"
   },
   {
    "text": "只要前端加上请求头，浏览器就会放行跨域读取"
   },
   {
    "text": "浏览器执行同源策略，后端需返回允许的来源头"
   }
  ],
  "correctIndex": 3,
  "hint": "想清楚：谁在拦截、谁才有资格放行？",
  "explanation": "CORS 是浏览器的同源保护机制，后端需返回合规的 Access-Control-Allow-Origin 响应头，浏览器才允许前端读取跨域响应；前端自己加头无效。",
  "sectionLabel": "阶段 1 · 小节 1-3 CORS 跨域安全机制与 OPTIONS 预检",
  "sectionHash": "#/stage/1/orig-sec-1-3",
  "itemId": null
 },
 {
  "id": "q1-3",
  "stageNo": 1,
  "part": "原文测验",
  "question": "持久化存储大模型长文本对话时，为什么优先 IndexedDB 而非 LocalStorage？",
  "options": [
   {
    "text": "LocalStorage 在页面刷新后数据就会被清空"
   },
   {
    "text": "LocalStorage 容量小且同步阻塞，长文本易超限"
   },
   {
    "text": "IndexedDB 能自动把数据同步到云端服务器"
   },
   {
    "text": "LocalStorage 只能存数字，字符串需要先转换"
   }
  ],
  "correctIndex": 1,
  "hint": "从容量上限和同步/异步两个维度比较。",
  "explanation": "LocalStorage 单域名约 5MB 且同步阻塞，容易 QuotaExceededError；IndexedDB 容量大得多且异步非阻塞，更适合长对话历史。",
  "sectionLabel": "阶段 1 · 小节 1-6 Web 客户端存储矩阵",
  "sectionHash": "#/stage/1/orig-sec-1-6",
  "itemId": null
 },
 {
  "id": "q2-1",
  "stageNo": 2,
  "part": "原文测验",
  "question": "在 React AI 聊天界面中，为什么要用 AbortController？",
  "options": [
   {
    "text": "停止生成时真正终止流式请求，不再继续计费"
   },
   {
    "text": "把前端代码编译成 WebAssembly 提升性能"
   },
   {
    "text": "对传输中的 API Key 做端到端加密保护"
   },
   {
    "text": "自动压缩聊天记录，减少上下文 token 占用"
   }
  ],
  "correctIndex": 0,
  "hint": "区分「把界面藏起来」和「把请求真停掉」。",
  "explanation": "AbortController 是 Web 标准 API，调用 abort() 给 fetch 发信号立即关闭 HTTP 连接，停止生成与继续计费；只停界面不停请求仍在烧额度。",
  "sectionLabel": "阶段 2 · 小节 2-3 AI 聊天的 5 状态状态机思维",
  "sectionHash": "#/stage/2/orig-sec-2-3",
  "itemId": null
 },
 {
  "id": "q2-2",
  "stageNo": 2,
  "part": "原文测验",
  "question": "TypeScript 中定义「以数字为 key、字符串为 value」的字典对象，最佳类型是？",
  "options": [
   {
    "text": "Array<string>，表示键值对字典结构类型"
   },
   {
    "text": "any，表示任意键值对且保留类型检查能力"
   },
   {
    "text": "Record<number, string>，约束键与值的类型"
   },
   {
    "text": "string[]，表示以数字为键的字符串字典类型"
   }
  ],
  "correctIndex": 2,
  "hint": "哪个是专门约束键值对结构的内置工具类型？",
  "explanation": "Record<number, string> 是 TypeScript 内置工具类型，专门约束键值对结构；Array/string[] 是数组，any 会放弃类型检查。",
  "sectionLabel": "阶段 2 · 小节 2-2 TypeScript 类型的交通护栏与高级泛型",
  "sectionHash": "#/stage/2/orig-sec-2-2",
  "itemId": null
 },
 {
  "id": "q2-3",
  "stageNo": 2,
  "part": "原文测验",
  "question": "Vite + React 应用中，环境变量要暴露给前端浏览器，变量名必须带什么前缀？",
  "options": [
   {
    "text": "REACT_APP_ 前缀的变量会被 Vite 注入前端"
   },
   {
    "text": "VITE_ 前缀才注入前端，其余变量不暴露"
   },
   {
    "text": "SECRET_ 前缀表示加密之后再注入前端使用"
   },
   {
    "text": "所有环境变量默认注入，靠命名区分用途"
   }
  ],
  "correctIndex": 1,
  "hint": "这是安全隔离设计：默认不暴露，显式标记才暴露。",
  "explanation": "Vite 出于安全隔离，默认只有 VITE_ 前缀变量才注入 import.meta.env；服务端 API 密钥不带前缀就不会暴露给前端。REACT_APP_ 是 CRA 的旧约定。",
  "sectionLabel": "阶段 2 · 小节 2-5 现代前端工程化构建与环境变量隔离",
  "sectionHash": "#/stage/2/orig-sec-2-5",
  "itemId": null
 },
 {
  "id": "q3-1",
  "stageNo": 3,
  "part": "原文测验",
  "question": "为什么 FastAPI 处理大模型 API 调用这类 I/O 密集任务时，性能远高于传统同步框架？",
  "options": [
   {
    "text": "异步事件循环在等待 I/O 时并发处理其他连接"
   },
   {
    "text": "FastAPI 会把 Python 代码编译成机器码运行"
   },
   {
    "text": "FastAPI 默认开启多进程，靠堆进程数量提速"
   },
   {
    "text": "因为它不支持同步代码，逼开发者写异步"
   }
  ],
  "correctIndex": 0,
  "hint": "等待模型返回的几秒钟里，进程在干什么？",
  "explanation": "async/await 事件循环让单线程在等待网络 I/O 时挂起当前连接、出让 CPU 处理其他请求，高效调度海量并发 I/O。",
  "sectionLabel": "阶段 3 · 小节 3-1 Python 异步编程与 FastAPI",
  "sectionHash": "#/stage/3/orig-sec-3-1",
  "itemId": null
 },
 {
  "id": "q3-2",
  "stageNo": 3,
  "part": "原文测验",
  "question": "收到需要处理 3 分钟的 PDF 转换任务，后端最佳处理策略是？",
  "options": [
   {
    "text": "在路由函数里 sleep 等待，靠延长超时解决"
   },
   {
    "text": "让前端每秒轮询同一个同步接口直到完成"
   },
   {
    "text": "把大文件切成小块，让每次请求都在超时内"
   },
   {
    "text": "先返回 202 与任务号，后台队列异步处理"
   }
  ],
  "correctIndex": 3,
  "hint": "HTTP 请求的生命周期撑得住 3 分钟吗？网关会先断。",
  "explanation": "超过 HTTP 超时阈值的长任务必须异步化：丢入 Celery/Redis 后台队列，立即返回 202 与 task_id，前端再查进度，避免网关与浏览器超时断开。",
  "sectionLabel": "阶段 3 · 小节 3-5 后台异步任务与 Celery / Redis 任务队列",
  "sectionHash": "#/stage/3/orig-sec-3-5",
  "itemId": null
 },
 {
  "id": "q3-3",
  "stageNo": 3,
  "part": "原文测验",
  "question": "FastAPI 自动化测试中，app.dependency_overrides 主要解决什么问题？",
  "options": [
   {
    "text": "把数据库与鉴权依赖替换成替身，离线隔离测试"
   },
   {
    "text": "动态升级依赖包版本，避免手动修改配置"
   },
   {
    "text": "覆盖前端传来的参数，防止参数篡改攻击"
   },
   {
    "text": "在生产环境热更新依赖，不用重启服务"
   }
  ],
  "correctIndex": 0,
  "hint": "测试时你最不想真的连上什么？",
  "explanation": "dependency_overrides 在测试期间把 Depends 依赖替换为虚拟 Stub（假数据库 Session、假鉴权），实现离线隔离测试，不侵入生产代码。",
  "sectionLabel": "阶段 3 · 小节 3-4 FastAPI 依赖注入与 pytest 自动化单测",
  "sectionHash": "#/stage/3/orig-sec-3-4",
  "itemId": null
 },
 {
  "id": "q4-1",
  "stageNo": 4,
  "part": "原文测验",
  "question": "开发 AI RAG 应用时，相比 MySQL，选择 PostgreSQL 的最核心优势是？",
  "options": [
   {
    "text": "PostgreSQL 不需要写 SQL，用自然语言查询"
   },
   {
    "text": "pgvector 让业务过滤与向量检索在同一库完成"
   },
   {
    "text": "MySQL 完全不支持事务与外键约束功能"
   },
   {
    "text": "PostgreSQL 只能存向量，不能存普通业务表"
   }
  ],
  "correctIndex": 1,
  "hint": "RAG 查询同时需要哪两种能力？",
  "explanation": "pgvector 让 PostgreSQL 在一个数据库内同时做 SQL 业务过滤与高维向量相似度检索，无需额外搭建独立向量数据库。",
  "sectionLabel": "阶段 4 · 小节 4-4 向量数据库与 pgvector 插件",
  "sectionHash": "#/stage/4/orig-sec-4-4",
  "itemId": null
 },
 {
  "id": "q4-2",
  "stageNo": 4,
  "part": "原文测验",
  "question": "pgvector 中哪种索引被认为是生产环境兼顾召回率与查询速度的首选？",
  "options": [
   {
    "text": "B-Tree 索引，最适合高维向量近邻搜索"
   },
   {
    "text": "Hash 索引，能按相似度排序返回最近邻"
   },
   {
    "text": "HNSW 图索引，兼顾召回率与查询速度"
   },
   {
    "text": "全表扫描，数据量大时反而最快最准"
   }
  ],
  "correctIndex": 2,
  "hint": "B-Tree/Hash 是精确匹配索引，近邻搜索需要什么结构？",
  "explanation": "HNSW 通过多层图结构实现高效近似近邻搜索（ANN），是现代向量检索兼顾召回与 QPS 的行业首选。",
  "sectionLabel": "阶段 4 · 小节 4-5 向量索引与检索性能调优",
  "sectionHash": "#/stage/4/orig-sec-4-5",
  "itemId": null
 },
 {
  "id": "q4-3",
  "stageNo": 4,
  "part": "原文测验",
  "question": "为什么不能用字符串拼接 SQL（例如 f\"SELECT * FROM users WHERE name='{user_input}'\"）？",
  "options": [
   {
    "text": "拼接字符串会让查询计划无法被缓存复用"
   },
   {
    "text": "加号拼接不支持中文字符，容易出现乱码"
   },
   {
    "text": "ORM 生成的 SQL 一定比手写拼接更慢"
   },
   {
    "text": "用户输入能改写 SQL 逻辑，造成注入攻击"
   }
  ],
  "correctIndex": 3,
  "hint": "如果 user_input 里带着引号和 OR，会发生什么？",
  "explanation": "直接拼接允许用户输入颠覆原始 SQL 逻辑（如 ' OR '1'='1），造成 SQL 注入；必须用 ORM 或参数化查询。",
  "sectionLabel": "阶段 4 · 小节 4-1 关系型数据库基础",
  "sectionHash": "#/stage/4/orig-sec-4-1",
  "itemId": null
 },
 {
  "id": "q5-1",
  "stageNo": 5,
  "part": "原文测验",
  "question": "文件上传校验为什么不能只依赖客户端传来的 filename 扩展名？",
  "options": [
   {
    "text": "扩展名可被伪造，必须验文件头魔数与真实类型"
   },
   {
    "text": "扩展名长度有限，无法包含完整的格式信息"
   },
   {
    "text": "前端校验过之后，后端就不用再重复校验"
   },
   {
    "text": "改成随机文件名，就能防住恶意文件上传"
   }
  ],
  "correctIndex": 0,
  "hint": "攻击者能不能把脚本改名成 .pdf 再上传？",
  "explanation": "扩展名与请求头极易伪造（恶意脚本改名 .pdf），必须读取文件头 Magic Bytes 校验真实类型；随机重命名防的是覆盖与路径穿越，不防内容。",
  "sectionLabel": "阶段 5 · 小节 5-1 安全文件上传与校验",
  "sectionHash": "#/stage/5/orig-sec-5-1",
  "itemId": null
 },
 {
  "id": "q5-2",
  "stageNo": 5,
  "part": "原文测验",
  "question": "RAG 文本切块为什么推荐设置 10%~15% 的 Overlap（重叠区域）？",
  "options": [
   {
    "text": "重叠越多召回越多，所以应该尽量加大重叠"
   },
   {
    "text": "重叠能降低 Embedding 模型的计算耗时"
   },
   {
    "text": "这是向量数据库对入库数据的强制要求"
   },
   {
    "text": "防止语义在切分边界断裂，关键上下文丢失"
   }
  ],
  "correctIndex": 3,
  "hint": "切分点刚好落在关键句中间时，检索会丢什么？",
  "explanation": "切分点落在核心概念中间会让向量检索丢失上下文；保留 Overlap 重叠覆盖边缘语义。重叠过大则增加存储与重复召回，并非越大越好。",
  "sectionLabel": "阶段 5 · 小节 5-4 RAG 文本切块策略对比",
  "sectionHash": "#/stage/5/orig-sec-5-4",
  "itemId": null
 },
 {
  "id": "q5-3",
  "stageNo": 5,
  "part": "原文测验",
  "question": "多租户知识库在共享向量库中，如何防止 A 租户查到 B 租户的文档？",
  "options": [
   {
    "text": "在前端界面上用 JavaScript 过滤掉他人数据"
   },
   {
    "text": "在提示词里要求模型不要泄露其他租户内容"
   },
   {
    "text": "写入时带 tenant_id，检索时底层强制过滤"
   },
   {
    "text": "给每个租户分配独立域名，靠域名隔离"
   }
  ],
  "correctIndex": 2,
  "hint": "前端过滤和提示词，哪一个能挡住抓包越权？",
  "explanation": "必须在向量库查询层硬性注入 tenant_id 过滤；前端过滤挡不住 API 抓包，提示词更不是权限系统。",
  "sectionLabel": "阶段 5 · 小节 5-5 多租户 RBAC 权限隔离",
  "sectionHash": "#/stage/5/orig-sec-5-5",
  "itemId": null
 },
 {
  "id": "q6-1",
  "stageNo": 6,
  "part": "原文测验",
  "question": "AI 对话前端为什么推荐 SSE 而不是传统 HTTP 请求一次性返回？",
  "options": [
   {
    "text": "SSE 的数据传输加密级别比 HTTPS 更高"
   },
   {
    "text": "传统 HTTP 请求无法传输 JSON 格式数据"
   },
   {
    "text": "SSE 能绕过浏览器的同源策略直接跨域"
   },
   {
    "text": "SSE 单向持续推送文本流，逐字呈现降首字延迟"
   }
  ],
  "correctIndex": 3,
  "hint": "用户等 30 秒看完整答案，和逐字出现，差别在哪？",
  "explanation": "SSE 是单向持久流式连接，契合 LLM 逐 token 生成，呈现打字机效果并大幅降低首字延迟（TTFT）；加密与跨域都不是它的作用。",
  "sectionLabel": "阶段 6 · 小节 6-4 Nginx 反向代理与 SSE 流式配置",
  "sectionHash": "#/stage/6/orig-sec-6-4",
  "itemId": null
 },
 {
  "id": "q6-2",
  "stageNo": 6,
  "part": "原文测验",
  "question": "Nginx 反向代理 SSE 时不设置 proxy_buffering off，会发生什么？",
  "options": [
   {
    "text": "Nginx 会报错并主动断开 TCP 连接"
   },
   {
    "text": "Nginx 攒满缓冲区才一次性发，流式效果失效"
   },
   {
    "text": "Nginx 会自动把流式响应转成 WebSocket"
   },
   {
    "text": "客户端收到的状态码会变成 502 Bad Gateway"
   }
  ],
  "correctIndex": 1,
  "hint": "buffering 的本职工作是什么？对流式响应意味着什么？",
  "explanation": "默认响应缓冲会把后端 SSE chunk 攒满一整块才推给前端，打字机效果变成长等待后一次性出现；关掉 proxy_buffering 才能逐块透传。",
  "sectionLabel": "阶段 6 · 小节 6-4 Nginx 反向代理与 SSE 流式配置",
  "sectionHash": "#/stage/6/orig-sec-6-4",
  "itemId": null
 },
 {
  "id": "q6-3",
  "stageNo": 6,
  "part": "原文测验",
  "question": "处理多轮对话上下文时，最安全的滑动窗口截断策略是？",
  "options": [
   {
    "text": "丢弃最新对话，只保留用户最早的第一句话内容"
   },
   {
    "text": "不做任何截断，每次把全部历史都发给模型处理"
   },
   {
    "text": "固定保留 System Prompt 并加上最近 N 轮对话"
   },
   {
    "text": "随机删除中间消息，凑够长度即可直接发送出去"
   }
  ],
  "correctIndex": 2,
  "hint": "哪部分上下文永远不能被截掉？",
  "explanation": "锁定 System Prompt 不变，只保留最近 N 轮，既维持连贯又不打爆上下文窗口；全量发送成本与超限都会失控。",
  "sectionLabel": "阶段 6 · 小节 1-2 JavaScript 异步编程、HTTP 状态码与 SSE",
  "sectionHash": "#/stage/6/orig-sec-1-2",
  "itemId": null
 },
 {
  "id": "q7-1",
  "stageNo": 7,
  "part": "原文测验",
  "question": "不小心把真实 API Key push 到 GitHub 公开仓库，最紧急的应对是？",
  "options": [
   {
    "text": "修改提交历史并强制推送，覆盖泄露记录"
   },
   {
    "text": "立即在控制台作废该 Key，并重新生成新 Key"
   },
   {
    "text": "在仓库里补上 .gitignore，忽略密钥文件"
   },
   {
    "text": "把仓库从 Public 改成 Private 就足够了"
   }
  ],
  "correctIndex": 1,
  "hint": "爬虫几秒内就能扫到公开仓库的 Key，改历史还来得及吗？",
  "explanation": "泄露的 Key 可能已被爬取盗用，改历史、加 .gitignore、转私有都撤不回；首要动作是立即作废旧 Key 并换新，再清理历史。",
  "sectionLabel": "阶段 7 · 小节 7-1 Git 分支规范与 API Key 防泄露",
  "sectionHash": "#/stage/7/orig-sec-7-1",
  "itemId": null
 },
 {
  "id": "q7-2",
  "stageNo": 7,
  "part": "原文测验",
  "question": "自动化 CI 流水线中，为什么要给外网 LLM API 写 Mock 打桩测试？",
  "options": [
   {
    "text": "CI 环境被平台禁止发起任何外网请求"
   },
   {
    "text": "Mock 能把 API 响应速度提升到 1000 QPS"
   },
   {
    "text": "避免真实额度消耗与外网抖动，隔离被测逻辑"
   },
   {
    "text": "这是 GitHub Actions 平台的强制规定"
   }
  ],
  "correctIndex": 2,
  "hint": "单元测试要测的是你的逻辑，还是模型厂商的可用性？",
  "explanation": "Mock 隔绝对外部不确定服务与资金的依赖：不烧真实 token、不受外网抖动影响，专注验证自己的业务逻辑。",
  "sectionLabel": "阶段 7 · 小节 7-3 Pytest 单元测试与 Mock LLM API",
  "sectionHash": "#/stage/7/orig-sec-7-3",
  "itemId": null
 },
 {
  "id": "q7-3",
  "stageNo": 7,
  "part": "原文测验",
  "question": "GitHub Actions 构建 Docker 镜像时，用 git commit SHA 做标签的主要目的是？",
  "options": [
   {
    "text": "增加镜像的加密强度，防止被逆向分析"
   },
   {
    "text": "减小镜像的存储体积，加快拉取速度"
   },
   {
    "text": "防止镜像里的代码被他人下载盗用"
   },
   {
    "text": "精确对应源码版本，出问题可快速回滚"
   }
  ],
  "correctIndex": 3,
  "hint": "线上出问题时，你怎么知道跑的是哪次提交？",
  "explanation": "SHA 标签让运行镜像与源码 Git 历史一一对应，方便定位版本并在生产故障时秒级回滚；与加密、体积无关。",
  "sectionLabel": "阶段 7 · 小节 7-4 GitHub Actions CI/CD 流水线",
  "sectionHash": "#/stage/7/orig-sec-7-4",
  "itemId": null
 },
 {
  "id": "q8-1",
  "stageNo": 8,
  "part": "原文测验",
  "question": "多租户 RAG 为什么不能先全库检索、再让 LLM 判断用户是否有权阅读？",
  "options": [
   {
    "text": "LLM 易被注入越权吐出，且浪费上下文与费用"
   },
   {
    "text": "向量数据库不支持存储租户 ID 这类字段"
   },
   {
    "text": "LLM 无法处理超过一百个字的文档内容"
   },
   {
    "text": "只要前端不展示，模型读到也无所谓"
   }
  ],
  "correctIndex": 0,
  "hint": "秘密已经进了提示词，还剩哪道防线？",
  "explanation": "权限过滤必须在向量库检索层用 Filter 切断；把无权数据放进上下文再靠模型自觉，既可能被提示注入套出，也浪费 Top-K 与 token。",
  "sectionLabel": "阶段 8 · 小节 8-1 RAG 多租户数据权限隔离",
  "sectionHash": "#/stage/8/orig-sec-8-1",
  "itemId": null
 },
 {
  "id": "q8-2",
  "stageNo": 8,
  "part": "原文测验",
  "question": "混合检索中，BM25 与 Dense Vector 的优势分别是什么？",
  "options": [
   {
    "text": "BM25 擅长语义泛化，Dense 擅长精确型号匹配"
   },
   {
    "text": "BM25 擅长精确专名匹配，Dense 擅长语义泛化"
   },
   {
    "text": "两者没有本质区别，可以互相替换使用"
   },
   {
    "text": "BM25 只能在前端运行，Dense 只能在后端"
   }
  ],
  "correctIndex": 1,
  "hint": "搜产品型号和搜近义说法，分别靠什么？",
  "explanation": "BM25 靠词频精确匹配专有名词/型号，Dense Vector 靠向量距离理解同义词与语义；混合检索结合两者最稳。",
  "sectionLabel": "阶段 8 · 小节 8-2 混合检索 BM25 + 向量 + RRF",
  "sectionHash": "#/stage/8/orig-sec-8-2",
  "itemId": null
 },
 {
  "id": "q8-3",
  "stageNo": 8,
  "part": "原文测验",
  "question": "父子文档切块（Parent-Child Chunking）策略的核心价值在于？",
  "options": [
   {
    "text": "增加数据库写入复杂度，换取更高安全性"
   },
   {
    "text": "自动把英文文档翻译成中文再入库检索"
   },
   {
    "text": "解决小块检索准与大块上下文全的冲突"
   },
   {
    "text": "节省全部存储空间，不再需要原文文件"
   }
  ],
  "correctIndex": 2,
  "hint": "检索命中率和给模型读的完整度，为什么互相拉扯？",
  "explanation": "用精细小 Chunk 精确定位，再映射回完整父 Chunk 给 LLM 阅读，兼顾检索精度与上下文完整。",
  "sectionLabel": "阶段 8 · 小节 8-3 高级 Chunking 与重排",
  "sectionHash": "#/stage/8/orig-sec-8-3",
  "itemId": null
 },
 {
  "id": "q9-1",
  "stageNo": 9,
  "part": "原文测验",
  "question": "云上 VPC 中，数据库为什么必须部署在私有子网？",
  "options": [
   {
    "text": "私有子网无公网 IP，断绝公网直连入侵"
   },
   {
    "text": "私有子网的磁盘读写速度比公网快百倍"
   },
   {
    "text": "PostgreSQL 本身不支持公网连接方式"
   },
   {
    "text": "放在私有子网可以省下购买域名的费用"
   }
  ],
  "correctIndex": 0,
  "hint": "数据库端口暴露在公网，会被什么扫到？",
  "explanation": "私有子网不绑公网 IP，从网络层断绝公网扫描直连数据库的可能，是云上安全基石；与速度、域名费用无关。",
  "sectionLabel": "阶段 9 · 小节 9-1 云厂商选型与 VPC 隔离网络",
  "sectionHash": "#/stage/9/orig-sec-9-1",
  "itemId": null
 },
 {
  "id": "q9-2",
  "stageNo": 9,
  "part": "原文测验",
  "question": "AI 应用场景中，为什么仅靠 QPS 限流是不够的？",
  "options": [
   {
    "text": "QPS 限流不支持 HTTPS 加密连接"
   },
   {
    "text": "单次请求 token 量差异巨大，QPS 看不见消耗"
   },
   {
    "text": "大模型无法识别 429 限流状态码"
   },
   {
    "text": "Redis 无法计算每秒请求数量"
   }
  ],
  "correctIndex": 1,
  "hint": "一次请求 100 token 和一次 10 万 token，QPS 分得清吗？",
  "explanation": "AI 按 token 计费，单次消耗差异巨大；必须引入 TPM（每分钟 token 上限）限制消费总量，QPS 只数次数不够。",
  "sectionLabel": "阶段 9 · 小节 9-2 Token 速率限制与成本治理",
  "sectionHash": "#/stage/9/orig-sec-9-2",
  "itemId": null
 },
 {
  "id": "q9-3",
  "stageNo": 9,
  "part": "原文测验",
  "question": "语义缓存与传统精确匹配缓存的最大区别是？",
  "options": [
   {
    "text": "语义缓存只能存储图片，不能存储文本"
   },
   {
    "text": "语义缓存每次命中都会消耗真实 token"
   },
   {
    "text": "语义缓存靠关键词重合度判断问题是否相同"
   },
   {
    "text": "语义缓存按向量相似度命中意思相近的问题"
   }
  ],
  "correctIndex": 3,
  "hint": "「怎么退货」和「退货流程」字面不同、意思相同，谁能命中？",
  "explanation": "语义缓存用向量相似度判断近义问题并直接返回缓存；精确匹配要求文本字字相同。关键词重合是 BM25 式匹配，不是语义缓存。",
  "sectionLabel": "阶段 9 · 小节 9-3 语义缓存降低延迟与开销",
  "sectionHash": "#/stage/9/orig-sec-9-3",
  "itemId": null
 },
 {
  "id": "ex-s0-1",
  "stageNo": 0,
  "question": "AI 给你一条带 rm -rf 的命令让你清理项目，你先做什么？",
  "options": [
   {
    "text": "把 rm 换成 mv 移到回收站，其他不变",
    "feedback": "思路接近，但仍要先确认目标路径到底是什么。"
   },
   {
    "text": "直接回车执行，AI 给的命令一般不会错",
    "feedback": "危险：路径写错就删掉整个项目甚至系统文件。"
   },
   {
    "text": "先备份整个磁盘，再原样执行这条命令",
    "feedback": "备份是兜底不是许可，路径错误仍会造成混乱。"
   },
   {
    "text": "让它逐段解释路径与影响，确认目标后再执行",
    "feedback": "对。删除不可恢复，先解释再确认。"
   }
  ],
  "correctIndex": 3,
  "hint": "删除类命令的第一原则是什么？",
  "explanation": "对。删除不可恢复，先解释再确认。",
  "sectionLabel": "阶段 0 · 互动练习",
  "sectionHash": "#/stage/0/stage-exercise-0",
  "part": "阶段互动练习",
  "itemId": null
 },
 {
  "id": "ex-s0-2",
  "stageNo": 0,
  "question": "装完 Node 后敲 node --version 显示 command not found，第一步？",
  "options": [
   {
    "text": "重启终端并检查 PATH，仍不行看安装排错条目",
    "feedback": "对。多数是 PATH 未生效。"
   },
   {
    "text": "立刻卸载重装三遍，直到命令能用为止",
    "feedback": "重装解决不了 PATH 问题，还浪费时间。"
   },
   {
    "text": "改用 sudo node --version 绕过权限限制",
    "feedback": "command not found 不是权限问题，sudo 无效。"
   },
   {
    "text": "在项目里新建一个 node 文件冒充命令",
    "feedback": "掩盖问题，后续所有工具链都会继续报错。"
   }
  ],
  "correctIndex": 0,
  "hint": "命令找不到，通常是系统不知道去哪找它。",
  "explanation": "对。多数是 PATH 未生效。",
  "sectionLabel": "阶段 0 · 互动练习",
  "sectionHash": "#/stage/0/stage-exercise-0",
  "part": "阶段互动练习",
  "itemId": null
 },
 {
  "id": "ex-s0-3",
  "stageNo": 0,
  "question": "准备让 AI 大改项目结构，动手前最重要的一步？",
  "options": [
   {
    "text": "先 Git 提交存档，再让它动手改结构",
    "feedback": "对。改坏能一键回滚。"
   },
   {
    "text": "复制一份项目文件夹到桌面当备份",
    "feedback": "能救急，但无法精确回滚与对比差异。"
   },
   {
    "text": "改完再提交，反正编辑器能撤销操作",
    "feedback": "没有存档就没有可靠回滚，撤销只对小改动有效。"
   },
   {
    "text": "先把需求说得更详细，改完再一起提交",
    "feedback": "需求清楚重要，但没有存档就没有回滚点。"
   }
  ],
  "correctIndex": 0,
  "hint": "大改之前，你需要一个能回去的点。",
  "explanation": "对。改坏能一键回滚。",
  "sectionLabel": "阶段 0 · 互动练习",
  "sectionHash": "#/stage/0/stage-exercise-0",
  "part": "阶段互动练习",
  "itemId": null
 },
 {
  "id": "ex-s1-1",
  "stageNo": 1,
  "question": "AI 给的页面手机上按钮点不准、文字溢出，先查什么？",
  "options": [
   {
    "text": "换一套配色，让页面显得更高级专业",
    "feedback": "配色解决不了可用性问题。"
   },
   {
    "text": "把字体整体调小，溢出自然就消失了",
    "feedback": "治标不治本，触控与布局问题还在。"
   },
   {
    "text": "响应式断点与触控尺寸，改完真机验证",
    "feedback": "对。先修布局与触控，再谈美观。"
   },
   {
    "text": "提示用户横屏使用，避开窄屏布局问题",
    "feedback": "把问题推给用户，转化率会直接受损。"
   }
  ],
  "correctIndex": 2,
  "hint": "先分清是可用性问题还是美观问题。",
  "explanation": "对。先修布局与触控，再谈美观。",
  "sectionLabel": "阶段 1 · 互动练习",
  "sectionHash": "#/stage/1/stage-exercise-1",
  "part": "阶段互动练习",
  "itemId": null
 },
 {
  "id": "ex-s1-2",
  "stageNo": 1,
  "question": "点击按钮后页面毫无反应，第一现场是？",
  "options": [
   {
    "text": "浏览器控制台与网络面板看报错与请求",
    "feedback": "对。先看证据再改代码。"
   },
   {
    "text": "清缓存刷新几次，多数问题会自动好",
    "feedback": "偶尔有效，但学不到根因，下次还会卡。"
   },
   {
    "text": "换个浏览器打开，确认是不是兼容问题",
    "feedback": "可以排除，但不是第一现场，证据在控制台。"
   },
   {
    "text": "让 AI 把整个页面重写一遍再试试",
    "feedback": "没定位就重写，问题可能原样回来。"
   }
  ],
  "correctIndex": 0,
  "hint": "排错先看证据，不要先动手改。",
  "explanation": "对。先看证据再改代码。",
  "sectionLabel": "阶段 1 · 互动练习",
  "sectionHash": "#/stage/1/stage-exercise-1",
  "part": "阶段互动练习",
  "itemId": null
 },
 {
  "id": "ex-s1-3",
  "stageNo": 1,
  "question": "落地页想被搜索引擎收录，先补什么？",
  "options": [
   {
    "text": "标题/描述/语义结构/站点地图等基础项",
    "feedback": "对。先拿满基础分。"
   },
   {
    "text": "每天手动提交链接到搜索引擎后台",
    "feedback": "提交只是通知，页面基础差仍不收录。"
   },
   {
    "text": "买一堆外链，把权重先堆起来再说",
    "feedback": "基础没做好，外链也救不了收录。"
   },
   {
    "text": "在页面里堆满关键词，提高相关性",
    "feedback": "关键词堆砌会被判定作弊，反而降权。"
   }
  ],
  "correctIndex": 0,
  "hint": "SEO 先做页面自身的基础功课。",
  "explanation": "对。先拿满基础分。",
  "sectionLabel": "阶段 1 · 互动练习",
  "sectionHash": "#/stage/1/stage-exercise-1",
  "part": "阶段互动练习",
  "itemId": null
 },
 {
  "id": "ex-s2-1",
  "stageNo": 2,
  "question": "AI 写的组件把同一份数据在三处各存一份，你要求？",
  "options": [
   {
    "text": "收敛到单一数据源，其余派生或订阅",
    "feedback": "对。单一事实来源防不一致。"
   },
   {
    "text": "给三处数据加同步代码，互相保持一致",
    "feedback": "同步代码本身就是新的不一致来源。"
   },
   {
    "text": "约定好更新顺序，靠纪律避免不一致",
    "feedback": "靠纪律不如靠结构，迟早有人忘改一处。"
   },
   {
    "text": "能跑就行，以后再慢慢统一数据来源",
    "feedback": "不一致问题会随功能增长爆发。"
   }
  ],
  "correctIndex": 0,
  "hint": "同一份数据，真相应该有几份？",
  "explanation": "对。单一事实来源防不一致。",
  "sectionLabel": "阶段 2 · 互动练习",
  "sectionHash": "#/stage/2/stage-exercise-2",
  "part": "阶段互动练习",
  "itemId": null
 },
 {
  "id": "ex-s2-2",
  "stageNo": 2,
  "question": "类型检查报错，AI 提议加 any 绕过，你的态度？",
  "options": [
   {
    "text": "把报错文件排除出类型检查范围",
    "feedback": "等于关掉报警器，问题还在。"
   },
   {
    "text": "换成 unknown 再断言成目标类型",
    "feedback": "换汤不换药，仍是绕过而非修对。"
   },
   {
    "text": "接受提议，先上线再慢慢补类型",
    "feedback": "护栏拆掉后同类错误会批量出现。"
   },
   {
    "text": "拒绝，让它解释类型不匹配的根因并修对",
    "feedback": "对。报错是在帮你拦 bug。"
   }
  ],
  "correctIndex": 3,
  "hint": "类型报错是护栏在工作，还是在添乱？",
  "explanation": "对。报错是在帮你拦 bug。",
  "sectionLabel": "阶段 2 · 互动练习",
  "sectionHash": "#/stage/2/stage-exercise-2",
  "part": "阶段互动练习",
  "itemId": null
 },
 {
  "id": "ex-s2-3",
  "stageNo": 2,
  "question": "列表一万条滚动卡顿，优先方案？",
  "options": [
   {
    "text": "给列表加防抖，减少滚动事件触发",
    "feedback": "卡顿源于 DOM 数量，防抖解决不了。"
   },
   {
    "text": "让用户换更好的手机再来使用产品",
    "feedback": "问题在渲染方式，不在用户设备。"
   },
   {
    "text": "分页加载，每页只显示二十条数据",
    "feedback": "能缓解，但长列表体验被切碎，非首选。"
   },
   {
    "text": "虚拟列表只渲染可视区内的条目",
    "feedback": "对。渲染量与数据量解耦。"
   }
  ],
  "correctIndex": 3,
  "hint": "卡顿的根源是渲染了多少 DOM？",
  "explanation": "对。渲染量与数据量解耦。",
  "sectionLabel": "阶段 2 · 互动练习",
  "sectionHash": "#/stage/2/stage-exercise-2",
  "part": "阶段互动练习",
  "itemId": null
 },
 {
  "id": "ex-s3-1",
  "stageNo": 3,
  "question": "普通用户改请求参数能看到管理员数据，第一步？",
  "options": [
   {
    "text": "前端判断角色，非管理员不发这个请求",
    "feedback": "抓包改参数即可绕过前端判断。"
   },
   {
    "text": "给接口换个难猜的路径名称防扫描",
    "feedback": "路径难猜不是鉴权，泄露后仍可越权。"
   },
   {
    "text": "把管理员入口藏得更深一点防发现",
    "feedback": "藏入口不是权限，接口仍可直接调。"
   },
   {
    "text": "服务端逐接口验权并做归属过滤，再审计日志",
    "feedback": "对。权限必须在服务端。"
   }
  ],
  "correctIndex": 3,
  "hint": "权限判断应该发生在哪一层才可信？",
  "explanation": "对。权限必须在服务端。",
  "sectionLabel": "阶段 3 · 互动练习",
  "sectionHash": "#/stage/3/stage-exercise-3",
  "part": "阶段互动练习",
  "itemId": null
 },
 {
  "id": "ex-s3-2",
  "stageNo": 3,
  "question": "支付回调偶尔重复到达导致双倍权益，修法？",
  "options": [
   {
    "text": "权益发放前人工核对订单再放行",
    "feedback": "人工兜底不可扩展，也挡不住自动重复。"
   },
   {
    "text": "让支付平台别重复发送回调通知",
    "feedback": "回调重试是正常机制，幂等是你的责任。"
   },
   {
    "text": "订单状态机加幂等键，已处理直接返回成功",
    "feedback": "对。重复执行结果一致。"
   },
   {
    "text": "回调处理加锁，同一时间只处理一个",
    "feedback": "锁防并发，不防先后两次重复到达。"
   }
  ],
  "correctIndex": 2,
  "hint": "重复执行同一操作，结果应该怎样？",
  "explanation": "对。重复执行结果一致。",
  "sectionLabel": "阶段 3 · 互动练习",
  "sectionHash": "#/stage/3/stage-exercise-3",
  "part": "阶段互动练习",
  "itemId": null
 },
 {
  "id": "ex-s3-3",
  "stageNo": 3,
  "question": "AI 写第三方 API 调用参数很自信，你先做什么？",
  "options": [
   {
    "text": "直接上线看报错，错了再改也不迟",
    "feedback": "参数错可能造成资损或数据污染。"
   },
   {
    "text": "让另一个 AI 模型复核这段参数",
    "feedback": "模型之间会互相背书，仍不是官方依据。"
   },
   {
    "text": "查官方文档核对并在沙箱环境联调",
    "feedback": "对。外部接口以官方为准。"
   },
   {
    "text": "先在测试账号上真实扣一笔小额验证",
    "feedback": "真金白银试错，沙箱就是为此存在的。"
   }
  ],
  "correctIndex": 2,
  "hint": "外部接口的真相来源是谁？",
  "explanation": "对。外部接口以官方为准。",
  "sectionLabel": "阶段 3 · 互动练习",
  "sectionHash": "#/stage/3/stage-exercise-3",
  "part": "阶段互动练习",
  "itemId": null
 },
 {
  "id": "ex-s4-1",
  "stageNo": 4,
  "question": "要给线上表加字段，正确顺序？",
  "options": [
   {
    "text": "停机维护窗口里改，改完再启动服务",
    "feedback": "停机不等于安全，没有迁移仍不可回滚。"
   },
   {
    "text": "直接连生产库改，改完再补变更记录",
    "feedback": "无回滚无审计，出事无法恢复。"
   },
   {
    "text": "备份、写迁移、类生产验证、上线、核对数据",
    "feedback": "对。变更可回滚可审计。"
   },
   {
    "text": "先改代码上线，再补数据库字段",
    "feedback": "代码先引用不存在的字段会直接报错。"
   }
  ],
  "correctIndex": 2,
  "hint": "生产变更要可回滚、可审计，靠什么？",
  "explanation": "对。变更可回滚可审计。",
  "sectionLabel": "阶段 4 · 互动练习",
  "sectionHash": "#/stage/4/stage-exercise-4",
  "part": "阶段互动练习",
  "itemId": null
 },
 {
  "id": "ex-s4-2",
  "stageNo": 4,
  "question": "知识库查到了其他租户文档，先查？",
  "options": [
   {
    "text": "提示词里加一句不要泄露他人文档",
    "feedback": "秘密已进上下文，提示词不是权限。"
   },
   {
    "text": "前端展示前再过滤一遍他人文档",
    "feedback": "数据已到前端，抓包即可看到。"
   },
   {
    "text": "检索是否先按归属过滤，入库元数据是否完整",
    "feedback": "对。隔离在结构层。"
   },
   {
    "text": "把向量库换成每租户一个独立实例",
    "feedback": "能隔离但成本陡增，先修过滤逻辑。"
   }
  ],
  "correctIndex": 2,
  "hint": "隔离应该发生在检索的哪一步？",
  "explanation": "对。隔离在结构层。",
  "sectionLabel": "阶段 4 · 互动练习",
  "sectionHash": "#/stage/4/stage-exercise-4",
  "part": "阶段互动练习",
  "itemId": null
 },
 {
  "id": "ex-s4-3",
  "stageNo": 4,
  "question": "备份任务每天显示成功，算安全吗？",
  "options": [
   {
    "text": "不算，必须演练恢复并验证数据完整",
    "feedback": "对。恢复成功才叫备份。"
   },
   {
    "text": "算，再多存一份到另一台服务器更稳",
    "feedback": "多份不可恢复的备份仍是不可恢复。"
   },
   {
    "text": "看备份文件大小正常增长就算安全",
    "feedback": "大小正常不代表能恢复出可用数据。"
   },
   {
    "text": "算，有备份文件存在就可以放心",
    "feedback": "没恢复过的备份可能根本不可用。"
   }
  ],
  "correctIndex": 0,
  "hint": "备份的验收标准是什么？",
  "explanation": "对。恢复成功才叫备份。",
  "sectionLabel": "阶段 4 · 互动练习",
  "sectionHash": "#/stage/4/stage-exercise-4",
  "part": "阶段互动练习",
  "itemId": null
 },
 {
  "id": "ex-s5-1",
  "stageNo": 5,
  "question": "知识库答非所问，先查什么？",
  "options": [
   {
    "text": "立刻换更贵的模型，理解力更强",
    "feedback": "检索错了，模型再强也只能编。"
   },
   {
    "text": "切块质量、元数据与召回结果如何",
    "feedback": "对。先看检索到了什么。"
   },
   {
    "text": "把提示词写得更长更详细一些",
    "feedback": "上下文喂错时，提示词救不回来。"
   },
   {
    "text": "调高温度参数，让回答更发散",
    "feedback": "温度影响随机性，不解决答非所问。"
   }
  ],
  "correctIndex": 1,
  "hint": "回答质量先取决于喂了什么材料。",
  "explanation": "对。先看检索到了什么。",
  "sectionLabel": "阶段 5 · 互动练习",
  "sectionHash": "#/stage/5/stage-exercise-5",
  "part": "阶段互动练习",
  "itemId": null
 },
 {
  "id": "ex-s5-2",
  "stageNo": 5,
  "question": "用户删除了文档，管线必须同步？",
  "options": [
   {
    "text": "原文件、切块与向量一并删除并验证",
    "feedback": "对。删除要彻底可验证。"
   },
   {
    "text": "标记删除状态，检索时跳过即可",
    "feedback": "标记遗漏一处就会泄露，且合规不彻底。"
   },
   {
    "text": "等下次全量重建索引时统一清理",
    "feedback": "窗口期内已删内容仍可被检索到。"
   },
   {
    "text": "只删原文件即可，向量会自然过期",
    "feedback": "向量还在，内容仍会被答出。"
   }
  ],
  "correctIndex": 0,
  "hint": "删除要删到哪几层才算删干净？",
  "explanation": "对。删除要彻底可验证。",
  "sectionLabel": "阶段 5 · 互动练习",
  "sectionHash": "#/stage/5/stage-exercise-5",
  "part": "阶段互动练习",
  "itemId": null
 },
 {
  "id": "ex-s5-3",
  "stageNo": 5,
  "question": "扫描件 PDF 解析出来全是乱码，怎么办？",
  "options": [
   {
    "text": "走 OCR 识别并抽样核对识别质量",
    "feedback": "对。扫描件没有文本层。"
   },
   {
    "text": "把 PDF 转成图片直接存进知识库",
    "feedback": "图片不可检索，等于没入库。"
   },
   {
    "text": "直接入库，让模型自己理解乱码",
    "feedback": "乱码入库只会污染检索。"
   },
   {
    "text": "换一个解析库再试，问题多半在库",
    "feedback": "扫描件没有文本层，换库也解析不出。"
   }
  ],
  "correctIndex": 0,
  "hint": "扫描件和电子版 PDF 的本质区别？",
  "explanation": "对。扫描件没有文本层。",
  "sectionLabel": "阶段 5 · 互动练习",
  "sectionHash": "#/stage/5/stage-exercise-5",
  "part": "阶段互动练习",
  "itemId": null
 },
 {
  "id": "ex-s6-1",
  "stageNo": 6,
  "question": "上线后白屏、刷新子页面 404，先查？",
  "options": [
   {
    "text": "控制台报错、资源路径与路由回退配置",
    "feedback": "对。先看证据定位。"
   },
   {
    "text": "让用户清缓存后重新打开页面",
    "feedback": "子页面 404 是服务端回退配置问题。"
   },
   {
    "text": "把所有路由改回哈希模式避开 404",
    "feedback": "能绕开但牺牲深链接与 SEO，先定位。"
   },
   {
    "text": "立刻回滚并放弃这次版本发布",
    "feedback": "没定位就回滚，下次还会踩。"
   }
  ],
  "correctIndex": 0,
  "hint": "白屏加子页面 404，证据在哪？",
  "explanation": "对。先看证据定位。",
  "sectionLabel": "阶段 6 · 互动练习",
  "sectionHash": "#/stage/6/stage-exercise-6",
  "part": "阶段互动练习",
  "itemId": null
 },
 {
  "id": "ex-s6-2",
  "stageNo": 6,
  "question": "准备发布大版本，上线前必须确认？",
  "options": [
   {
    "text": "发公告通知用户维护两小时",
    "feedback": "通知是沟通，不解决出事怎么办。"
   },
   {
    "text": "新版本在本地跑通就可以发布",
    "feedback": "本地通不代表线上数据与配置通。"
   },
   {
    "text": "挑个没人用的时间偷偷发上去",
    "feedback": "时间选得好替代不了回滚能力。"
   },
   {
    "text": "备份、回滚路径、告警三件套齐全",
    "feedback": "对。能退能发现才敢发。"
   }
  ],
  "correctIndex": 3,
  "hint": "敢发布的前提是出事能怎么办？",
  "explanation": "对。能退能发现才敢发。",
  "sectionLabel": "阶段 6 · 互动练习",
  "sectionHash": "#/stage/6/stage-exercise-6",
  "part": "阶段互动练习",
  "itemId": null
 },
 {
  "id": "ex-s6-3",
  "stageNo": 6,
  "question": "服务器月费很低但总账单高，先看？",
  "options": [
   {
    "text": "关掉监控与日志服务省一笔费用",
    "feedback": "省小钱丢可见性，出事更贵。"
   },
   {
    "text": "再买一台更便宜的服务器替换",
    "feedback": "没定位成本结构，换机器没用。"
   },
   {
    "text": "带宽、存储、模型调用等变动成本明细",
    "feedback": "对。成本账要算全。"
   },
   {
    "text": "把所有服务迁到免费额度平台",
    "feedback": "免费额度有上限与锁定风险，先算账。"
   }
  ],
  "correctIndex": 2,
  "hint": "固定费用低时，账单高在哪？",
  "explanation": "对。成本账要算全。",
  "sectionLabel": "阶段 6 · 互动练习",
  "sectionHash": "#/stage/6/stage-exercise-6",
  "part": "阶段互动练习",
  "itemId": null
 },
 {
  "id": "ex-s7-1",
  "stageNo": 7,
  "question": "AI 的 diff 里混了无关重构，你怎么做？",
  "options": [
   {
    "text": "先合并，下个版本再把重构补测试",
    "feedback": "无测试重构进主干，风险已落地。"
   },
   {
    "text": "让 AI 解释重构理由，合理就合并",
    "feedback": "理由合理不等于该和本次变更捆绑。"
   },
   {
    "text": "能跑就一起合并，省得再拆一次",
    "feedback": "无关改动污染排查与回滚。"
   },
   {
    "text": "要求拆分，只合并规格内变更",
    "feedback": "对。范围外改动是失控前兆。"
   }
  ],
  "correctIndex": 3,
  "hint": "一次变更的范围应该由什么决定？",
  "explanation": "对。范围外改动是失控前兆。",
  "sectionLabel": "阶段 7 · 互动练习",
  "sectionHash": "#/stage/7/stage-exercise-7",
  "part": "阶段互动练习",
  "itemId": null
 },
 {
  "id": "ex-s7-2",
  "stageNo": 7,
  "question": "智能体申请直接操作生产数据库？",
  "options": [
   {
    "text": "先备份再给权限，出事恢复即可",
    "feedback": "恢复有窗口与损失，预防优于恢复。"
   },
   {
    "text": "给它权限，效率优先别拖慢进度",
    "feedback": "一次误操作就是数据事故。"
   },
   {
    "text": "拒绝：只读或脱敏副本，写操作走审查",
    "feedback": "对。生产数据是红线。"
   },
   {
    "text": "给只读权限，但允许它临时提权",
    "feedback": "临时提权若无审批，等于没设防。"
   }
  ],
  "correctIndex": 2,
  "hint": "生产数据的访问原则是什么？",
  "explanation": "对。生产数据是红线。",
  "sectionLabel": "阶段 7 · 互动练习",
  "sectionHash": "#/stage/7/stage-exercise-7",
  "part": "阶段互动练习",
  "itemId": null
 },
 {
  "id": "ex-s7-3",
  "stageNo": 7,
  "question": "CI 偶尔红、重跑就绿，态度是？",
  "options": [
   {
    "text": "当没事，习惯性重跑到绿为止",
    "feedback": "flaky 会掩盖真问题并侵蚀信任。"
   },
   {
    "text": "定位 flaky 根因，修好或隔离并记录",
    "feedback": "对。门禁可信才有价值。"
   },
   {
    "text": "把这条测试删掉，流水线就稳定了",
    "feedback": "删测试换稳定，覆盖缺口被隐藏。"
   },
   {
    "text": "调大超时时间，让它慢慢跑完",
    "feedback": "超时只是表象，根因未定位仍会复发。"
   }
  ],
  "correctIndex": 1,
  "hint": "门禁时红时绿，团队还会信它吗？",
  "explanation": "对。门禁可信才有价值。",
  "sectionLabel": "阶段 7 · 互动练习",
  "sectionHash": "#/stage/7/stage-exercise-7",
  "part": "阶段互动练习",
  "itemId": null
 },
 {
  "id": "ex-s8-1",
  "stageNo": 8,
  "question": "免费试用上线一周账单暴涨，先查什么？",
  "options": [
   {
    "text": "给所有用户发邮件提醒节约使用",
    "feedback": "提醒挡不住脚本刷量与无限额漏洞。"
   },
   {
    "text": "立刻换最便宜的模型压低单价",
    "feedback": "没定位原因，换模型也可能继续被刷。"
   },
   {
    "text": "先看用量记录：谁在烧、是否无限额或被刷",
    "feedback": "对。先止血定位，再谈优化。"
   },
   {
    "text": "关掉免费试用，只保留付费用户",
    "feedback": "止血但误伤正常用户，先定位再决策。"
   }
  ],
  "correctIndex": 2,
  "hint": "账单异常的第一步是优化还是定位？",
  "explanation": "对。先止血定位，再谈优化。",
  "sectionLabel": "阶段 8 · 互动练习",
  "sectionHash": "#/stage/8/stage-exercise-8",
  "part": "阶段互动练习",
  "itemId": null
 },
 {
  "id": "ex-s8-2",
  "stageNo": 8,
  "question": "知识库要接公司内部文档，检索设计第一原则？",
  "options": [
   {
    "text": "全库检索，提示词里写不要泄露",
    "feedback": "提示词不是权限系统，秘密已进上下文。"
   },
   {
    "text": "先按权限过滤再检索，回答带引用",
    "feedback": "对。隔离与可核对是上线前提。"
   },
   {
    "text": "检索后按权限隐藏无权查看的段落",
    "feedback": "内容已进上下文，模型仍可能吐出。"
   },
   {
    "text": "内部文档可信，不需要做权限过滤",
    "feedback": "内部也有密级，越权照样是事故。"
   }
  ],
  "correctIndex": 1,
  "hint": "权限过滤应该在检索前还是检索后？",
  "explanation": "对。隔离与可核对是上线前提。",
  "sectionLabel": "阶段 8 · 互动练习",
  "sectionHash": "#/stage/8/stage-exercise-8",
  "part": "阶段互动练习",
  "itemId": null
 },
 {
  "id": "ex-s8-3",
  "stageNo": 8,
  "question": "想把客服 Agent 接到退款工具，护栏怎么设？",
  "options": [
   {
    "text": "退款金额上限加人工确认加全程日志",
    "feedback": "对。涉钱工具必须设闸。"
   },
   {
    "text": "只允许退小额，大额自动转人工",
    "feedback": "接近了，但小额无上限频次仍可被刷。"
   },
   {
    "text": "退款后发通知，异常再追回款项",
    "feedback": "事后追回成本高，事前设闸更稳。"
   },
   {
    "text": "让它自主退款，提升用户体验",
    "feedback": "无上限自主退款是资金风险，不是体验。"
   }
  ],
  "correctIndex": 0,
  "hint": "涉钱工具的护栏三要素是什么？",
  "explanation": "对。涉钱工具必须设闸。",
  "sectionLabel": "阶段 8 · 互动练习",
  "sectionHash": "#/stage/8/stage-exercise-8",
  "part": "阶段互动练习",
  "itemId": null
 },
 {
  "id": "ex-s9-1",
  "stageNo": 9,
  "question": "用户增长但毛利转负，先算什么？",
  "options": [
   {
    "text": "立刻扩容服务器，承接更多用户",
    "feedback": "成本结构没看清，扩容只会亏更多。"
   },
   {
    "text": "单用户成本结构：模型/带宽/抽成各占多少",
    "feedback": "对。先定位成本再决策。"
   },
   {
    "text": "马上涨价，把毛利先拉回正数",
    "feedback": "没算清结构就涨价，可能误伤增长。"
   },
   {
    "text": "砍掉免费版，只服务付费用户",
    "feedback": "可能是选项，但先算清哪部分在亏。"
   }
  ],
  "correctIndex": 1,
  "hint": "毛利转负先看总量还是结构？",
  "explanation": "对。先定位成本再决策。",
  "sectionLabel": "阶段 9 · 互动练习",
  "sectionHash": "#/stage/9/stage-exercise-9",
  "part": "阶段互动练习",
  "itemId": null
 },
 {
  "id": "ex-s9-2",
  "stageNo": 9,
  "question": "有人建议一人公司上微服务加 K8s，你的判断？",
  "options": [
   {
    "text": "先看指标证据与运维能力，多数情况单体足够",
    "feedback": "对。复杂度要换来真实收益。"
   },
   {
    "text": "先上 K8s，微服务以后再慢慢拆",
    "feedback": "没有拆分需求时，编排平台只是负担。"
   },
   {
    "text": "用托管微服务平台，复杂度就消失了",
    "feedback": "托管降低运维，但分布式复杂度仍在。"
   },
   {
    "text": "大厂都这么做，跟着上不会错",
    "feedback": "大厂的规模与人力不是你的约束条件。"
   }
  ],
  "correctIndex": 0,
  "hint": "引入复杂度要换来什么？",
  "explanation": "对。复杂度要换来真实收益。",
  "sectionLabel": "阶段 9 · 互动练习",
  "sectionHash": "#/stage/9/stage-exercise-9",
  "part": "阶段互动练习",
  "itemId": null
 },
 {
  "id": "ex-s9-3",
  "stageNo": 9,
  "question": "灾备方案写好了，下一步？",
  "options": [
   {
    "text": "再写一份更详细的灾备方案文档",
    "feedback": "文档厚度不等于恢复能力。"
   },
   {
    "text": "买更高规格的备份存储服务",
    "feedback": "存储规格不验证恢复流程是否跑通。"
   },
   {
    "text": "归档文档，事故时再翻出来看",
    "feedback": "没演练的方案事故时大概率执行不了。"
   },
   {
    "text": "演练恢复并记录实际 RPO 与 RTO",
    "feedback": "对。演练过才算数。"
   }
  ],
  "correctIndex": 3,
  "hint": "方案和能力之间差哪一步？",
  "explanation": "对。演练过才算数。",
  "sectionLabel": "阶段 9 · 互动练习",
  "sectionHash": "#/stage/9/stage-exercise-9",
  "part": "阶段互动练习",
  "itemId": null
 },
 {
  "id": "ex-item-mig-sc-spec-guardrail-1",
  "stageNo": 7,
  "question": "AI 准备直接改支付逻辑且没写规格，你先做什么？",
  "options": [
   {
    "text": "让它先改，改完再看效果如何",
    "feedback": "风险：它会自行脑补规则，返工与越权都难查。"
   },
   {
    "text": "先写 SPEC：功能、非目标、异常、验收，再动手",
    "feedback": "对。规格是合同，先定契约再执行。"
   },
   {
    "text": "口头交代注意事项，让它边改边问",
    "feedback": "口头约定无验收标准，边界情况会被漏掉。"
   },
   {
    "text": "先备份代码，改坏了再回滚重来",
    "feedback": "回滚是兜底，规格缺失的返工成本还在。"
   }
  ],
  "correctIndex": 1,
  "hint": "动手前先定什么？",
  "explanation": "对。规格是合同，先定契约再执行。",
  "sectionLabel": "条目互动练习",
  "sectionHash": "#/item/mig-sc-spec-guardrail",
  "part": "条目练习",
  "itemId": "mig-sc-spec-guardrail"
 },
 {
  "id": "ex-item-mig-sc-spec-guardrail-2",
  "stageNo": 7,
  "question": "智能体要执行删数据操作，护栏应该？",
  "options": [
   {
    "text": "先软删除标记，三十天后自动真删",
    "feedback": "软删是好设计，但删除动作本身仍需确认。"
   },
   {
    "text": "触发人工确认，批准后才真正执行",
    "feedback": "对。敏感操作设闸口。"
   },
   {
    "text": "只允许在夜间低峰期自动执行删除",
    "feedback": "时间窗口不替代授权确认。"
   },
   {
    "text": "自动执行并记录日志，事后可追溯",
    "feedback": "日志是事后追溯，删掉的数据回不来。"
   }
  ],
  "correctIndex": 1,
  "hint": "不可逆操作需要什么？",
  "explanation": "对。敏感操作设闸口。",
  "sectionLabel": "条目互动练习",
  "sectionHash": "#/item/mig-sc-spec-guardrail",
  "part": "条目练习",
  "itemId": "mig-sc-spec-guardrail"
 },
 {
  "id": "ex-item-mig-sc-spec-guardrail-3",
  "stageNo": 7,
  "question": "验收时发现 diff 里有无关改动？",
  "options": [
   {
    "text": "让 AI 补写说明，解释无关改动",
    "feedback": "说明不能替代范围控制。"
   },
   {
    "text": "先合并，再开一个任务专门审查",
    "feedback": "审查滞后，问题已进主干。"
   },
   {
    "text": "能跑就一起合并，省一次提交",
    "feedback": "无关改动会污染后续排查与回滚。"
   },
   {
    "text": "要求撤销无关改动，只留规格内变更",
    "feedback": "对。范围外改动是失控前兆。"
   }
  ],
  "correctIndex": 3,
  "hint": "变更范围由规格决定还是由 AI 决定？",
  "explanation": "对。范围外改动是失控前兆。",
  "sectionLabel": "条目互动练习",
  "sectionHash": "#/item/mig-sc-spec-guardrail",
  "part": "条目练习",
  "itemId": "mig-sc-spec-guardrail"
 },
 {
  "id": "ex-item-mig-sc-agent-react-1",
  "stageNo": 8,
  "question": "Agent 查完数据准备把通知发给外部邮箱，下一步？",
  "options": [
   {
    "text": "直接发送并汇报结果，提高效率",
    "feedback": "真实系统不能无确认外发。"
   },
   {
    "text": "停在人工审查，批准后才真正外发",
    "feedback": "对。外发是敏感工具，必须设闸。"
   },
   {
    "text": "先发给自己预览，没问题再转发",
    "feedback": "预览是好习惯，但仍需明确批准动作。"
   },
   {
    "text": "加上免责声明后自动发送出去",
    "feedback": "声明不替代授权，内容错误仍会外发。"
   }
  ],
  "correctIndex": 1,
  "hint": "外发类工具的默认状态应该是什么？",
  "explanation": "对。外发是敏感工具，必须设闸。",
  "sectionLabel": "条目互动练习",
  "sectionHash": "#/item/mig-sc-agent-react",
  "part": "条目练习",
  "itemId": "mig-sc-agent-react"
 },
 {
  "id": "ex-item-mig-sc-agent-react-2",
  "stageNo": 8,
  "question": "Agent 循环 20 步还没完成任务？",
  "options": [
   {
    "text": "让它继续跑，总会自己完成",
    "feedback": "无上限循环会烧额度且可能越改越偏。"
   },
   {
    "text": "重启 Agent，让它从头再试一次",
    "feedback": "不定位卡点，重启大概率重演。"
   },
   {
    "text": "换更强的模型继续当前循环",
    "feedback": "模型更强不解决无停止条件的问题。"
   },
   {
    "text": "触发步数/成本上限，停下并报告",
    "feedback": "对。停止条件是受控 Agent 的标配。"
   }
  ],
  "correctIndex": 3,
  "hint": "受控 Agent 必须预先定义什么？",
  "explanation": "对。停止条件是受控 Agent 的标配。",
  "sectionLabel": "条目互动练习",
  "sectionHash": "#/item/mig-sc-agent-react",
  "part": "条目练习",
  "itemId": "mig-sc-agent-react"
 },
 {
  "id": "ex-item-mig-sc-agent-react-3",
  "stageNo": 8,
  "question": "工具参数里出现没校验的外部输入？",
  "options": [
   {
    "text": "执行后检查结果，异常再回滚",
    "feedback": "副作用可能已发生，回滚未必可行。"
   },
   {
    "text": "把输入转义一下就可以放心执行",
    "feedback": "转义不等于类型与范围校验。"
   },
   {
    "text": "交给模型自己判断是否安全",
    "feedback": "模型判断不可靠，校验要靠代码。"
   },
   {
    "text": "先用 Schema 校验，非法就拒绝执行",
    "feedback": "对。参数校验在工具入口做。"
   }
  ],
  "correctIndex": 3,
  "hint": "校验应该发生在执行前还是执行后？",
  "explanation": "对。参数校验在工具入口做。",
  "sectionLabel": "条目互动练习",
  "sectionHash": "#/item/mig-sc-agent-react",
  "part": "条目练习",
  "itemId": "mig-sc-agent-react"
 },
 {
  "id": "ex-item-mig-sc-rag-isolation-1",
  "stageNo": 8,
  "question": "租户 A 提问，检索应该怎么做？",
  "options": [
   {
    "text": "全库检索，前端隐藏他人文档标题",
    "feedback": "内容已返回，抓包即可看到。"
   },
   {
    "text": "检索 A 的文档时顺带参考他人文档",
    "feedback": "跨租户参考本身就是越权。"
   },
   {
    "text": "先按 tenant_id 过滤，再做向量排序",
    "feedback": "对。没有权限的数据不进提示词。"
   },
   {
    "text": "全库检索后让模型只答 A 的内容",
    "feedback": "秘密已进提示词，模型自觉不可靠。"
   }
  ],
  "correctIndex": 2,
  "hint": "过滤在排序前还是排序后？",
  "explanation": "对。没有权限的数据不进提示词。",
  "sectionLabel": "条目互动练习",
  "sectionHash": "#/item/mig-sc-rag-isolation",
  "part": "条目练习",
  "itemId": "mig-sc-rag-isolation"
 },
 {
  "id": "ex-item-mig-sc-rag-isolation-2",
  "stageNo": 8,
  "question": "文档入库时最关键的元数据是？",
  "options": [
   {
    "text": "上传时间精确到秒的时间戳",
    "feedback": "时间有用，但归属才是隔离关键。"
   },
   {
    "text": "文件名好看就行，方便人工查找",
    "feedback": "没有归属元数据，检索层无从过滤。"
   },
   {
    "text": "租户/用户归属、来源、页码信息",
    "feedback": "对。隔离与引用都靠它。"
   },
   {
    "text": "文档字数与段落数量等统计信息",
    "feedback": "统计信息帮不了隔离与溯源。"
   }
  ],
  "correctIndex": 2,
  "hint": "隔离与引用分别靠什么字段？",
  "explanation": "对。隔离与引用都靠它。",
  "sectionLabel": "条目互动练习",
  "sectionHash": "#/item/mig-sc-rag-isolation",
  "part": "条目练习",
  "itemId": "mig-sc-rag-isolation"
 },
 {
  "id": "ex-item-mig-sc-rag-isolation-3",
  "stageNo": 8,
  "question": "如何证明隔离有效？",
  "options": [
   {
    "text": "用另一租户账号交叉查询实测查不到",
    "feedback": "对。验收靠实测不靠声明。"
   },
   {
    "text": "看代码里写了过滤条件就足够",
    "feedback": "代码写了不等于生效，必须实测。"
   },
   {
    "text": "让模型承诺不会泄露他人文档",
    "feedback": "承诺不是机制，注入即可绕过。"
   },
   {
    "text": "检查前端界面没有展示他人文档",
    "feedback": "界面不展示不代表接口没返回。"
   }
  ],
  "correctIndex": 0,
  "hint": "验收靠声明还是靠实测？",
  "explanation": "对。验收靠实测不靠声明。",
  "sectionLabel": "条目互动练习",
  "sectionHash": "#/item/mig-sc-rag-isolation",
  "part": "条目练习",
  "itemId": "mig-sc-rag-isolation"
 },
 {
  "id": "ex-item-mig-sc-state-machine-1",
  "stageNo": 8,
  "question": "流式输出中用户又点了发送？",
  "options": [
   {
    "text": "状态机禁止：streaming 态不可 send",
    "feedback": "对。防重提交靠状态不靠自觉。"
   },
   {
    "text": "再发一次，后到的覆盖先到的",
    "feedback": "双请求竞态会让界面与账单一起乱。"
   },
   {
    "text": "把新消息排队，生成完自动发送",
    "feedback": "排队是产品选择，但默认应先防重。"
   },
   {
    "text": "禁用发送按钮样式，逻辑不用改",
    "feedback": "只改样式挡不住键盘与重复触发。"
   }
  ],
  "correctIndex": 0,
  "hint": "防重提交靠状态机还是靠用户自觉？",
  "explanation": "对。防重提交靠状态不靠自觉。",
  "sectionLabel": "条目互动练习",
  "sectionHash": "#/item/mig-sc-state-machine",
  "part": "条目练习",
  "itemId": "mig-sc-state-machine"
 },
 {
  "id": "ex-item-mig-sc-state-machine-2",
  "stageNo": 8,
  "question": "用户点停止生成，应该发生什么？",
  "options": [
   {
    "text": "AbortController 真正中止请求，落 aborted 态",
    "feedback": "对。只停界面不停请求仍烧额度。"
   },
   {
    "text": "等当前句生成完再自然停止",
    "feedback": "用户已明确停止，继续生成仍计费。"
   },
   {
    "text": "刷新页面，生成自然就会中断",
    "feedback": "刷新是逃逸手段，不是产品机制。"
   },
   {
    "text": "隐藏输出区域，用户看不到即可",
    "feedback": "后台还在生成，费用与状态都不对。"
   }
  ],
  "correctIndex": 0,
  "hint": "停止要停到哪一层才算停？",
  "explanation": "对。只停界面不停请求仍烧额度。",
  "sectionLabel": "条目互动练习",
  "sectionHash": "#/item/mig-sc-state-machine",
  "part": "条目练习",
  "itemId": "mig-sc-state-machine"
 },
 {
  "id": "ex-item-mig-sc-state-machine-3",
  "stageNo": 8,
  "question": "接口返回 429，界面落到？",
  "options": [
   {
    "text": "静默失败，假装消息已发送",
    "feedback": "用户被误导，数据状态不一致。"
   },
   {
    "text": "立刻切换到备用模型重试一次",
    "feedback": "备用通道是策略，但界面仍要落状态。"
   },
   {
    "text": "error 态并给出稍后重试的入口",
    "feedback": "对。限流要明确提示而非无限重试。"
   },
   {
    "text": "自动无限重试直到请求成功",
    "feedback": "重试风暴会加重限流。"
   }
  ],
  "correctIndex": 2,
  "hint": "限流时界面应该给用户什么？",
  "explanation": "对。限流要明确提示而非无限重试。",
  "sectionLabel": "条目互动练习",
  "sectionHash": "#/item/mig-sc-state-machine",
  "part": "条目练习",
  "itemId": "mig-sc-state-machine"
 }
];
