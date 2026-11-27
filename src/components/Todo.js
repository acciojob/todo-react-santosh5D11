import React from "react";
function Todo({ todos, task, setTask, handleAddTodo, handleDelete }) {
  return (
    <div className="todo-container">
      <h3>To-Do List </h3>
      <div>
        <input
          type="text"
          value={task}
          placeholder="Enter your Task..."
          onChange={(e) => setTask(e.target.value)}
        />
        <button
          onClick={() => {
            handleAddTodo();
          }}
        >
          Add Todo
        </button>
      </div>
      <ul>
        {todos.map((todo, index) => (
          <li key={index}>
            {todo}
            <button onClick={() => handleDelete(index)}> Delete </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Todo;
