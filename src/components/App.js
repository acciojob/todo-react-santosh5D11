import React, { useState } from "react";
import Todo from "./Todo";
import "./../styles/App.css";

const App = () => {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  function handleAddTodo() {
    if (task.trim() === "") return;

    setTodos([...todos, task.trim()]);
    setTask("");
  }

  function handleDelete(index) {
    setTodos(todos.filter((_, i) => i !== index));
  }
  return (
    <div className="app">
      <Todo
        task={task}
        todos={todos}
        setTask={setTask}
        handleAddTodo={handleAddTodo}
        handleDelete={handleDelete}
      />
    </div>
  );
};

export default App;
