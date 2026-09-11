import { useReducer, useState } from "react";

type Todo = { id: number; text: string; done: boolean };
type Action =
  | { type: "add"; text: string }
  | { type: "toggle"; id: number }
  | { type: "remove"; id: number };

function reducer(state: Todo[], action: Action): Todo[] {
  switch (action.type) {
    case "add":
      return [...state, { id: Date.now(), text: action.text, done: false }];
    case "toggle":
      return state.map((todo) =>
        todo.id === action.id ? { ...todo, done: !todo.done } : todo
      );
    case "remove":
      return state.filter((todo) => todo.id !== action.id);
  }
}

export function ReactPlayground() {
  const [text, setText] = useState("");
  const [todos, dispatch] = useReducer(reducer, [
    { id: 1, text: "修改 ReactPlayground.tsx 观察热更新", done: false },
  ]);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const value = text.trim();
    if (!value) return;
    dispatch({ type: "add", text: value });
    setText("");
  }

  return (
    <section className="panel lab-panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">REACT PLAYGROUND</p>
          <h2>useReducer Todo</h2>
        </div>
        <code>src/playgrounds/ReactPlayground.tsx</code>
      </div>

      <form className="todo-form" onSubmit={submit}>
        <input
          aria-label="待办内容"
          onChange={(event) => setText(event.target.value)}
          placeholder="输入一条待办"
          value={text}
        />
        <button type="submit">添加</button>
      </form>

      <ul className="todo-list">
        {todos.map((todo) => (
          <li key={todo.id}>
            <label>
              <input
                checked={todo.done}
                onChange={() => dispatch({ type: "toggle", id: todo.id })}
                type="checkbox"
              />
              <span className={todo.done ? "done" : ""}>{todo.text}</span>
            </label>
            <button
              aria-label={`删除 ${todo.text}`}
              onClick={() => dispatch({ type: "remove", id: todo.id })}
              type="button"
            >
              删除
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
