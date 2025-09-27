import Editor from "./components/Editor";
import Header from "./components/Header";
import List from "./components/List";
import "./App.css";
import { useRef, useState } from "react";

const mockData = [
  {
    id: 0,
    isDone: false,
    content: "리액트 공부하기",
    date: new Date().getTime(),
  },
  {
    id: 1,
    isDone: false,
    content: "빨래하기",
    date: new Date().getTime(),
  },
  {
    id: 2,
    isDone: false,
    content: "노래 연습하기",
    date: new Date().getTime(),
  },
];

function App() {
  const idRef = useRef(3);
  const [todos, setTodos] = useState(mockData);
  const onCreate = (content) => {
    const newItem = {
      id: idRef.current,
      isDone: false,
      content: content,
      date: new Date().getTime(),
    };
    setTodos([newItem, ...todos]);
    idRef.current++;
  };

  const onUpdate = (targetId) => {
    setTodos(
      todos.map((todo) =>
        targetId === todo.id ? { ...todo, isDone: !todo.isDone } : todo
      )
    );
  };

  const onDelete = (targetId) => {
    setTodos(todos.filter((todo) => todo.id !== targetId));
  };

  return (
    <div className="App">
      <section>
        <Header />
      </section>

      <section>
        <Editor onCreate={onCreate} />
      </section>

      <section>
        <List todos={todos} onUpdate={onUpdate} onDelete={onDelete} />
      </section>
    </div>
  );
}

export default App;
