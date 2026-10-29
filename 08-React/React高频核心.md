# React 高频核心

> 标记含义参见：[[00-求职总控/学习标记说明|学习标记说明]]

## 本页目录

1. [[#1. React 与 JSX|React 与 JSX]]
2. [[#2. 组件、Props 与事件|组件、Props 与事件]]
3. [[#3. State 与单向数据流|State 与单向数据流]]
4. [[#4. 渲染机制与批处理|渲染机制与批处理]]
5. [[#5. Hooks 基础|Hooks 基础]]
6. [[#6. useState 与状态更新|useState 与状态更新]]
7. [[#7. useEffect|useEffect]]
8. [[#8. useRef 与 useLayoutEffect|useRef 与 useLayoutEffect]]
9. [[#9. memo、useMemo 与 useCallback|memo、useMemo 与 useCallback]]
10. [[#10. Context、useReducer、Zustand 与服务器状态|Context、useReducer、Zustand 与服务器状态]]
11. [[#11. key、协调与状态保留|key、协调与状态保留]]
12. [[#12. 表单与受控组件|表单与受控组件]]
13. [[#13. 异步渲染、Suspense 与并发能力|异步渲染、Suspense 与并发能力]]
14. [[#14. 组件复用与常见设计模式|组件复用与常见设计模式]]
15. [[#15. 类组件、生命周期与错误边界|类组件、生命周期与错误边界]]
16. [[#16. React 性能优化|React 性能优化]]
17. [[#17. 现代 React 能力|现代 React 能力]]
18. [[#18. 项目排查与面试表达|项目排查与面试表达]]
19. [[#建议学习路线|建议学习路线]]

## 重要问题
- [ ] ==[0] [P0] **React 是什么？它解决了什么问题？**==
  React 是用于**构建**用户界面的 **JavaScript 库**，核心思想是**组件化**和**声明式 UI**。
  开发者描述“状态对应什么界面”，React 负责在状态变化后重新计算并更新必要的宿主环境内容，从而**降低直接操作 DOM 和维护界面状态同步的复杂度**。
  **声明式UI**：开发者通过 JSX 描述某个状态下 UI 应该是什么样，而不是手动操作 DOM。
  
- [ ] ==[0] [P0] **JSX 是什么？浏览器能直接执行 JSX 吗？**==
  JSX 是 JavaScript 的**语法扩展**，可以用**接近 HTML** 的形式描述**元素树**。
  浏览器通常不能直接执行 JSX，需要由**构建工具**转换成**创建 React 元素的 JavaScript 调用**；JSX 不是模板字符串，也不会直接生成真实 DOM。
  
- [ ] ==[0] [P0] **函数组件是什么？**==
  函数组件是**接收 props** 并**返回 React 节点**的 **JavaScript 函数**，组件名必须以**大写字母**开头。
  小写 JSX 标签会被当成原生标签，自定义组件则会被 React 当成组件调用。
  
- [x] ==[0] [P0] **props 和 state 有什么区别？**==
  props 来自父组件，由**父组件**控制；
  state 是组件对**交互和数据变化**的**内部记忆**，由**组件更新**。
  两者变化都可能触发组件**重新渲染**，并且在某一次渲染中都表现为只读快照。

- [ ] ==[0] [P0] **什么是副作用**==
  组件渲染之外、需要与外部系统交互的操作，例如：
  - 请求接口
  - 设置定时器
  - 监听浏览器事件
  - 操作 DOM
  - 建立 WebSocket 连接
  - 与第三方组件同步状态

- [ ] ==[0] [P0] **React 一次更新大致经历哪些阶段？**==
  **触发更新 → Render 阶段 → Commit 阶段 → Effect 执行**
  Render 阶段**重新执行**组件并计算 UI 变化；
  Commit 阶段把**变化真正应用到 DOM**；
  最后执行相关副作用，其中 `useLayoutEffect` 早于浏览器绘制，`useEffect` 通常晚于浏览器绘制。

- [ ] ==[0] [P0] **什么是 DOM？**==
  DOM 是**浏览器**把 **HTML 文档**表示成**节点树**后提供的一组**编程接口**。
  JavaScript 可以通过 DOM 查询和修改元素、属性、文本与结构，也可以监听用户和浏览器事件。

- [ ] ==[0] [P0] **什么是虚拟 DOM？它一定比直接操作 DOM 快吗？**==
  虚拟 DOM 是**用 JavaScript 对象**描述 **UI 结构**的思路，React 可以比较前后描述并把必要变化提交到**真实 DOM**。
  它的核心价值是提供声明式编程模型和跨平台抽象，并不保证每种场景都比精确的手动 DOM 操作更快。

- [ ] ==[0] [P0] **Hooks 解决了什么问题？**==
  Hooks 让**函数组件**拥有**状态、Effect、引用和上下文**等能力，并可以把**有状态逻辑**抽取成自定义 Hook 复用。
  它复用的是逻辑，不会让不同组件自动共享同一份 state。

- [ ] ==[0] [P0] **Hooks 有哪些使用规则？为什么？**==
  Hook 只能在**函数组件**或**自定义 Hook 的顶层**调用，不能放在**循环、条件或嵌套函数**里。
  React 依赖每次渲染时稳定的 Hook 调用顺序，把内部状态与对应 Hook 位置关联起来。

- [ ] ==[0] [P0] **hook不能放在普通循环、条件或嵌套函数里的根本原因是什么？**==
  **根本原因是 React 通过 Hook 的调用顺序，而不是变量名，来识别每个 Hook 对应的状态。**
  每次组件渲染时，React 都会按照 Hook 的调用顺序，依次读取组件 Fiber 上保存的 Hook 状态。第一次渲染建立状态序列，后续渲染必须以相同顺序访问它们。
  如果把 Hook 放进条件、循环或可能延迟执行的嵌套函数，不同渲染中的调用次数或顺序就可能改变，React 无法判断某次 `useState`、`useEffect` 对应之前的哪一份状态，从而造成状态错位。

- [ ] ==[0] [P0] **自定义 Hook 是什么？**==
  自定义 Hook 是以 **`use` 开头**、内部可以调**用其他 Hook** 的**函数**，用于封装可复用的**状态逻辑**和**副作用管理**。
  每次调用自定义 Hook 都会获得独立状态；若要共享同一份数据，仍需要状态提升、Context 或外部 store。

- [ ] ==[0] [P1] **闭包与 Hooks 有什么关系？**==
  每次渲染都会创建新的**函数和闭包**，它们捕获那次渲染的 props、state 和局部变量。
  异步回调或缺少依赖的 Effect 可能因此读取旧值，这就是常说的**陈旧闭包**问题。

- [ ] ==[0] [P0] **`useEffect` 的作用是什么？**==
  `useEffect` 用于让**组件**与 React 外部系统**同步**，例如网络连接、定时器、浏览器事件、第三方组件或 DOM API。
  如果只是根据 props 和 state 计算展示数据，通常不需要 Effect，直接在渲染时计算即可。

- [ ] ==[0] [P1] **什么是`useLayoutEffect` ？和`useEffect` 有什么区别？**==
  `useLayoutEffect` 是 React 中用于执行“**布局副作用**”的 Hook。
  它的用法和 `useEffect` 基本相同，但执行时机不同：
   `useLayoutEffect` 在 DOM 提交后、浏览器绘制前同步执行，会**阻塞**浏览器绘制；`useEffect` 通常在绘制后执行，不阻塞浏览器绘制。
   ![[截屏2026-09-16 15.09.25.png|311]]
  它适合读取 DOM 尺寸、调整元素位置，以及避免页面在绘制后发生视觉闪烁。只有测量布局并需要在绘制前同步修正时才使用 `useLayoutEffect`，普通副作用优先使用 `useEffect`。

- [ ] ==[0] [P0] **为什么 Effect 会出现无限循环？**==
  当 Effect 直接或间接**更新了 state**，而这次更新触发重新渲染，并使 Effect 的某个依赖发生变化时，Effect 就会再次执行，从而可能形成无限循环。
  每次渲染都会重新创建的对象、数组或函数，可能导致依赖持续变化。
  排查时应先确认是否真的需要 Effect；如需使用，应调整代码结构，移除不必要的对象或函数依赖，而不是直接遗漏 Effect 实际使用的依赖项。

- [x] ==[0] [P0] **`useRef` 有哪些常见用途？**==
  一是获取并操作 **DOM 节点**，二是保存**不参与渲染的可变值**，例如定时器 ID、上一次值或第三方实例。
  ref 对象在多次渲染间保持稳定，修改 `ref.current` 不会触发重新渲染。

- [ ] [0] [P1] **为什么不应在渲染过程中随意读写 `ref.current`？**
  `ref.current` 是可变数据，修改它不会触发重新渲染。
  React 希望 render 保持纯粹，相同的 props 和 state 应该得到一致的渲染结果。
  如果在 render 中随意读写 `ref.current`，可能引入副作用，在并发渲染、重复渲染或中断渲染时造成不一致。
  因此 ref 通常应该在事件处理函数或 Effect 中读写；如果某个数据会影响 UI 展示，应该使用 state。
  你重点记住这两个原因就够了：
  1. **ref 修改不会触发重新渲染**
  2. **render 阶段不应该产生副作用**

- [ ] ==[0] [P0] **`useReducer` 适合什么场景？**==
  当状态结构复杂、多个更新操作相关，或希望集中描述“发生了什么”和“如何更新”时适合使用。
  reducer 应保持纯函数，根据当前 state 和 action 返回新 state，不直接修改旧 state。

- [ ] ==[0] [P0] **Zustand 和 TanStack Query 分别解决什么问题？**==
  Zustand 主要管理由前端拥有的客户端状态，例如主题、弹窗、筛选条件和跨组件交互状态；TanStack Query 主要管理来自后端的服务器状态，例如用户列表、订单详情和分页数据。
  两者不是替代关系：Zustand 管理“前端当前怎么交互”，TanStack Query 管理“服务器数据如何获取、缓存和同步”。

- [ ] ==[0] [P0] **列表渲染为什么需要 `key`？**==
  `key` 帮助 React 在**同级列表中**识别**元素身份**，从而在**插入、删除和排序**时正确**复用**节点与组件**状态**。
  key 应在当前兄弟列表中稳定且唯一，通常使用业务数据 ID。

## 1. React 与 JSX

- [ ] ==[0] [P0] **React 是什么？它解决了什么问题？**==
  React 是用于构建用户界面的 JavaScript 库，核心思想是组件化和声明式 UI。
  开发者描述“状态对应什么界面”，React 负责在状态变化后重新计算并更新必要的宿主环境内容，从而降低直接操作 DOM 和维护界面状态同步的复杂度。

- [ ] [0] [P0] **声明式和命令式 UI 有什么区别？**
  命令式写法关注操作步骤，例如手动创建节点、修改文本、切换类名；
  声明式写法关注目标结果，根据当前数据返回 UI。
  React 组件更接近 `UI = f(state)`：相同的 props 和 state 应得到相同的渲染结果。

- [ ] ==[0] [P0] **JSX 是什么？浏览器能直接执行 JSX 吗？**==
  JSX 是 JavaScript 的语法扩展，可以用接近 HTML 的形式描述元素树。
  浏览器通常不能直接执行 JSX，需要由构建工具转换成创建 React 元素的 JavaScript 调用；JSX 不是模板字符串，也不会直接生成真实 DOM。

- [ ] [0] [P2] **JSX 中为什么使用 `className`、`htmlFor` 和驼峰事件名？**
  JSX 属性最终对应 **JavaScript 属性**或 **React API**，因此使用 `className`、`htmlFor`、`onClick` 等命名。
  花括号 `{}` 中可以放 JavaScript **表达式**，但不能直接放 `if`、`for` 等语句。

- [ ] [0] [P1] **React 元素、组件和 DOM 节点有什么区别？**
  React 元素是**描述 UI** 的普通**不可变对象**；组件是接收输入并返回 React 节点的函数或类；DOM 节点是浏览器**页面**中的**真实**节点。
  JSX 会被编译为 JavaScript，得到的是 React **元素描述**，不是真实 DOM。React 再据此创建或更新 DOM。

- [ ] ==[0] [P1] **为什么组件渲染必须保持纯粹？**==
  渲染过程中不应修改外部变量、直接操作 DOM、发请求或产生其他副作用，否则多次渲染、并发渲染或开发环境检查时可能出现不一致。
  副作用应放到事件处理函数或 Effect 中，渲染只负责计算界面。

- [ ] ==[0] [P1] **React Fragment 有什么作用？**==
  Fragment 可以在**不增加额外 DOM 节点**的情况下返回**多个兄弟**节点，可写成 `<>...</>`。
  列表中的 Fragment 如果需要 `key`，要使用显式的 `<Fragment key={...}>` 写法。

## 2. 组件、Props 与事件

- [ ] ==[0] [P0] **函数组件是什么？**==
  函数组件是接收 props 并返回 React 节点的 JavaScript 函数，组件名必须以大写字母开头。
  小写 JSX 标签会被当成原生标签，自定义组件则会被 React 当成组件调用。

- [ ] [0] [P0] **props 有什么特点？**
  props 是父组件传给子组件的只读输入。
  子组件不应直接修改 props，而应通过**回调**通知父组件更新数据。
  对同一次渲染而言，props 是一份快照。

- [ ] [0] [P0] **`children` 是什么？**
  写在组件开始和结束标签之间的内容会通过 `children` 传入。
```jsx
function Card(props) {
  return (
    <div className="card">
      {props.children}
    </div>
  );
}

function App() {
  return (
    <Card>
      <h1>Hello</h1>
      <p>React</p>
    </Card>
  );
}
```
  它适合实现布局容器、弹窗、卡片等包装组件，让父组件决定嵌套内容。

- [ ] [0] [P2] **React 事件和原生 DOM 事件有什么关系？**
  React 使用统一的事件系统向组件提供跨浏览器一致的事件对象和声明式绑定方式。
  事件名使用驼峰形式，处理函数要传**函数引用**，例如 `onClick={handleClick}`，而不是在渲染时直接调用 `onClick={handleClick()}`。

- [ ] [0] [P1] **如何给事件处理函数传参？**
  常见写法是 `onClick={() => handleClick(id)}`，或者让高阶函数返回处理函数。
  不要把调用结果直接传给事件属性，否则函数会在渲染阶段执行。

- [ ] [0] [P1] **React 中如何阻止默认行为和事件传播？**
  使用 `event.preventDefault()` 阻止默认行为，
  使用 `event.stopPropagation()` 阻止继续传播。
  从子组件传来的事件处理回调本质仍是普通函数调用，要区分它与浏览器事件冒泡。

- [ ] ==[0] [P1] **组件之间有哪些常见通信方式？**==
  父传子使用 props，子传父使用父组件下发的回调，兄弟组件通常把共享状态提升到共同父组件。
  跨层级共享可以使用 Context，复杂的跨页面或服务器状态再考虑状态管理库、请求缓存库或路由能力。
  React 生态里常见的状态管理方案，大致可以分成几类。优先掌握 **Redux Toolkit、Zustand、Context + useReducer**，再知道 Jotai、MobX、TanStack Query 是干什么的就够了。
## 3. State 与单向数据流

- [ ] ==[0] [P0] **props 和 state 有什么区别？**==
  props 来自父组件，由父组件控制；state 是组件对交互和数据变化的内部记忆，由组件更新。
  两者变化都可能触发组件重新渲染，并且在某一次渲染中都表现为只读快照。

- [ ] ==[0] [P0] **什么是单向数据流？**==
  数据通常从父组件通过 props 向下传递，子组件通过回调把用户意图向上通知。
  这种方向明确的数据流更容易追踪状态来源和定位更新原因。

- [ ] ==[0] [P0] **什么是状态提升？**==
  当多个组件需要读取或修改同一份数据时，把状态移动到它们最近的共同父组件，再通过 props 和回调分发。
  这样可以避免多份状态互相同步，形成单一数据源。

- [ ] [0] [P0] **如何设计合理的 state？**
  只保存渲染真正需要、会随时间变化且无法从现有 props 或 state 直接计算出的最小数据。
  避免保存重复数据、可计算数据和彼此矛盾的多个布尔值，复杂互斥状态可使用状态枚举或可辨识联合。

- [ ] [0] [P0] **为什么不能直接修改 state？**
  直接修改对象或数组不会通过更新函数告诉 React 状态发生变化，还会破坏旧快照，导致渲染跳过、历史数据污染和难以调试。
  应创建新对象或新数组并调用更新函数，嵌套数据要复制从修改位置到根节点的整条路径。

- [ ] [0] [P1] **什么是受控组件和非受控组件？**
  广义上，重要行为由父组件通过 props 驱动的组件更偏受控；主要由自身 state 驱动的组件更偏非受控。
  两者不是绝对对立，一个组件可以同时包含受控和非受控部分。

## 4. 渲染机制与批处理

- [ ] ==[0] [P0] **React 一次更新大致经历哪些阶段？**==
  一般可以分为触发更新、渲染和提交三个阶段。
  渲染阶段计算新元素树并确定变更；提交阶段把必要变化应用到 DOM，随后浏览器绘制；Effect 会按各自时机执行。

- [ ] [0] [P0] **什么操作会触发组件重新渲染？**
  组件首次挂载、自身 state 更新、父组件重新渲染以及所读取的 Context 值变化，都可能让组件重新执行。
  重新渲染不等于一定修改真实 DOM，React 会在提交前比较并只应用必要变更。

- [ ] ==[0] [P0] **调用状态更新函数后，为什么立即读取还是旧值？**==
  state 是某一次渲染的快照，调用更新函数只是为后续渲染排队，不会修改当前事件处理函数闭包里的值。
  如果下一个状态依赖上一个状态，应使用函数式更新。

- [ ] ==[0] [P0] **什么是批处理？**==
  React 会把同一批操作中的多个状态更新合并处理，减少重复渲染。
  因此连续多次使用当前快照执行 `setCount(count + 1)`，通常不是在旧值上连续累加；需要改为 `setCount(c => c + 1)`。

- [ ] [0] [P1] **重新渲染父组件时，子组件一定会重新渲染吗？**
  默认情况下，父组件重新执行时，其子组件也会继续参与渲染。
  但重新渲染不等于 DOM 一定变化；必要时可通过合理拆分、局部状态和 `memo` 跳过部分组件工作。

- [ ] [0] [P1] **React 为什么需要渲染阶段可中断？**
  可中断渲染允许 React 暂停低优先级工作，先响应输入等更紧急的更新，再继续或重新计算。
  提交阶段仍需要保持一致性，不能把半完成的 UI 提交给用户。

- [ ] ==[0] [P0] **什么是虚拟 DOM？它一定比直接操作 DOM 快吗？**==
  虚拟 DOM 是用 JavaScript 对象描述 UI 结构的思路，React 可以比较前后描述并把必要变化提交到真实 DOM。
  它的核心价值是提供声明式编程模型和跨平台抽象，并不保证每种场景都比精确的手动 DOM 操作更快。

- [ ] ==[0] [P1] **Fiber 架构解决了什么问题？**==
  Fiber 把渲染工作拆成可管理的工作单元，为优先级调度、暂停、恢复和放弃渲染提供基础。
  面试中应区分可中断的渲染计算与最终提交：DOM 提交仍要保持一致，不能只提交一半界面。

- [ ] [0] [P1] **什么时候会使用 `flushSync`？**
  `flushSync` 会强制 React 立即处理回调中的更新，常用于必须和浏览器或第三方命令式 API 同步的少数场景。
  它会破坏正常批处理并可能降低性能，应作为集成外部系统的兜底，而不是普通更新方式。

## 5. Hooks 基础

- [ ] ==[0] [P0] **Hooks 解决了什么问题？**==
  Hooks 让函数组件拥有状态、Effect、引用和上下文等能力，并可以把有状态逻辑抽取成自定义 Hook 复用。
  它复用的是逻辑，不会让不同组件自动共享同一份 state。

- [ ] ==[0] [P0] **Hooks 有哪些使用规则？为什么？**==
  Hook 只能在函数组件或自定义 Hook 的顶层调用，不能放在普通循环、条件或嵌套函数里。
  React 依赖每次渲染时稳定的 Hook 调用顺序，把内部状态与对应 Hook 位置关联起来。

- [ ] [0] [P1] **`use` API 也必须遵守普通 Hook 的顶层调用规则吗？**
  不完全是。
  `use` 是读取 **Promise 或 Context 等资源**的 **React API**，不是普通 Hook，因此**可以写在条件和循环中**。
  但它仍只能在组件或自定义 Hook 内调用，不能放进 `try/catch`；
  读取 Promise 时还应保证 Promise 来源稳定，并用 Suspense 和错误边界处理等待与失败状态。

- [ ] ==[0] [P0] **自定义 Hook 是什么？**==
  自定义 Hook 是以 `use` 开头、内部可以调用其他 Hook 的函数，用于封装可复用的状态逻辑和副作用管理。
  每次调用自定义 Hook 都会获得独立状态；若要共享同一份数据，仍需要状态提升、Context 或外部 store。

- [ ] [0] [P1] **自定义 Hook 的参数和返回值应该如何设计？**
  自定义 Hook 应围绕一个清晰职责设计，通过参数接收所需的响应式数据，并返回调用方真正需要的状态和操作。
  应在 Hook 内完整处理依赖、订阅和清理；不要为了复用少量纯计算而强行创建 Hook，普通计算更适合普通函数。

- [ ] [0] [P1] **Hook 的依赖项为什么不能随意省略？**
  Effect、Memo 或 Callback 中使用的响应式值应出现在依赖数组中，否则**闭包**可能读取**旧 props 或旧 state**。
  正确做法通常是调整代码结构、使用函数式更新或把非响应式逻辑移出组件，而不是禁用依赖检查。

- [ ] ==[0] [P1] **闭包与 Hooks 有什么关系？**==
  每次渲染都会创建新的函数和闭包，它们捕获那次渲染的 props、state 和局部变量。
  异步回调或缺少依赖的 Effect 可能因此读取旧值，这就是常说的陈旧闭包问题。

## 6. useState 与状态更新

- [ ] ==[0] [P0] **什么是useState，有什么作用?**==
`useState` 是 React 提供的一个 Hook，用于在函数组件中**定义和管理**组件的状态（state）。
它会返回两个值：
  1. **当前这次渲染中的状态值**；
  2. **更新状态并触发重新渲染的函数**。
```js
const [state, setState] = useState(initialState);
```
当调用更新函数后，React 会更新对应的 state，并触发组件**重新渲染**，从而让 UI 根据最新状态重新计算。

- [ ] ==[0] [P0] **调用更新函数会立刻修改当前代码中的变量吗？**==
  state 是当前渲染的**快照**。
  调用更新函数**不会**立刻修改当前代码中的变量：
```js
function handleClick() {
  console.log(count); // 0

  setCount(count + 1);

  console.log(count); // 仍然是 0
}
```
  这里的 `count` 属于当前这次渲染，是一个不会被修改的快照。`setCount` 请求 React 使用新状态进行下一次渲染。

- [ ] ==[0] [P0] **什么时候必须使用函数式更新？**==
当新状态**依赖**旧状态，尤其是同一批次连续更新或异步回调更新时，使用函数式更新。
```js
// 新值与旧值无关
setName('张三');

// 新值依赖旧值
setCount(count => count + 1);
```
更新函数会按顺序接收队列中前一次计算得到的状态。

- [ ] ==[0] [P0] **setState 是同步还是异步**==
`setState` 这个函数调用本身是同步执行的，但状态更新不会立刻反映到当前这次渲染中。React 会把更新加入队列，并通常进行批处理，在当前事件处理逻辑结束后触发重新渲染。

- [ ] ==[0] [P0] **React 会批量处理状态更新**==
React 通常不会在每次调用 `setState` 后立即更新页面，而是收集同一事件中的多个更新，再统一进行渲染：
```js
function handleClick() {
  setName('张三');
  setAge(age => age + 1);
  setVisible(true);
}
```
这样可以减少不必要的重复渲染。

- [ ] ==[0] [P0] **对象和数组不能直接修改**==
React 将 state 视为只读数据
使用展开运算符、`map`、`filter` 等创建新引用，例如 `setUser(user => ({ ...user, name }))`。
不要直接 `push`、修改属性后再把同一个引用传回去。
  
应该创建新对象：
```js
setUser(previousUser => ({
  ...previousUser,
  age: 21
}));
```
数组也一样：
```js
const [todos, setTodos] = useState([]);

// ✅ 创建新数组
setTodos(previousTodos => [
  ...previousTodos,
  { id: 1, text: '学习 React' }
]);
```

- [ ] ==[0] [P0] **`useState`惰性初始化有什么作用**==
如果初始状态计算成本较高，可以传入初始化函数：
```js
const [todos, setTodos] = useState(() => {
  return createInitialTodos();
});
```
区别是：
```js
// 每次组件执行都会调用，只有第一次的结果会被采用
useState(createInitialTodos());

// React 只在初始化时调用（初始值计算开销较大时）
useState(createInitialTodos);
```
（函数组件每次渲染都会重新执行，而 state 初始化只发生在组件首次挂载时）
初始化函数应该是纯函数。开发环境开启严格模式时，React 可能调用它两次来检查是否存在副作用

- [ ] ==[0] [P0] **React 如何判断 state 更新是否可以跳过？**==
React 使用 `Object.is` 比较新旧状态：

```js
setCount(count);
```

如果新状态与当前状态相同，React通常会跳过对子组件和 DOM 的更新。这也是不能直接修改对象再传回原引用的原因。

- [ ] [0] [P0] **为什么 props 变化后，`useState(props.value)` 不会重新初始化？**
  `useState` 的**初始值**只在组件**首次挂载时**使用，后续渲染会读取已经保存的 state，不会再次采用新的初始值。

## 7. useEffect 与 useLayoutEffect

- [ ] ==[0] [P0] **`useEffect` 是什么？有什么作用？**==
  `useEffect` 是 React 中用于处理“副作用”的 Hook。
  所谓副作用，就是组件渲染之外、需要与外部系统交互的操作，例如：
  - 请求接口
  - 设置定时器
  - 监听浏览器事件
  - 操作 DOM
  - 建立 WebSocket 连接
  - 与第三方组件同步状态
  如果只是根据 props 和 state 计算展示数据，通常不需要 Effect，直接在渲染时计算即可。

- [ ] ==[0] [P1] **什么是`useLayoutEffect` ？和`useEffect` 有什么区别？**==
  `useLayoutEffect` 是 React 中用于执行“**布局副作用**”的 Hook。
  它的用法和 `useEffect` 基本相同，但执行时机不同：
   `useLayoutEffect` 在 DOM 提交后、浏览器绘制前同步执行，会**阻塞**浏览器绘制；`useEffect` 通常在绘制后执行，不阻塞浏览器绘制。
   ![[截屏2026-09-16 15.09.25.png|311]]
  它适合读取 DOM 尺寸、调整元素位置，以及避免页面在绘制后发生视觉闪烁。只有测量布局并需要在绘制前同步修正时才使用 `useLayoutEffect`，普通副作用优先使用 `useEffect`。

- [ ] ==[0] [P0] **`useEffect` 基本写法？**==
  ![[截屏2026-09-16 15.12.53.png|402]]

- [ ] ==[0] [P0] **依赖数组的三种写法分别表示什么？**==
  不传依赖数组：每次渲染完成后都执行；
  传空数组：挂载后执行一次，并在卸载时清理；
  传 `[a, b]`：挂载后执行一次，之后当依赖变化时先清理旧 Effect，再建立新 Effect。
  依赖比较使用 `Object.is`。

- [ ] ==[0] [P0] **Effect 的清理函数什么时候执行？**==
  Effect 的清理函数主要在两种情况下执行：
  1. 组件从页面中**卸载**时执行。
  2. 依赖项变化、Effect 即将重新执行时，React 会先执行上一次 Effect 的清理函数，再使用新的依赖值执行 Effect。
  清理逻辑应该与副作用的建立过程**对称**，例如注册事件对应移除事件、创建定时器对应清除定时器、建立连接对应断开连接。
  在开发环境的 StrictMode 下，React 还会额外执行一次“建立 → 清理 → 再建立”，用于检查清理逻辑。

- [ ] ==[0] [P0] **为什么 Effect 会出现无限循环？**==
  当 Effect 直接或间接**更新了 state**，而这次更新触发重新渲染，并使 Effect 的某个依赖发生变化时，Effect 就会再次执行，从而可能形成无限循环。
  每次渲染都会重新创建的对象、数组或函数，可能导致依赖持续变化。
   排查时应先确认是否真的需要 Effect；如需使用，应调整代码结构，移除不必要的对象或函数依赖，而不是直接遗漏 Effect 实际使用的依赖项。

- [ ] [0] [P0] **为什么不能为了“只执行一次”而忽略依赖？**
  Effect 使用了响应式值却不声明依赖，会捕获**首次渲染**的旧值，产生**陈旧闭包**和难以发现的同步问题。
  应通过拆分 Effect、函数式更新、把常量移出组件或重新设计同步逻辑解决。

- [ ] [0] [P1] **开发环境中 Effect 为什么可能执行两次？**
  在 **Strict Mode** 下，React 会在**开发环境**额外执行一次建立与清理，用来暴露缺少清理或不可重复执行的副作用。
  这不是生产环境重复挂载的业务语义，不应通过全局标记掩盖，而应让 Effect 的清理逻辑完整。

- [ ] [0] [P1] **Effect 会在服务端执行吗？**
  不会。Effect 只在客户端提交后运行，服务端渲染只负责生成初始输出。
  因此首屏必须存在的数据不应只依赖 Effect 获取；SSR 项目通常使用框架的数据加载能力，并保证服务端输出与客户端首次渲染一致。

- [ ] [0] [P1] **一个 Effect 应该同时处理多个同步过程吗？**
  通常不应该。每个 Effect 应描述一个可以独立建立和清理的**同步**过程。
  如果房间订阅和埋点上报具有不同触发条件，应拆成两个 Effect；这样依赖更准确，也不会因一个过程变化而错误地重启另一个过程。

- [ ] [0] [P0] **事件处理函数和 Effect 应该如何选择？**
  由某次明确**用户操作**引起的逻辑，例如提交表单、购买商品或发送请求，通常放在事件处理函数中。
  只要组件正在页面上，就需要与某个外部系统保持同步的逻辑，例如订阅房间、监听浏览器事件或同步第三方组件，才适合放在 Effect 中。
  判断关键是“由哪次交互触发”，还是“由组件当前是否存在及其响应式数据决定”。

- [ ] [0] [P0] **为什么不建议直接把 Effect 回调写成 `async`？**
  **Effect 回调只能返回清理函数或不返回内容**，而 `async` 函数一定返回 Promise，**React 不会把这个 Promise 当成清理函数等待**。
  可以在 Effect 内定义并调用异步函数，同时在清理阶段使用 `AbortController` 或忽略标记处理取消和竞态；不要让旧请求结果覆盖新状态。

## 8. useRef

- [ ] ==[0] [P0] **介绍一下`useRef` ？**==
`useRef` 是 React 提供的 Hook，用来**保存**一个在**多次渲染之间**保持不变的**引用**。修改它不会触发组件重新渲染。
基本语法：
```js
const ref = useRef(initialValue)
```
它返回一个**对象**：
```
{
  current: initialValue
}
```
后续主要通过：
```
ref.current
```
来读写这个值。

- [ ] ==[0] [P0] **`useRef` 有哪些常见用途？**==
  1. 获取并操作 DOM 节点。
  这是 `useRef` 最经典的场景。
```jsx
import { useRef } from 'react'

function App() {
  const inputRef = useRef(null)

  const handleClick = () => {
    inputRef.current.focus()
  }

  return (
    <>
      <input ref={inputRef} />
      <button onClick={handleClick}>
        聚焦输入框
      </button>
    </>
  )
}
```
  2. 保存不影响页面渲染的数据，例如定时器 ID。
```jsx
function App() {
  const timerRef = useRef(null)

  const start = () => {
    timerRef.current = setInterval(() => {
      console.log('running')
    }, 1000)
  }

  const stop = () => {
    clearInterval(timerRef.current)
  }

  return (
    <>
      <button onClick={start}>开始</button>
      <button onClick={stop}>停止</button>
    </>
  )
}
```
  1. 保存上一次的值。
  2. 在确实不需要触发重新渲染时，让异步回调读取最新值。
  ref 对象在多次渲染间保持稳定，修改 `ref.current` 不会触发重新渲染。
  不要用 ref 掩盖本应声明的 Effect 依赖；支持 `useEffectEvent` 的项目可以用它分离 Effect 中的非响应式逻辑。

- [ ] ==[0] [P0] **`useRef` 和 `useState` 应该如何选择？**==
  数据变化后需要更新界面就用 state；**只需要跨渲染保存、但不影响 UI 的值**用 ref。
  把界面依赖的数据放进 ref 会让页面无法随变化重新渲染。

- [ ] [0] [P1] **为什么不应在渲染过程中随意读写 `ref.current`？**
  `ref.current` 是可变数据，修改它不会触发重新渲染。
  React 希望 render 保持纯粹，相同的 props 和 state 应该得到一致的渲染结果。
  如果在 render 中随意读写 `ref.current`，可能引入副作用，在并发渲染、重复渲染或中断渲染时造成不一致。
  因此 ref 通常应该在事件处理函数或 Effect 中读写；如果某个数据会影响 UI 展示，应该使用 state。
  你重点记住这两个原因就够了：
  1. **ref 修改不会触发重新渲染**
  2. **render 阶段不应该产生副作用**

## 9. memo、useMemo 与 useCallback

- [ ] ==[0] [P0] **`memo`、`useMemo`、`useCallback` 分别缓存什么？**==
  `memo`、`useMemo`、`useCallback` 都用于**减少不必要的渲染或计算**，但缓存对象不同。
  ![[截屏2026-09-11 11.27.20.png]]
  它们都是**性能优化**手段，不应被当作修复业务正确性的工具。

- [ ] ==[0] [P0] **memo的使用**==
```jsx
import { useState, memo } from 'react'

const Child = memo(function Child({ name }) {
  console.log('Child render')

  return <div>你好，{name}</div>
})

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <button onClick={() => setCount(count + 1)}>
        count: {count}
      </button>

      <Child name="Tom" />
    </>
  )
}
```

- [ ] ==[0] [P0] **`useMemo` 主要用途？**==
  1. 缓存可感知的昂贵计算。
```js
const result = useMemo(() => {
  return expensiveCalculation(data);
}, [data]);
```
  1. 保持对象或数组引用稳定。
```js
const user = useMemo(() => {
  return {
    name,
    age
  };
}, [name, age]);

return <UserInfo user={user} />;
```
  简单计算无需使用，缓存本身也有比较、内存和代码复杂度成本。

- [ ] ==[0] [P0] **`useCallback` 的使用？**==
```jsx
import { memo, useCallback, useState } from 'react'

const Child = memo(function Child({ onClick }) {
  console.log('Child render')

  return (
    <button onClick={onClick}>
      子组件按钮
    </button>
  )
})

export default function App() {
  const [count, setCount] = useState(0)

  const handleClick = useCallback(() => {
    console.log('clicked')
  }, [])

  return (
    <>
      <button onClick={() => setCount(count + 1)}>
        count: {count}
      </button>

      <Child onClick={handleClick} />
    </>
  )
}
```

- [ ] [0] [P1] **`useMemo` 和 `useCallback` 为什么也可能产生陈旧闭包？**
  它们创建的计算函数或回调会捕获对应那次渲染的 props、state 和局部变量。
  如果漏写响应式依赖，React 可能继续复用旧结果或旧函数，使其中读取的数据停留在旧渲染；
  应修正依赖或调整代码结构，而不是把空依赖数组当成“永久缓存”。

- [ ] [0] [P0] **什么情况下使用 `memo` 才可能有收益？**
  应该同时满足：
- 组件重新渲染比较频繁；
- 经常收到相同 props；
- 组件渲染成本确实较高；
- 经过 Profiler 或实际交互验证存在收益。

- [ ] [0] [P0] **`memo` 为什么有时无效？**
  默认 props 比较基于浅层的 `Object.is`。
  父组件每次渲染都传入新的对象、数组或函数引用时，即使内容相同也会被认为 props 变化。
  组件自己 state 或读取的 Context 变化时，`memo` 也不能阻止其重新渲染。

- [ ] ==[0] [P0] **`useCallback` 适合哪些场景？**==
  `useCallback` 用于缓存函数引用。
  常用于把回调传给 `memo` 子组件，或让函数作为其他 Hook 的稳定依赖。
  如果没有依赖引用稳定性的消费者，只包一层 `useCallback` 通常没有收益。

- [ ] [0] [P1] **自定义比较函数有哪些风险？**
  比较函数本身可能比重新渲染更慢；遗漏函数 props 的比较还可能让回调一直捕获旧 props 和 state。
  应先用 Profiler 测量，并确保比较所有影响输出和行为的 props。

- [ ] [0] [P1] **为什么说“一个总是新建的值”会破坏记忆化？**
  浅比较关注引用。
  只要某个 props 每次都是新对象或新函数，整个 `memo` 比较就无法命中。

## 10. Context、useReducer、Zustand 与服务器状态

- [ ] ==[0] [P0] **三者是什么关系？**==
  在 React 中，可以先这样理解三者的关系：
  - `Context`：解决“状态怎么传到很深的组件”
  - `useReducer`：解决“复杂状态怎么组织和更新”
  - `Context + useReducer`：组成一种轻量级的跨组件状态管理方案

- [ ] ==[0] [P0] **Context 解决了什么问题？**==
 Context 可以把数据直接提供给整棵子树，
 适合存放：
- 当前登录用户
- 主题和语言
- 权限信息
- 路由相关数据
- 某个业务模块内大量组件共享的状态
它是依赖注入和数据传递机制，不等于完整的全局状态管理方案。

- [ ] [0] [P0] **`useContext` 如何查找并订阅 Context？**
  `useContext(SomeContext)` 会读取组件上方距离最近的对应 Provider 的值；如果上方没有 Provider，则返回创建 Context 时提供的默认值。
  它会订阅该 Context，Provider 的值变化时，读取它的组件会重新渲染。Provider 必须位于调用组件的上方，在同一个组件返回的 JSX 中临时包一层 Provider，不能影响该组件已经执行的 `useContext`。

- [ ] [0] [P1] **为什么 `memo` 不能阻止组件响应 Context 更新？**
  `memo` 只比较父组件传入的 props，而 Context 是组件直接订阅的另一种输入。
  即使 props 没变，只要组件读取的 Context 值发生变化，它仍需要重新渲染；可以拆分 Context、缩小读取范围，或把读取 Context 的外层组件与接收普通 props 的记忆化子组件分开。

- [ ] ==[0] [P0] **Context 为什么可能造成大范围重新渲染？**==
  当 Provider 的 `value` 发生变化时，**读取**该 Context 的组件会重新渲染。
  如果每次都创建新的**对象** value，或者把大量**高频变化**数据放进同一个 Context，更新范围会变大。

- [ ] [0] [P1] **如何优化 Context？**
  按变化频率和职责拆分 Context，把 state 与 dispatch 分开，保持 Provider value 的必要稳定性，并缩小 Provider 范围。
  对高频、细粒度订阅场景，可以选择支持 selector 的外部 store。

- [ ] ==[0] [P1] **什么是useReducer？**==
`useReducer` 是另一种管理组件状态的方式。
基本形式：
```js
const [state, dispatch] = useReducer(reducer, initialState);
```
其中：
- `state`：当前状态
- `dispatch`：发送一个动作
- `reducer`：根据旧状态和动作计算新状态
- `initialState`：初始状态
例如计数器：
```js
import { useReducer } from 'react';

const initialState = {
  count: 0,
};

function reducer(state, action) {
  switch (action.type) {
    case 'increment':
      return {
        ...state,
        count: state.count + 1,
      };

    case 'decrement':
      return {
        ...state,
        count: state.count - 1,
      };

    case 'reset':
      return initialState;

    default:
      throw new Error(`未知 action：${action.type}`);
  }
}

export default function Counter() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <>
      <p>{state.count}</p>

      <button onClick={() => dispatch({ type: 'increment' })}>
        +1
      </button>

      <button onClick={() => dispatch({ type: 'decrement' })}>
        -1
      </button>

      <button onClick={() => dispatch({ type: 'reset' })}>
        重置
      </button>
    </>
  );
}
```
它的运行过程是：
```
用户点击按钮
    ↓
dispatch(action)
    ↓
reducer(当前状态, action)
    ↓
返回新状态
    ↓
组件重新渲染
```
Reducer 应当是**纯函数**：
```
function reducer(state, action) {
  return nextState;
}
```
不要在 reducer 中：
- 发送网络请求
- 操作 DOM
- 设置定时器
- 修改外部变量
- 直接修改原状态

- [ ] ==[0] [P0] **`useReducer` 适合什么场景？**==
  当状态结构复杂、多个更新操作相关，或希望集中描述“发生了什么”和“如何更新”时适合使用。
  reducer 应保持纯函数，根据当前 state 和 action 返回新 state，不直接修改旧 state。

- [ ] [0] [P0] **`useState` 和 `useReducer` 如何选择？**
  简单、独立状态优先 `useState`；
  状态转换多、字段相关或更新规则复杂时，`useReducer` 更利于集中维护和测试。
  两者都属于组件本地状态，不意味着使用 reducer 就自动成为全局状态。

- [ ] [0] [P1] **`useReducer` 如何进行惰性初始化？`dispatch` 的引用稳定吗？**
  可以传入第三个 `init` 参数，让 React 在首次挂载时根据 `initialArg` 计算初始状态，适合复用重置逻辑或避免每次渲染都执行昂贵初始化。
  同一个组件实例中的 `dispatch` 引用是稳定的；reducer 和初始化函数都必须保持纯粹，开发环境 Strict Mode 可能额外调用它们检查副作用。

- [ ] [0] [P1] **前端状态通常可以分为哪些类型？**
  常见有局部 UI 状态、跨组件客户端状态、URL 状态、表单状态和服务器状态。
  不同状态应使用合适工具：例如筛选条件可进 URL，请求数据可交给请求缓存层，不必把所有数据都塞进单一全局 store。

- [ ] [0] [P1] **什么情况下需要外部状态管理库？**
  当大量远距离组件共享高频状态、需要细粒度订阅、复杂调试能力、跨页面持久化或组件外访问时可以考虑。
  应先判断状态能否局部化、提升或通过组合解决，再根据团队和业务选择方案。

### Zustand

- [ ] ==[0] [P0] **Zustand 是什么？解决了什么问题？**==
  Zustand 是轻量级的客户端状态管理库，通过 store 保存状态和更新方法，组件使用 Hook 读取或修改 store。
  它适合管理跨组件共享的客户端状态，并提供细粒度订阅、组件外访问、持久化和调试工具等能力，通常不需要在根组件额外包 Provider。

- [ ] ==[0] [P0] **Zustand 与 `Context + useReducer` 有什么区别？**==
  `Context + useReducer` 使用 React 内置能力完成状态更新和跨层传递，适合范围明确、更新频率不高的子树状态；Zustand 把状态放进 React 组件树之外的 store，并允许组件通过 selector 订阅需要的部分。
  当共享范围大、更新频繁、需要组件外访问或精细控制重新渲染时，Zustand 通常更方便；简单场景无需为了使用状态库而引入 Zustand。

- [ ] ==[0] [P0] **Zustand 的基本使用方式是什么？**==
```js
import { create } from 'zustand';

export const useCounterStore = create(set => ({
  count: 0,
  increment: () => set(state => ({ count: state.count + 1 }))
}));

function Counter() {
  const count = useCounterStore(state => state.count);
  const increment = useCounterStore(state => state.increment);

  return <button onClick={increment}>{count}</button>;
}
```
  `create` 创建 store，`set` 更新状态；组件调用 store Hook，并通过 selector 选择自己需要的数据或方法。

- [ ] [0] [P1] **Zustand 的 selector 有什么作用？**
  selector 接收完整 store 并返回组件真正需要的部分，例如 `useStore(state => state.count)`。
  组件订阅的是 selector 的结果；无关状态变化且选择结果没有变化时，组件可以跳过这次 store 更新带来的重新渲染，因此应避免无条件选择整个 store。

- [ ] [0] [P1] **Zustand 一次选择多个值时要注意什么？**
  如果 selector 每次都返回新的对象或数组，默认引用比较会认为结果发生变化，可能造成额外重新渲染。
  可以分别订阅多个原始值，或在确有需要时使用合适的浅比较方案；不要为了形式整齐就始终返回新对象。

- [ ] [0] [P1] **Zustand 中应该把状态和 action 放在一起吗？**
  常见做法是在 store 中同时声明状态和修改它的方法，使更新入口集中，例如 `cartItems` 与 `addItem`。
  复杂项目可以按业务切分多个 store 或 slice，但要保持边界清晰，避免形成一个包含所有业务数据的巨型 store。

- [ ] [0] [P1] **Zustand 持久化应该注意什么？**
  `persist` 中间件可以把指定状态保存到 `localStorage` 等存储，但应只持久化确实需要跨刷新保留的数据。
  敏感信息、短期状态和可由服务器重新获取的数据通常不应直接持久化；还要考虑旧版本数据迁移、初始化水合以及服务端渲染时浏览器存储不可用的问题。

### TanStack Query 与服务器状态

- [ ] ==[0] [P0] **什么是客户端状态和服务器状态？**==
  客户端状态由当前前端会话拥有，例如弹窗是否打开、当前标签页和未提交的筛选条件；服务器状态由后端拥有，浏览器拿到的只是某个时刻的副本，例如用户、订单和商品库存。
  服务器状态可能被其他客户端修改，会过期并需要重新同步，因此它除了保存数据，还要处理加载、错误、缓存、失效和重新请求。

- [ ] ==[0] [P0] **TanStack Query 是什么？解决了什么问题？**==
  TanStack Query 是异步数据和服务器状态管理库，负责围绕请求处理缓存、请求状态、重复请求协调、过期判断、后台重新获取、重试和失效等问题。
  它不替代 `fetch` 或 Axios：请求函数负责通信，TanStack Query 负责管理这次请求产生的数据及其生命周期。

- [ ] ==[0] [P0] **TanStack Query 的基本使用方式是什么？**==
```js
import {
  QueryClient,
  QueryClientProvider,
  useQuery
} from '@tanstack/react-query';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TodoList />
    </QueryClientProvider>
  );
}

function TodoList() {
  const { data, isPending, error } = useQuery({
    queryKey: ['todos'],
    queryFn: () => fetch('/api/todos').then(response => {
      if (!response.ok) throw new Error('请求失败');
      return response.json();
    })
  });

  if (isPending) return <p>加载中...</p>;
  if (error) return <p>{error.message}</p>;

  return data.map(todo => <div key={todo.id}>{todo.title}</div>);
}
```
  `QueryClientProvider` 提供查询客户端；`useQuery` 用 `queryKey` 标识缓存，用 `queryFn` 获取数据，并返回数据及请求状态。

- [ ] ==[0] [P0] **`queryKey` 有什么作用？应该如何设计？**==
  `queryKey` 是查询数据的缓存身份，TanStack Query 根据它查找、共享、更新和失效缓存。
  所有影响请求结果的参数都应进入 key，并保持可序列化和含义稳定，例如 `['todos', { status, page }]`；列表和详情应使用可预测的层级结构，方便按前缀批量失效。

- [ ] ==[0] [P1] **`staleTime` 和 `gcTime` 有什么区别？**==
  `staleTime` 表示数据在多长时间内仍被认为新鲜；新鲜期间通常不因挂载、窗口重新聚焦等时机自动重新请求。
  `gcTime` 表示查询没有活跃订阅者后，其缓存最多保留多久再被垃圾回收。前者控制“多久需要重新验证”，后者控制“无人使用后缓存留多久”。

- [ ] [0] [P1] **`isPending`、`isFetching` 和 `isLoading` 有什么区别？**
  `isPending` 表示当前还没有成功数据；`isFetching` 表示查询函数正在运行，包括首次请求和已有数据时的后台刷新。
  `isLoading` 表示首次查询正在实际请求，可理解为 `isPending && isFetching`。展示首次骨架屏通常看 `isPending` 或 `isLoading`，展示后台刷新提示看 `isFetching`。

- [ ] ==[0] [P0] **`useQuery` 和 `useMutation` 分别用于什么场景？**==
  `useQuery` 用于按 key 读取并缓存服务器数据，适合 GET 式的查询；`useMutation` 用于新增、修改、删除或触发服务器操作。
  mutation 成功后通常更新对应缓存，或者把相关 query 标记为失效，使界面重新获取服务器的最新结果。

- [ ] [0] [P1] **为什么 mutation 成功后经常调用 `invalidateQueries`？**
  写操作可能让已有查询缓存变旧，例如新增待办后，原来的 `['todos']` 列表已经不再可信。
  `invalidateQueries` 会把匹配查询标记为失效，活跃查询通常会在后台重新获取；它表达的是“这份缓存需要重新验证”，不等于直接删除所有缓存。

- [ ] [0] [P1] **什么是乐观更新？失败后如何处理？**
  乐观更新是在服务器响应前先修改本地缓存，让交互立即显示成功结果。
  mutation 开始前应取消相关查询并保存旧缓存，失败时用旧值回滚，结束后再使查询失效并与服务器结果对齐；不容易可靠回滚的操作更适合等待服务器确认。

- [ ] [0] [P1] **TanStack Query 会自动避免所有重复请求吗？**
  不会。相同 `queryKey` 的并发查询通常可以共享进行中的请求和缓存，但错误的 key、不同参数、查询被认为过期、组件重新挂载或窗口重新聚焦都可能触发请求。
  排查时应检查 queryKey、`staleTime`、失效操作和重新获取配置，而不是简单认为出现多次网络请求就是缺陷。

### Zustand 与 TanStack Query 的选择

- [ ] ==[0] [P0] **Zustand 和 TanStack Query 有什么区别？**==
  Zustand 主要解决客户端状态的存储、修改和组件订阅；TanStack Query 主要解决服务器状态的请求、缓存、同步和失效。
  判断标准不是“是否全局共享”，而是谁拥有这份数据：前端拥有的数据适合 Zustand，后端拥有且可能过期的数据适合 TanStack Query。

- [ ] ==[0] [P1] **为什么通常不把接口数据再复制到 Zustand？**==
  TanStack Query 已经把接口结果保存在 query cache 中，再复制到 Zustand 会形成两份状态源，需要额外处理更新、失效和一致性。
  通常让服务器数据留在 Query 缓存，只把选中 ID、筛选条件和弹窗状态等客户端数据放到 Zustand；只有经过明确权衡的离线编辑草稿等场景才考虑复制或脱离服务器缓存管理。

- [ ] [0] [P1] **Zustand 和 TanStack Query 如何配合？**
  Zustand 可以保存 `selectedProductId`、排序方式或面板开关，TanStack Query 根据这些值组成 `queryKey` 并请求商品详情或列表。
  这种划分让 Zustand 表达用户交互意图，让 TanStack Query 负责服务器数据的生命周期，两边都保持单一数据源。

重点结论：

- Context 负责跨组件树传值，`useReducer` 负责集中组织状态转换。
- Zustand 适合跨组件客户端状态，selector 用于细粒度订阅。
- TanStack Query 适合服务器状态，核心是 queryKey、缓存、新鲜度和失效。
- 不要默认把 Query 缓存复制进 Zustand，两者应按状态所有权分工。

## 11. key、协调与状态保留

- [ ] ==[0] [P0] **列表渲染为什么需要 `key`？**==
  `key` 帮助 React 在同级列表中识别元素身份，从而在插入、删除和排序时正确复用节点与组件状态。
  key 应在当前兄弟列表中稳定且唯一，通常使用业务数据 ID。

- [ ] ==[0] [P0] **为什么不建议用数组下标作为 key？**==
  当列表发生插入、删除或排序时，下标对应的数据会变化，React 可能把旧组件状态和 DOM 错配给新数据。
  只有列表完全静态、不会重排且没有稳定 ID 时，下标才是可接受的退路。

- [ ] [0] [P0] **为什么不能在渲染时用随机数生成 key？**
  随机 key 每次渲染都不同，React 会认为旧组件被删除、新组件被创建，导致状态丢失、输入焦点变化和额外性能开销。

- [ ] ==[0] [P0] **React 如何决定保留还是重置组件 state？**==
  state 与组件在渲染树中的位置和身份关联。相同位置、相同组件类型和相同 key 通常会保留 state；类型或 key 改变会重建子树并重置 state。

- [ ] [0] [P1] **什么是协调（Reconciliation）？**
  协调是 React 根据前后元素树判断哪些部分可以复用、哪些需要更新或重建的过程。
  同层比较中，元素类型和 key 是识别身份的重要线索。

- [ ] [0] [P1] **如何主动重置一个组件的状态？**
  可以改变组件的 `key`，让 React 把它视为一个新实例；表单切换用户、重新开始游戏等场景很常见。
  不要为了重置而在 Effect 中手动同步一堆内部 state，改变身份通常更直接。

重点结论：

- state 与渲染树位置、组件类型和 key 关联。
- 不稳定 key 会造成状态错位、重复挂载和性能问题。

## 12. 表单与受控组件

- [ ] ==[0] [P0] **受控表单和非受控表单有什么区别？**==
  受控表单由 React state 作为当前值的单一数据源，通过 `value` 和 `onChange` 同步；非受控表单由 DOM 保存当前值，通常通过 ref 或提交事件读取。
  受控方式便于实时校验和联动，非受控方式代码更少、适合简单表单或文件输入。

- [ ] [0] [P0] **为什么输入框有 `value` 却无法编辑？**
  传入 `value` 后输入框成为受控组件，如果没有在 `onChange` 中同步更新 state，React 每次渲染都会把 DOM 值恢复为原值。
  如果只想给初始值，应使用 `defaultValue`。

- [ ] [0] [P1] **为什么要避免输入框在受控与非受控之间切换？**
  例如初始 `value` 为 `undefined`，后来又变成字符串，会让输入框控制权发生变化并产生警告和不可预测行为。
  文本输入的受控 state 通常初始化为空字符串。

- [ ] [0] [P1] **大型表单如何减少维护成本？**
  可以拆分字段组件、集中校验规则、使用 reducer 或成熟表单库，并避免每次输入都更新无关的大组件树。
  服务端提交还要考虑异步状态、重复提交、错误映射和乐观更新。

- [ ] [0] [P1] **表单校验应该存结果还是计算结果？**
  能根据当前字段值同步计算出的错误通常不需要额外 state，渲染时计算即可。
  异步校验、用户是否触碰字段、提交状态等随时间变化的信息可以作为 state。

## 13. 异步渲染、Suspense 与并发能力

- [ ] ==[0] [P0] **`lazy` 和 `Suspense` 如何实现组件懒加载？**==
  `lazy(() => import('./Page'))` 会在首次需要渲染组件时加载模块，外层 `Suspense` 在等待期间展示 `fallback`。
  常用于路由或大型功能模块的代码分割，并应配合错误处理和合理的加载边界。

- [ ] [0] [P1] **Suspense 是不是任意 Effect 请求的通用 loading 开关？**
  不是。Suspense 只能感知与它集成的数据源或会挂起的资源；普通 `useEffect` 请求不会自动触发边界。
  实际数据加载通常依赖支持 Suspense 的框架、缓存库或对应资源 API。

- [ ] ==[0] [P1] **`useTransition` 解决什么问题？**==
  它把某些状态更新标记为非紧急，让输入、点击等紧急更新优先响应，并提供 `isPending` 表达等待状态。
  Transition 适合切换大列表、标签页或路由内容，不适合控制文本输入框本身的值。

- [ ] [0] [P1] **`useTransition` 和 `useDeferredValue` 应该如何选择？**
  能直接控制某次状态更新时，使用 `useTransition` 把这次更新标记为非紧急，并通过 `isPending` 展示等待状态。
  如果只能拿到一个已经变化的值，无法控制它的更新来源，可以使用 `useDeferredValue` 得到延迟版本，让依赖它的较慢界面稍后更新。两者都不会减少网络请求次数，也不是固定延时的防抖。

- [ ] [0] [P1] **`useDeferredValue` 和防抖有什么区别？**
  `useDeferredValue` 延后非关键部分的渲染，让高优先级界面先更新，延迟时间由 React 调度而不是固定毫秒数。
  防抖按时间减少函数调用，常影响请求发送次数；两者解决的问题不同，可以组合使用。

- [ ] [0] [P1] **并发渲染是否等于多线程渲染？**
  不等于。它描述 React 可以对渲染工作进行优先级调度、暂停、放弃和重新开始，不代表组件代码自动在多个 JavaScript 线程并行执行。

- [ ] [0] [P1] **Suspense 边界应该如何划分？**
  边界应围绕用户能理解的加载单元设置，避免一个小模块挂起导致整页退回大面积 loading，也避免切得过碎造成界面频繁闪烁。
  已显示内容在更新中再次挂起时，可结合 Transition 保留旧内容并展示待处理状态。

- [ ] ==[0] [P1] **CSR、SSR 和水合分别是什么？**==
  CSR 主要在浏览器运行 JavaScript 后生成界面；SSR 先在服务端输出 HTML，改善首屏内容和可抓取性；水合是在浏览器端把 React 逻辑和事件接到已有服务端 HTML 上，使页面可交互。
  SSR 不等于页面已经完成交互，仍要考虑客户端资源下载、执行和水合成本。

- [ ] [0] [P1] **水合不一致常见原因有哪些？**
  服务端和客户端首次渲染结果不同会造成水合警告，例如渲染中使用当前时间、随机数、浏览器专属数据，或服务端与客户端拿到不同初始数据。
  应保证首次输出确定一致，把客户端专属逻辑放到合适阶段，并优先使用框架提供的数据和水合方案。

重点结论：

- `lazy` 负责延迟加载组件代码，`Suspense` 负责等待时的界面边界。
- Transition 和 deferred value 用于区分紧急与非紧急更新。
- 并发能力是可调度渲染，不等于 JavaScript 多线程。

## 14. 组件复用与常见设计模式

- [ ] [0] [P1] **组合和继承应该如何选择？**
  React 通常优先使用组件组合，通过 props、`children` 和专用插槽组合能力。
  继承组件类很少是必要的，共享逻辑更适合普通函数、自定义 Hook 或组合组件。

- [ ] [0] [P1] **什么是高阶组件（HOC）？**
  高阶组件是接收组件并返回增强组件的函数，常用于旧代码中的权限、订阅或横切逻辑复用。
  需要注意 props 透传、静态属性、ref、显示名称和多层嵌套问题，函数组件中新逻辑通常优先自定义 Hook。

- [ ] [0] [P1] **什么是 Render Props？**
  Render Props 是通过函数类型的 prop 把状态或行为交给调用方决定如何渲染。
  它灵活但容易形成嵌套，自定义 Hook 往往能用更平坦的结构复用相同逻辑。

- [ ] [0] [P1] **什么是复合组件（Compound Components）？**
  复合组件由一组协作子组件组成，例如 `Tabs`、`Tabs.List`、`Tabs.Panel`，共同提供灵活且语义清晰的 API。
  内部常通过 Context 共享状态，但要设计好受控能力、可访问性和组件约束。

- [ ] [0] [P1] **展示组件和容器组件有什么区别？**
  展示组件更关注 UI 和 props，容器组件更关注数据获取、状态与业务编排。
  这不是强制规则，但适当分离有助于复用、测试和控制重新渲染范围。

- [ ] [0] [P1] **自定义 Hook、普通工具函数和组件分别复用什么？**
  自定义 Hook 复用带有 Hook 的状态逻辑，普通函数复用纯计算，组件复用 UI 结构和交互。
  不需要 Hook 的逻辑不要强行写成 Hook，不产生 UI 的逻辑也不必写成组件。

- [ ] [0] [P1] **Portal 适合什么场景？**
  Portal 可以把子节点渲染到组件 DOM 层级之外的目标节点，常用于模态框、浮层和提示信息，以避开容器的裁剪或层叠上下文。
  Portal 只改变 DOM 放置位置，组件仍属于原 React 树，Context 和 React 事件传播仍按 React 树关系工作。

## 15. 类组件、生命周期与错误边界

- [ ] ==[0] [P1] **类组件生命周期可以分为哪些阶段？**==
  常分为挂载、更新和卸载。
  高频方法包括 `componentDidMount`、`componentDidUpdate`、`componentWillUnmount`，分别处理挂载后、更新后和卸载前的逻辑。

- [ ] [0] [P1] **Hooks 和类组件生命周期能一一对应吗？**
  不能完全一一对应。Effect 更适合按“一个独立同步过程”组织建立与清理，而不是机械模拟挂载、更新和卸载三个生命周期。
  函数组件每次渲染的闭包模型也与类实例读取可变 `this.state` 不同。

- [ ] [0] [P1] **`PureComponent` 和 `memo` 有什么关系？**
  两者都通过浅比较尝试跳过不必要渲染：`PureComponent` 用于类组件并比较 props 与 state，`memo` 用于函数组件并比较 props。
  浅比较要求状态和属性遵循不可变更新。

- [ ] ==[0] [P1] **错误边界是什么？能捕获哪些错误？**==
  错误边界是捕获后代组件渲染、生命周期和构造过程错误并展示降级 UI 的组件。
  它不能捕获自身错误、普通事件处理函数错误、任意异步回调错误和服务端渲染中的所有错误；这些场景要分别处理。

- [ ] [0] [P1] **如何实现错误边界？**
  传统方式是类组件实现 `static getDerivedStateFromError` 和可选的 `componentDidCatch`。
  工程中也可以使用框架路由提供的错误边界或成熟封装，并把错误上报到监控系统。

- [ ] [0] [P1] **Strict Mode 有什么作用？**
  Strict Mode 只在开发环境启用额外检查，例如重复调用部分纯函数逻辑、重新执行 Effect 和 ref 回调，帮助发现不纯渲染和缺少清理的问题。
  它本身不会在页面中渲染额外 DOM。

## 16. React 性能优化

- [ ] ==[0] [P0] **React 性能优化的基本思路是什么？**==
  先用 React DevTools Profiler、浏览器 Performance 和真实指标定位瓶颈，再减少不必要的更新、昂贵计算、网络资源和大体积代码。
  不要只凭感觉给所有组件加 memo。

- [ ] [0] [P0] **如何减少不必要的重新渲染？**
  让 state 尽量局部化，合理拆分组件，避免无意义的 Effect 连锁更新，稳定真正需要稳定的 props，并按职责拆分 Context。
  只有确认组件渲染昂贵且 props 经常不变时，再使用记忆化。

- [ ] [0] [P0] **长列表如何优化？**
  可以分页或无限加载，并使用虚拟列表只渲染视口附近元素；同时保证 key 稳定、行组件职责清晰。
  还要考虑动态高度、滚动定位、可访问性和过度扫描数据的成本。

- [ ] [0] [P1] **代码分割能解决什么问题？**
  它把非首屏模块拆成按需加载的资源，减少初始 JavaScript 下载、解析和执行成本。
  常以路由和大型功能为边界，使用动态 `import`、`lazy` 和 `Suspense` 实现。

- [ ] [0] [P1] **为什么避免用 Effect 派生 state 也属于性能优化？**
  渲染后 Effect 再更新派生 state，会造成一次多余提交，并增加数据不同步风险。
  能同步计算的值应直接在渲染中计算，昂贵时再评估 `useMemo`。

- [ ] [0] [P1] **如何判断一次优化是否有效？**
  对比优化前后的提交次数、渲染耗时、交互延迟、资源体积和用户指标，并在接近真实数据量的环境验证。
  局部微基准变快不代表完整交互一定变好。

重点结论：

- 先测量，再优化；重点关注真实交互和提交成本。
- 状态局部化、移除多余 Effect 和合理组件边界通常比盲目缓存更重要。
- 大列表用虚拟化，大模块用代码分割。

## 17. 现代 React 能力

- [ ] [0] [P1] **`use` API 的作用是什么？**
  `use` 可以在组件中读取 Promise 或 Context 等资源；读取未完成的 Promise 时会让组件挂起，由最近的 Suspense 边界展示等待界面。
  它不是普通 Hook，可以放在条件和循环中，但仍只能在组件或自定义 Hook 内调用，并且不能放进 `try/catch`。传入的 Promise 应来自稳定缓存或框架数据层，避免渲染时反复创建。

- [ ] [0] [P1] **Action 解决什么问题？**
  Action 用于组织带有异步提交和状态更新的操作，React 可以围绕它管理 pending、错误、表单重置和乐观更新等交互。
  在具体项目中通常与框架的服务端函数、表单能力和数据重新验证机制结合。

- [ ] [0] [P1] **`useActionState` 适合什么场景？**
  它把 Action 的返回结果保存为 state，并提供提交函数和 pending 状态，适合表单提交后的错误信息或结果展示。
  它不是通用请求缓存方案，列表查询等服务器状态仍应使用合适的数据层。

- [ ] [0] [P1] **`useActionState` 返回什么？它和 `useReducer` 有什么区别？**
  `useActionState` 返回当前 Action state、触发 Action 的 dispatch 函数和 `isPending`。
  `useReducer` 管理纯粹的 UI 状态转换，reducer 不能执行副作用；`useActionState` 面向带异步副作用的用户 Action，可以根据上一次 Action state 计算结果，并管理排队和 pending 状态。

- [ ] [0] [P1] **`useOptimistic` 解决什么问题？**
  它允许在异步操作完成前先展示预期结果，例如先把消息显示为“发送中”，成功后确认，失败后回退或提示。
  乐观更新必须设计失败处理、并发提交和服务端最终结果覆盖策略。

- [ ] [0] [P1] **`useOptimistic` 的乐观状态和真实状态是什么关系？**
  传给 `useOptimistic` 的值是真实来源，Action 进行期间可以临时计算并显示乐观状态；Action 结束后，界面会再次以真实来源为准。
  因此成功时仍要更新或重新验证真实数据，失败时要保留错误提示或恢复策略；复杂并发更新适合使用 reducer 形式，根据当前乐观状态和 action 计算下一步。

- [ ] [0] [P1] **`useEffectEvent` 解决什么问题？**
  它用于把 Effect 中“需要读取最新 props/state、但不应该触发重新同步”的非响应式逻辑提取为 Effect Event。
  Effect Event 只能从 Effect 或其他 Effect Event 中调用，不能传给其他组件，也不能用来隐藏真正的依赖；连接、订阅等响应式部分仍必须保留完整依赖。

- [ ] [0] [P1] **`useId` 适合什么场景？能用它生成列表 key 吗？**
  `useId` 用于生成可在服务端渲染和水合间保持一致的唯一 ID，常用于关联表单控件与标签、错误提示和可访问性属性。
  它不应生成列表 key；key 应来自业务数据，因为 key 表示数据和组件的稳定身份，而不是一次 Hook 调用生成的标识。

- [ ] [0] [P2] **`useSyncExternalStore` 解决什么问题？**
  它为外部 store 提供符合并发渲染要求的订阅方式，接收订阅函数和读取快照函数，并可提供服务端快照。
  普通业务通常通过 Zustand 等库间接使用它；实现状态库、订阅浏览器外部状态或封装外部数据源时才需要直接使用。

- [ ] [0] [P2] **`useFormStatus` 适合什么场景？**
  `useFormStatus` 是 React DOM Hook，让表单内部的子组件读取最近父级表单的提交状态，例如 `pending`、提交数据和提交方法。
  它必须在对应 `<form>` 的后代组件中读取，不能在渲染该 `<form>` 的同一个组件里指望读取到这次表单上下文。

- [ ] [0] [P2] **`useDebugValue` 和 `useInsertionEffect` 分别面向什么场景？**
  `useDebugValue` 用于为自定义 Hook 在 React DevTools 中显示调试标签；`useInsertionEffect` 主要供 CSS-in-JS 等库在 DOM 变更前插入样式。
  两者主要面向库作者，普通业务组件通常不需要直接使用。

- [ ] [0] [P2] **React Compiler 与手动记忆化是什么关系？**
  React Compiler 可以在构建阶段分析组件和 Hook，自动减少一部分不必要的重新计算和重新渲染。
  是否启用取决于项目工具链；即使使用编译器，仍要保持渲染纯粹、遵守 Hooks 规则，并以实际测量验证性能。

- [ ] [0] [P2] **`forwardRef` 在新旧 React 项目中如何看待？**
  传统项目通过 `forwardRef` 把父组件的 ref 转发给函数组件内部；在支持 ref 作为普通 prop 的新版本中，可以直接接收 ref。
  面试和维护旧项目时仍要会用 `forwardRef`，实际编码则应根据项目 React 版本和库兼容范围选择。

- [ ] [0] [P1] **服务端组件和客户端组件有什么区别？**
  服务端组件在服务端执行，可以直接接近数据源并减少发送到浏览器的 JavaScript；客户端组件用于 state、事件和浏览器 API 等交互能力。
  这是由支持它的框架提供的架构能力，不等同于传统 SSR，也不能只靠一个普通 React 单页项目自动获得。

## 18. 项目排查与面试表达

- [ ] ==[0] [P0] **页面重复请求常见原因有哪些？**==
  可能是 Effect 依赖不稳定、组件因 key 改变而重复挂载、多个组件各自请求、开发环境 Strict Mode 检查，或缺少缓存与请求去重。
  排查时先看网络发起栈、组件挂载日志和 Profiler，不要直接把依赖数组改为空。

- [ ] [0] [P0] **页面出现旧数据覆盖新数据，可能是什么问题？**
  常见原因是请求竞态：旧参数请求较晚返回，却覆盖了新参数结果。
  可以取消旧请求、忽略失效结果、给请求加版本标识，或使用能按查询键管理缓存和竞态的数据层。

- [ ] [0] [P0] **组件频繁重新渲染应该怎么排查？**
  使用 Profiler 查看更新来源和提交耗时，再检查父组件更新、Context value、对象函数 props、Effect 连锁更新以及状态是否放得过高。
  重新渲染本身并不一定是问题，只有产生可观测性能影响时才需要优化。

- [ ] [0] [P1] **列表输入框内容错位通常是什么原因？**
  常见原因是使用下标或不稳定值作为 key，列表插入、删除或排序后组件身份与业务数据不再对应。
  应使用稳定业务 ID，并确认 state 应属于行组件还是父级数据。

- [ ] [0] [P1] **项目中如何回答“你做过哪些 React 优化”？**
  使用“问题指标 → 定位工具 → 根因 → 方案 → 前后结果”的结构回答。
  例如通过 Profiler 发现筛选输入导致大列表重复计算，再通过状态下沉、虚拟列表或缓存昂贵计算降低交互延迟，并给出量化结果。

- [ ] [0] [P1] **如何回答一个 React 技术选型问题？**
  先说明业务约束和现有技术栈，再比较复杂度、性能、团队成本、生态与可维护性，最后说明选择和验证结果。
  不要只背“某库更快”，要说明为什么它适合当前状态类型和更新模式。

重点结论：

- 排查重复请求先找挂载、依赖、缓存和 Strict Mode 等真实原因。
- 排查渲染问题要看 Profiler 和实际耗时，不把“重新执行”直接等同于性能故障。
- 项目表达要有背景、证据、取舍和量化结果。

## 建议学习路线

第一轮只求理解：

1. JSX、组件和 props
2. state 与单向数据流
3. 事件和受控表单
4. 渲染、提交与批处理
5. `useState`
6. `useEffect`
7. `useRef`
8. key 与状态保留

第二轮重点掌握：

1. 自定义 Hook
2. `memo`、`useMemo`、`useCallback`
3. Context、`useReducer` 与 Zustand
4. 客户端状态、服务器状态与 TanStack Query
5. Effect 依赖、清理和请求竞态
6. Suspense、懒加载和 Transition
7. 状态分类与性能排查
8. 错误边界与 Strict Mode

第三轮结合项目表达：

1. 手写一个带清理逻辑的自定义 Hook
2. 实现受控表单和复杂 reducer
3. 分析一次重复渲染或重复请求
4. 用 Profiler 定位并验证一次性能优化
5. 准备状态管理、组件设计和数据请求的技术选型理由
6. 每个高频题准备一个代码例子和一个项目场景
