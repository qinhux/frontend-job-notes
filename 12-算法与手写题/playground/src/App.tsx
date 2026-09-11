import { useState } from "react";
import { CssPlayground } from "./playgrounds/CssPlayground";
import { ReactPlayground } from "./playgrounds/ReactPlayground";

const exercises = [
  ["JavaScript", "debounce", "防抖与定时器清理", "高频"],
  ["JavaScript", "deepClone", "递归、类型判断与循环引用", "高频"],
  ["JavaScript", "eventEmitter", "发布订阅与集合遍历", "高频"],
  ["异步", "promiseAll", "顺序、空输入与快速失败", "高频"],
  ["异步", "runWithLimit", "任务池与并发上限", "高频"],
  ["React", "useDebounce", "Effect 依赖与清理函数", "高频"],
  ["React", "usePrevious", "ref 与提交时机", "高频"],
  ["React", "useInterval", "闭包旧值与稳定定时器", "高频"],
] as const;

type Tab = "guide" | "react" | "css";

export default function App() {
  const [tab, setTab] = useState<Tab>("guide");

  return (
    <main className="shell">
      <header className="hero">
        <div>
          <p className="eyebrow">FRONTEND INTERVIEW LAB</p>
          <h1>前端手写题练习场</h1>
          <p className="hero-copy">
            在真实编辑器里完成实现，用测试验证边界，再到浏览器观察 React 和
            CSS 的实际行为。
          </p>
        </div>
        <div className="hero-stat" aria-label="练习题数量">
          <strong>{exercises.length}</strong>
          <span>道自动测试题</span>
        </div>
      </header>

      <nav className="tabs" aria-label="练习区域">
        {(
          [
            ["guide", "练习清单"],
            ["react", "React 实验区"],
            ["css", "CSS 实验区"],
          ] as const
        ).map(([value, label]) => (
          <button
            className={tab === value ? "tab active" : "tab"}
            key={value}
            onClick={() => setTab(value)}
            type="button"
          >
            {label}
          </button>
        ))}
      </nav>

      {tab === "guide" && (
        <section className="panel">
          <div className="section-heading">
            <div>
              <p className="eyebrow">TEST-DRIVEN PRACTICE</p>
              <h2>一次只练一道题</h2>
            </div>
            <code>npm run practice -- debounce</code>
          </div>

          <div className="exercise-grid">
            {exercises.map(([category, name, focus, frequency], index) => (
              <article className="exercise-card" key={name}>
                <div className="card-meta">
                  <span>{category}</span>
                  <span className="frequency">{frequency}</span>
                </div>
                <h3>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {name}
                </h3>
                <p>{focus}</p>
                <code>src/exercises/{name}.test.*</code>
              </article>
            ))}
          </div>

          <div className="workflow">
            <div><b>01</b><span>打开 exercises 中对应实现</span></div>
            <div><b>02</b><span>根据测试补全 TODO</span></div>
            <div><b>03</b><span>测试全绿后对照 solutions</span></div>
          </div>
        </section>
      )}

      {tab === "react" && <ReactPlayground />}
      {tab === "css" && <CssPlayground />}
    </main>
  );
}
