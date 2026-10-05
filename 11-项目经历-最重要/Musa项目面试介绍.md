# Musa 项目面试介绍

在项目中，可能会根据项目，让面试者写代码吗？

项目的skill：
新需求时，是怎么走skill的。
代码规范性检查是怎么做的。


你担任一年经验前端社招面试官，围绕我提供的项目逐层追问，一次只问一个问题，不提前提示答案。根据我的回答继续追问设计理由、实现细节、边界情况和替代方案。发现错误或含糊之处时指出，并让我重新回答。不要替我编造项目经历。

## 三、2 分钟介绍稿

我参与的是 Musa 前端主项目，它是一款面向知识工作者的 AI Agent Web 应用。

它和普通聊天机器人最大的区别是，除了支持流式 AI 对话，还能够调用技能和第三方连接器完成任务，例如搜索资料、处理文件、生成图片或文档，并把生成的内容沉淀到资料库。另外，项目还支持工作记忆、定时任务、多会话，以及 Telegram、微信等外部渠道接入。

技术上，项目使用 Next.js 16、React 19 和 TypeScript，采用 App Router。UI 使用 Tailwind CSS 和 CSS Module。状态管理进行了明确拆分：Zustand 负责弹窗、面板、输入框等客户端瞬时状态；TanStack Query 负责会话、用户、文件等服务端数据的缓存、分页和同步。

项目采用严格的分层架构：路由层只处理参数和权限；View 负责页面组装；Component 负责渲染；Hook 负责编排业务；再向下依赖 Query、Store 和 Service。Service 层负责接口抽象，采用 interface、实现类和工厂的方式进行抽象，并通过统一的 HTTP Client 处理鉴权、Token 刷新和异常。

项目中技术复杂度最高的是 AI 对话的流式渲染。后端通过 SSE 返回的不只是文本，而是一系列文本、思考过程、工具调用、文件产物等增量事件。前端先把原始协议转换成领域事件，再经过事件缓冲、Reducer 状态累积和 Selector 转换，最后交给不同的 Renderer 渲染，将文本、工具调用和文件产物统一成可渲染的消息模型。这样可以统一历史消息和实时消息的展示，并降低流式更新带来的渲染压力。

我在项目中主要负责的是【替换为自己实际负责的模块】，承担了从需求分析、技术方案、组件和状态设计、接口联调到测试上线的完整流程。通过这个项目，我对复杂前端状态管理、SSE 流式交互、模块化架构和性能优化形成了比较系统的实践经验。

与普通聊天机器人的主要区别是：普通聊天产品以“回答问题”为主，而 Musa 更关注“完成任务”，形成“用户提出目标—Agent 调用工具执行—生成产物—产物沉淀和复用”的完整闭环。

项目的核心能力包括：

- AI 多轮对话和 SSE 流式输出
- 文本、思考过程、工具调用、文件产物等多类型消息渲染
- 技能选择以及 OAuth、MCP 等第三方连接器
- PDF、Word、Excel、PPT、Markdown、图片和代码等文件预览
- 工作记忆、每日日志和定时任务
- 资料库、文件分享与历史搜索
- Telegram、微信等外部渠道接入
- 用户认证、套餐订阅、积分与权益管理

## 四、推荐的讲述结构

介绍项目时按照以下顺序展开：

1. 项目是什么，面向什么用户。
2. 它与普通产品相比有什么差异。
3. 自己在项目中承担什么职责。
4. 使用了什么总体技术架构。
5. 解决过哪个最有技术含量的问题。
6. 最终取得了什么结果。

不要把时间主要花在罗列依赖。面试官通常更关心：为什么这样设计、遇到了什么问题、方案有什么取舍，以及你在其中实际做了什么。

## 五、个人职责介绍模板

### 通用模板

我主要负责【模块名称】。当时需要解决的问题是【业务问题或技术问题】。我负责了【具体职责】，方案上采用【核心技术方案】，最终实现了【业务结果】，同时在【性能、稳定性、可维护性或用户体验】方面进行了优化。

这个项目的对话界面既展示最终回复，也展示 Agent 的推理、工具调用和执行结果。前端需要把持续到达的 SSE 事件转换成稳定的消息结构，并与历史消息合并。我参与的工作主要包括流式消息处理、执行过程适配和消息渲染扩展。准备时我会重点讲消息正确性、执行过程建模、状态与性能、渲染扩展这四部分。

你需要能顺着代码讲完这条链路：

```
SSE 原始帧
→ 协议适配，得到统一事件
→ Pipeline 去重、时间修正
→ Processor / Handler 更新消息状态
→ 按帧同步 Zustand
→ 页面按类型选择渲染器

历史消息
→ TanStack Query 分页缓存
→ 历史数据适配、合并
→ 进入同一套展示模型
```

我把整个过程分成三个部分：接收与适配、消息状态处理、界面更新。

首先，底层 SSE 客户端接收到的是包含事件名、事件 ID 和数据的原始帧。协议适配层会解析数据，把后端的 `run.start`、`component.content` 等事件转换成前端统一的事件结构，提取组件 ID、父组件 ID、分组 ID 和内容。这样后面的业务处理就不需要反复理解后端字段。

接下来，事件进入 Pipeline。Pipeline 先根据事件标识去重，再对接收时间做单调递增修正，避免多个事件在同一毫秒到达时展示顺序不稳定。然后交给 Processor，按事件名和组件类型分发给对应的 Handler。

Handler 负责真正更新消息。例如，文本增量会根据组件 ID 找到原来的消息并追加内容；结束事件会更新最终内容和完成状态；工具子消息会根据父子关系归到工具消息下面。

这些事件不会每来一条就立即同步到页面，而是先连续更新 Pipeline 内的待同步状态，再通过 `requestAnimationFrame` 合并同一帧内的同步操作，把最新状态写入 Zustand。页面订阅状态后，先按 `componentType` 选择渲染器，如果是回复消息，再根据文本、图片或文件等内容类型进一步选择组件。

历史消息走另一条入口，由 TanStack Query 负责分页请求和缓存，再经过历史数据适配，与当前流式消息、本地用户消息合并，最终进入同一套展示模型。因此，页面可以统一展示历史内容和正在生成的内容。
![[截屏2026-10-03 16.52.10.png]]
### 一、用户点击发送，前端先做校验
入口是 [useChatSessionView.ts](/Users/aa/Desktop/musa-app/src/views/chatSession/hooks/useChatSessionView.ts) 中的 `handleSend`，接着调用 `useChatConversationStream` 提供的 `sendMessage`。
主要检查：
- 输入是否有效。
- 会话是否准备完成。
- 是否正在处理重复提交。
- Agent 是否已经初始化。
- 是否满足发送条件。
通过后，进入 `runSendChatCompletionFlow`。
这一阶段解决的是：**这次发送是否可以被接受。**
### 二、构造请求，同时先把用户消息显示出来

位置：[sendChatCompletionFlow.ts](/Users/aa/Desktop/musa-app/src/views/chatSession/hooks/sendChatCompletionFlow.ts)。
假设用户输入：
```
你好
```
代码先通过 `buildChatCompletionsFromParams` 构造服务端需要的请求数据，包含内容、Agent、频道等信息。
随后调用：
```
streamPipeline.addUserMessage(conversationId, localMsg);
```
这会在本地加入用户消息并同步展示，因此**用户不需要等到服务端回复，就能看到自己刚发送的内容**。
此时这条消息是本地临时消息。后续收到带有 `groupId` 的 `run.start` 时，代码会为尚未关联分组的本地用户消息补充关联。
到这里，页面上已经有：
```
用户：你好
```
但助手回复还没有到达。
### 三、启动请求，持续接收 SSE 数据

#### 内容
这一步的任务是：**建立 SSE 连接，把陆续到达的数据转换成事件，再逐条交给 Pipeline。**
发送聊天请求后，服务器会保持响应流，随着内容生成，分多次返回数据。
服务器传来的不只是文字，还带有事件名称、组件标识等信息，前端解析之后，得到一个更方便业务代码使用的对象。
`Pipeline` 是项目中负责组织消息处理流程的对象。每收到一个适配后的事件，就调用：
```
streamPipeline.pushStreamEvent(conversationId, event);
```
它会检查重复事件、修正接收时间，再交给对应的处理器更新消息。



发送流程取得 `completions(...)` 返回的异步生成器，再交给 `startStreamConsumer` 启动消费。
这里可以把异步生成器理解成：一个会随着网络数据到达，不断产出下一条事件的数据源。

实际请求经过：
```
useChatConversationActions.completions
→ DefaultChatService.completions
→ http.streamSse
→ 底层 SSE 客户端
```
服务层向下面的接口发送请求，已有会话时会带上 `session_id`：
```
POST /api/v1/chat/completions
```
代码位置：[defaultService.ts](/Users/aa/Desktop/musa-app/src/services/chat/defaultService.ts)。
`ChatStreamManager` 负责按会话管理活跃流，并使用：
```
for await (const event of generator) {
  onEvent(event);
}
```
持续消费事件。同一个会话不会重复启动两条活跃消费流。
**Service 负责请求，Manager 负责流的生命周期，消息内容的合并由后面的 Pipeline 和 Handler 完成。**

#### 问题
一轮对话就是一次SSE连接吗？
普通发送通常会启动一次 SSE 流式请求，但业务轮次和连接生命周期是分开的。一轮执行可能因断线重连经历多次连接，已有连接也可能承载追加输入后的执行事件。因此，前端分别管理连接状态、执行状态和消息组件状态。

什么是completions请求？
`completions` 请求，就是这个项目向后端提交输入、请求 AI 执行并返回结果的接口请求。

发送completions请求会携带哪些参数？
url参数：
`session_id`告诉后端，这次输入属于哪个聊天会话
请求体主要字段：
![[截屏2026-10-05 09.42.31.png|546]]
请求头：
**认证和通用信息**
封装层会设置或注入：

| 请求头                         | 用途            |
| --------------------------- | ------------- |
| `Authorization`             | 用户认证信息        |
| `Content-Type`              | 声明请求体格式       |
| `Accept: text/event-stream` | 表明客户端期望接收 SSE |
| `X-Request-ID`              | 请求追踪          |
| `X-Language`                | 当前语言          |
| `X-Timezone`                | 用户时区          |

为什么 content 是数组？
因为一次输入可能同时包含文字和附件。例如：
```json
{
  "content": [
    {
      "type": "text",
      "text": "总结这个文件"
    },
    {
      "type": "file",
      "file": {
        "source": {
          "vm_path": "/示例目录/report.pdf"
        },
        "ref_mode": "selected",
        "file_name": "report.pdf"
      }
    }
  ]
}
```
这里携带的是**已上传文件的引用信息**，不是直接把文件二进制塞进这个 JSON。
选择技能时，还会增加 `type: "skill"` 的内容块。

发送消息携带附件时，流程有什么不同？
文件拖入输入框并松开、通过校验后，就会开始上传，不用等点击发送。
发送消息时，`completions` 携带的是已上传文件的引用信息。
本地上传接口是upload：
```
POST /api/v1/workspace/files/upload?agent_id=当前AgentID
```
使用 `FormData` 携带：
```
file：文件本体
path：期望存放路径，例如 uploads/report.pdf
```
上传成功后，前端保存：`response.path → workspacePath`
代码见 [useFileUpload.ts (line 26)](/Users/aa/Desktop/musa-app/src/components/composer/hooks/useFileUpload.ts:26) 和 [上传 Service (line 23)](/Users/aa/Desktop/musa-app/src/services/workspace/defaultService.ts:23)。
**2. 点击发送时：`content` 增加文件块**
附带一个文件时，变成下面这样。路径和 ID 为示例：
```
{
  "content": [
    {
      "type": "text",
      "text": "帮我总结报告"
    },
    {
      "type": "file",
      "file": {
        "source": {
          "vm_path": "uploads/report.pdf"
        },
        "ref_mode": "selected",
        "file_name": "report.pdf"
      }
    }
  ]
}
```

| 字段                     | 含义            |
| ---------------------- | ------------- |
| `type: "file"`         | 这一块内容是文件引用    |
| `source.vm_path`       | 上传成功后返回的工作区路径 |
| `ref_mode: "selected"` | 用户选择引用的文件     |
| `file_name`            | 文件名           |

在新会话首次发送消息时，url中是怎么增加sessionId的？
```
用户首次点击发送
→ 检查当前是否已有 sessionId
→ 没有：调用创建会话接口sessions
→ 后端返回 session_id
→ 保存这个 ID
→ 更新浏览器地址栏
→ 携带这个 ID 发送 completions 请求
```

创建会话接口sessions携带哪些参数，返回什么内容
携带：
agent_id、Channel_id
返回：
session_id、channel_id、agent_id、title、model_key

发送completions请求就是建立SSE连接吗？
发送 POST `completions` 请求，响应类型为 `text/event-stream`，就可以确认这条请求建立了 SSE 响应流。



陆续到达的数据，就是EventStream中的data吗？

解释一下EventStream中的type，有哪些规则？

如果ai回复的内容是图片，流程是怎样的？

如果ai需要调用工具，流程是怎样的？。。、、、

EventStream中的type、data、time格式是前端确定的，还是什么确定的？

EventStream中的type中的不同值，是前端确定的，还是什么确定的？
![[截屏2026-10-04 15.31.24.png|206]]

ai正在输出时发送下一条消息会发生什么？
AI 正在输出时，用户仍然可以提交下一条消息。
普通发送会先把新消息加入前端消息队列，不会因为这次提交就直接停止当前回复，也不会立即走新的消息发送流程。
此外，界面还有“立即发送”和“停止生成”入口。停止生成会保留已输出内容、结束本地流式状态，通过 DELETE 接口通知后端停止，并停止当前流的消费。

为什么点击停止生成后，还会继续流式输出一段时间？

### 四、把原始 SSE 帧转换成统一事件

位置：[chatQueries.ts](/Users/aa/Desktop/musa-app/src/queries/chatQueries.ts)、[assistantSseAdapter.ts](/Users/aa/Desktop/musa-app/src/libs/chatStream/protocols/assistantSseAdapter.ts)。

原始 SSE 帧主要包含：

```
id：这一帧的标识
event：事件名称
data：JSON 字符串
```

适配器解析 `data`，提取字段，转换成前端统一的事件对象。

例如，一个回复增量在适配后大致是这样，以下为简化示意：

```
{
  eventId: '某个事件标识',
  eventName: 'component.content',
  componentId: 'c1',
  componentType: 'reply',
  groupId: 'g1',
  receivedAt: 123456,
  payload: {
    content_delta: '你'
  }
}
```

这几个标识的作用不同：

| 字段            | 用途             |
| ------------- | -------------- |
| `eventId`     | 判断同一个事件是否已经处理过 |
| `componentId` | 找到这个事件要更新的组件消息 |
| `groupId`     | 关联同一业务分组的消息    |
| `parentId`    | 将特定子消息关联到父消息   |

**适配器负责统一数据格式，还没有把多个文字片段拼成完整回复。**

### 五、Pipeline 接收事件，先去重，再交给处理器

`startStreamConsumer` 的 `onEvent` 会调用：

```
streamPipeline.pushStreamEvent(conversationId, event);
```

位置：[streamPipeline.ts](/Users/aa/Desktop/musa-app/src/libs/chatStream/pipeline/streamPipeline.ts)。

每个事件依次经过：

```
检查 eventId 是否已处理
→ 重复则跳过
→ 修正 receivedAt，使其单调递增
→ 读取当前最新状态
→ 调用 Processor 处理事件
→ 保存新的待同步状态
→ 安排一次界面同步
```

去重是为了避免重复追加。例如同一个“好”被重复投递，不应该变成“你好好”。

时间修正是为了避免同一毫秒接收到多个事件时，展示排序不稳定。它保留接收顺序，不能用于恢复任意业务乱序。

这里还有一个关键点：

> 读取当前状态时，优先读取尚未同步出去的 pending state，而不是每次都从 Zustand 读取。

所以，即使上一段内容还没有显示，下一段内容也能在它的基础上继续累积。

### 六、Processor 找到 Handler，Handler 修改具体消息

位置：[DefaultMessageProcessor](/Users/aa/Desktop/musa-app/src/libs/chatStream/processors/default/index.ts)。

Processor 主要做分发：

```
run.start / run.end       → RunHandler
turn.start / turn.end     → TurnHandler
component 事件            → 再根据 componentType 选择 Handler
```

组件事件中：

```
reply       → ReplyHandler
text        → TextHandler
reasoning   → ReasoningHandler
tool_call   → ToolCallStreamHandler
```

符合条件的工具子消息会优先进入父子归并逻辑。

对于普通回复，`ReplyHandler` 会把 `content_delta` 规范为统一的增量字段，再调用 `upsertAssistantMessage`。

**真正的文字累积发生在这里。**

假设后端对同一个组件 `c1` 发送：

|收到的事件|处理后的消息内容|状态|
|---|---|---|
|增量：“你”|你|streaming|
|增量：“好”|你好|streaming|
|结束，完整内容：“你好”|你好|done|

内部使用：

```
messagesById[c1]
```

找到并更新同一条消息，而不是每个事件新增一条消息。

消息第一次出现时，还会把组件标识加入 `messageOrder`，记录展示顺序。后续增量更新原消息，保留它最初的创建时间。

代码位置：[messageHandlerUtils.ts](/Users/aa/Desktop/musa-app/src/libs/chatStream/processors/default/handlers/messageHandlerUtils.ts)。

### 七、按帧把最新状态同步到 Zustand

Handler 返回新状态后，Pipeline 先保存到：

```
pendingStateByConversation
```

然后通过 `requestAnimationFrame` 安排同步。

假设同一帧里来了三个增量：

```
“你” → “好” → “！”
```

内部仍然逐个处理：

```
“你” → “你好” → “你好！”
```

但可以只向 Zustand 同步一次最终的：

```
“你好！”
```

**合并的是同步次数，每个增量仍然参与计算。**

同步前，Pipeline 还会：

- 生成用于展示的消息列表。
- 处理排序和历史、流式版本选择。
- 将消息分到聊天区域和执行过程区域。

随后通过 [ZustandConversationStateSync](/Users/aa/Desktop/musa-app/src/stores/zustandConversationStateSync.ts) 写入 store：
![[截屏2026-10-04 10.21.49.png]]

### 八、页面订阅状态，选择渲染器

页面 Hook 订阅当前 `conversationId` 对应的消息。Zustand 更新后，React 根据新数据更新页面。

消息展示的分发过程是：

```
MessageRendererHost
→ renderMessageByType
→ 根据 componentType 找渲染器
```

例如：

```
reasoning → ReasoningMessageRenderer
tool_call → ToolCallMessageRenderer
reply     → ReplyMessageRenderer
```

如果是 `reply`，还会继续按回复内容类型区分：

```
文本 → 文本展示
图片 → 图片卡片
文件 → 文件卡片
站点 → 站点卡片
```

代码位置：[MessageRenderRegistry.tsx](/Users/aa/Desktop/musa-app/src/views/chatSession/components/MessageRenderRegistry.tsx)、[ReplyMessageRenderer.tsx](/Users/aa/Desktop/musa-app/src/views/chatSession/components/renderers/ReplyMessageRenderer.tsx)。

到这里，用户看到：

```
用户：你好
助手：你好！
```

后续有新事件，就再次经过“处理状态 → 同步 → 渲染”这段流程。

### 九、回复结束时，分别处理组件、执行和连接状态

这三个结束概念需要分开：
![[截屏2026-10-04 10.22.53.png]]
因此，**一个组件完成，不代表整个 Agent 执行完成；一个 run 结束，也不能直接等同于网络连接关闭。**

正常流程至此完成。异常、重连和主动停止，是围绕这条主流程增加的分支。

### 十、刷新页面后，历史消息从另一条入口进入

刷新后，页面通过历史接口恢复内容：

```
useHistoryMessageLoader
→ useSessionMessagesInfiniteQuery
→ 请求历史消息并由 TanStack Query 缓存
→ 整理各页数据
→ useHistoryMessageSync
→ streamPipeline.applyHistory
→ 历史数据适配、与当前状态合并
→ 同步 Zustand
→ 使用同一套渲染器显示
```

这里的职责是：

- **TanStack Query**：管理历史请求、分页、缓存和重新获取。
- **Pipeline**：把历史数据转换成展示模型，并处理与实时、本地消息的合并。
- **Zustand**：保存页面当前使用的消息和运行状态。

`applyHistory` 会先同步已有的 pending state，再处理历史快照，避免合并时漏掉尚未同步的流式变化。

所以，两条入口最终在展示阶段汇合：

```
实时事件 → 逐步生成消息 ─┐
                      ├→ 合并后的展示状态 → Zustand → 页面
历史接口 → 转换历史消息 ─┘
```

你现在可以先对照代码记住这五个动作：**本地插入用户消息、接收并适配事件、按组件归并内容、按帧同步状态、按类型渲染。** 这五步串起来，就是项目普通对话的核心过程。
### 如果主要负责聊天模块

我主要负责对话流相关功能，包括消息发送、SSE 流式接收、多类型消息渲染、历史消息加载以及会话状态管理。

这个模块的难点是 SSE 事件是增量到达的，而且一个回答中可能同时包含文本、思考过程、工具调用和文件产物。我把协议解析、状态累积和 UI 渲染进行分层，通过事件缓冲减少高频更新，再使用 Reducer 保证状态变化可预测，最后通过 Renderer 注册机制支持不同消息类型。新增一种消息类型时，只需要增加对应的适配和渲染器，不需要修改整个聊天页面。

### 如果主要负责文件和资料库

我主要负责资料库和文件预览相关功能，包括文件列表、搜索筛选、文件引用、预览调度和分享。

项目需要统一预览 PDF、Word、Excel、PPT、Markdown、图片和代码等多种格式。我将文件类型识别、预览地址解析、预览调度和具体渲染器进行拆分，避免上层业务组件直接依赖具体文件格式。同时针对大文件加载、预览缓存和失败降级进行了处理，保证不同入口的文件点击行为一致。

### 如果主要负责基础架构

我主要负责前端架构和公共能力建设，包括分层规范、Service 抽象、状态管理边界、HTTP Client、国际化和工程检查。

项目将路由、页面组装、业务编排、服务端数据、客户端状态和接口实现分开。通过统一依赖方向和循环依赖检查，降低了复杂业务不断扩展后模块之间互相引用的问题。请求统一经过 HTTP Client，集中处理鉴权、Token 刷新、错误格式和日志，业务模块只关注领域数据。

## 六、核心技术难点：SSE 流式消息系统

### 1. 为什么不能直接拼接字符串

AI 对话返回的不只有文本。一个回答可能包含：

- 普通文本
- 思考过程
- 工具开始、执行过程和执行结果
- 搜索、读写文件、运行代码等操作
- 图片、文档、表格等生成产物
- 错误、权益阻断和结束事件

如果收到一个事件就直接修改组件字符串，消息类型会互相耦合，也难以处理事件顺序、会话切换、历史消息恢复和工具执行状态。

### 2. 项目中的处理链路

整体处理过程可以概括为：

```text
SSE 原始帧
  → 协议解析与领域事件适配
  → 事件缓冲与批量提交
  → Reducer 累积会话状态
  → Selector 生成统一消息模型
  → Renderer Registry 选择具体组件
  → 页面渲染
```

各层职责如下：

- 协议适配层：隔离后端 SSE 协议，将原始帧转换成前端领域事件。
- Buffer：将短时间内连续到达的事件批量提交，减少频繁更新。
- Reducer：根据事件更新消息节点，保证状态变化集中且可预测。
- Selector：把内部状态树转换为页面需要的扁平消息列表。
- Renderer Registry：根据消息类型选择文本、工具、文件等渲染组件。

### 3. 历史消息与实时消息如何统一

历史消息来自 REST API，是一次性返回的完整数据；实时消息来自 SSE，是不断到达的增量事件。两条链路在数据来源和处理方式上不同，但最终都转换为同一种渲染消息模型，再交给统一的 Renderer 展示。

这样能够避免维护两套聊天 UI，也能保证刷新页面后看到的历史消息与流式阶段的消息结构和样式一致。

### 4. 怎样处理性能问题

- 对高频 SSE 事件进行缓冲和批量更新。
- 将协议解析、状态计算和 React 渲染分开。
- 组件只订阅实际需要的状态，减少无关更新。
- 对稳定组件使用 `memo`，谨慎设置 `useMemo` 和 `useCallback` 依赖。
- 历史消息使用分页加载，避免初次加载全部会话内容。
- 文件预览按类型和使用场景延迟加载。

## 七、架构设计说明

项目的主要依赖方向是：

```text
app 路由层
  → views 页面组装层
  → components UI 层
  → hooks 业务编排层
  → queries / stores 数据和状态层
  → services 领域服务层
  → HTTP、SSE、i18n 等基础设施
```

### 各层职责

- `app`：读取路由参数，处理权限和服务端边界，不放业务逻辑。
- `views`：页面入口和页面级组件组装。
- `components`：通用组件和页面中的渲染组件。
- `hooks`：编排用户操作、Query 和 Store。
- `queries`：管理服务端数据的查询、缓存、分页和 Mutation。
- `stores`：管理纯客户端 UI 状态。
- `services`：按照业务领域封装请求，采用接口与实现分离。
- `libs/utils`：HTTP、SSE、国际化以及纯函数工具。

这种架构的核心价值是让变化被限制在对应层级。例如接口地址或返回格式变化时，优先在 Service 层消化；页面交互变化时，主要调整 Hook 和 Component；不会让请求代码、状态代码和渲染代码全部堆在页面组件中。

## 八、高频追问及回答

### 1. 为什么同时使用 Zustand 和 TanStack Query？

两者管理的状态来源和生命周期不同。Zustand 管理客户端瞬时状态，例如面板开关、当前选中项和输入状态；TanStack Query 管理服务端数据，负责缓存、请求去重、分页、重试和失效刷新。

如果把接口数据也复制到 Zustand 中，就需要手动处理请求状态、缓存和数据同步，容易产生两份数据不一致的问题。因此项目明确区分 UI 状态和服务端状态。

### 2. 为什么使用 SSE，而不是 WebSocket？

AI 生成结果主要是服务端持续向客户端单向推送，SSE 与现有 HTTP 基础设施兼容，协议简单，也比较容易处理鉴权、重连和代理。客户端发送消息仍然使用普通请求，服务端生成结果通过 SSE 增量返回，符合业务通信模型。

如果业务需要客户端和服务端持续双向高频通信，例如多人实时协同，WebSocket 会更合适。

### 3. 为什么 Service 层还要抽象接口？

Query 不直接依赖 Axios，而是依赖领域 Service。这样可以集中处理请求细节，隔离后端接口变化，也方便测试时替换为 Mock Service。项目存在不同运行环境和服务实现的可能性，因此采用 interface、implementation 和 factory 的形式组织。

### 4. 流式消息怎样避免页面卡顿？

不会让每个 SSE 小片段都直接触发完整消息树更新，而是先进行短时间缓冲，再批量应用事件。状态计算集中在 Reducer，渲染层只消费 Selector 输出的结果；同时控制组件订阅范围，对稳定组件进行缓存，历史内容采用分页加载。

### 5. 如何处理会话切换产生的竞态？

每条流和对应的 session 绑定。切换会话时，需要终止或隔离旧会话的异步任务，并在写入状态前再次校验当前 session，避免旧请求返回后覆盖新会话。对于可取消请求可以使用 AbortController；不能取消的请求则通过请求标识或 session 标识丢弃过期结果。

### 6. 项目怎样保证代码质量？

项目使用 TypeScript strict、ESLint、Vitest 和 Testing Library。提交和 CI 阶段会执行类型检查、Lint、循环依赖检测、国际化完整性检查和相关单元测试。新增工具函数和业务 Hook需要覆盖正常路径以及错误或边界路径。

另外，项目要求用户可见文案统一国际化、新增 UI 支持暗色模式、HTTP 请求走统一 Client，并限制组件文件规模，避免复杂逻辑持续堆积。

### 7. 为什么使用 Next.js？

应用既有登录后的工作台，也有官网、定价、功能介绍和内容页面。Next.js 可以同时支持 App Router、SSR、SEO 页面和客户端交互。在公开页面上可以利用服务端渲染改善首屏和搜索引擎收录；进入工作台后则以客户端交互为主。

### 8. 项目中最有挑战的部分是什么？

推荐回答 SSE 流式消息系统，因为它同时涉及协议适配、异步事件、状态建模、渲染性能、多会话隔离和扩展性，能够体现复杂前端系统设计能力。

回答时不要只说“实现了流式输出”，而要说明：为什么简单拼接不够、系统被拆成哪些层、每层解决什么问题，以及这种设计带来了什么收益。

## 九、方案取舍

### SSE 与 WebSocket

- 选择 SSE：适合服务端单向生成流，与 HTTP 体系兼容，接入成本较低。
- 不选择 WebSocket：当前核心场景不需要持续双向高频通信，引入后会增加连接管理复杂度。

### Zustand 与 Context

- 局部、稳定且树状传递的数据可以使用 Context。
- 跨多个页面组件、更新较频繁的 UI 状态使用 Zustand，可以按 Selector 订阅，避免层层传参。

### TanStack Query 与手写请求状态

- TanStack Query 已提供缓存、分页、重试、去重和失效刷新。
- 手写请求状态在模块增多后容易重复，并且难以保证缓存一致性。

### Renderer 注册机制与条件判断

- 少量消息类型可以直接使用 `if/switch`。
- 当文本、工具、文件和业务卡片不断增加时，注册机制的扩展性更好，也能避免主消息组件不断膨胀。

## 十、量化结果准备

正式面试前至少准备两项真实数据，可以从以下维度选择：

- 自己负责了多少模块、页面、组件或接口。
- 流式更新频率或渲染次数降低了多少。
- 页面首屏、交互响应或文件预览耗时优化了多少。
- 修复了多少线上问题，相关错误率下降了多少。
- 补充了多少测试，核心模块覆盖率提升了多少。
- 通过重构减少了多少重复代码或超大组件。
- 功能上线后的使用量、转化率或用户反馈。

没有准确数据时不要编造，可以表述为：

> 这个改造主要改善了代码扩展性和流式渲染稳定性。虽然当时没有完整的性能埋点数据，但我们通过 React Profiler、请求日志和异常监控进行了前后验证。

## 十一、最后总结

可以用下面这句话收尾：

这个项目对我最大的提升，是让我不再只从单个页面或组件看问题，而是开始从协议、状态模型、模块边界、渲染性能和工程质量几个维度设计复杂前端系统。

## 十二、面试前需要补全的信息

- 我实际负责的模块：__________
- 我在模块中的职责边界：__________
- 遇到的真实问题：__________
- 我主导或参与的技术方案：__________
- 为什么选择这个方案：__________
- 最终结果和量化数据：__________
- 如果重做一次会怎样改进：__________
