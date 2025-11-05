import { useState } from "react";
import "./App.css";
import TodoItem from "./TodoItem";

function App() {
  const [todos, setTodos] = useState([]); // state for todo list
  const [text, setText] = useState("");   // state for input field

  // Add a new todo
  const handleAdd = () => {
    if (text.trim() !== "") {
      const newTodo = {
        id: Date.now(),       // unique id
        text: text.trim(),    // todo text
        completed: false,     // not completed initially
      };
      setTodos([...todos, newTodo]); // add to list
      setText(""); // clear input
    }
  };

  // Toggle completed status
  const handleToggle = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Delete a todo
  const handleDelete = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div style={{ textAlign: "center", padding: "30px" }}>
      <h1>✅ To Do App</h1>

      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter todo..."
      />
      <button onClick={handleAdd} style={{ marginLeft: "10px" }}>
        Add
      </button>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            id={todo.id}
            text={todo.text}
            completed={todo.completed}
            onTap={handleToggle}
            onDelete={handleDelete}
          />
        ))}
      </ul>
    </div>
  );
}

export default App;
