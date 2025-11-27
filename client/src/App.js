import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";
import TodoList from "./components/TodoList";

function App() {
  const [todos, setTodos] = useState([]);
  const [deletedTodos, setDeletedTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");  

  const [showRecent, setShowRecent] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [showPending, setShowPending] = useState(false);
  const [showCompleted, setShowCompleted] = useState(false);


  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/todos");
        setTodos(res.data);
      } catch (err) {
        console.error("Error fetching todos:", err);
      }
    };

    fetchTodos();
  }, []);


  const addTodo = async () => {
    if (!title.trim() || !description.trim()) return;

    try {
      const newTodo = {
        title,
        description,
        completed: false,
        createdAt: new Date().toISOString(),
      };

      const res = await axios.post("http://localhost:5000/api/todos", newTodo);

      setTodos([...todos, res.data]);
      setTitle("");
      setDescription("");
    } catch (err) {
      console.error("Error adding todo:", err);
    }
  };


  const toggleComplete = async (id) => {
    try {
      const todo = todos.find((t) => t.id === id);
      const updated = { ...todo, completed: !todo.completed };

      await axios.put(`http://localhost:5000/api/todos/${id}`, updated);

      setTodos(
        todos.map((t) =>
          t.id === id ? { ...t, completed: !t.completed } : t
        )
      );
    } catch (err) {
      console.error("Error updating todo:", err);
    }
  };


  const deleteTodo = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/todos/${id}`);

      const toDelete = todos.find((t) => t.id === id);
      setDeletedTodos([...deletedTodos, toDelete]);
      setTodos(todos.filter((t) => t.id !== id));
    } catch (err) {
      console.error("Error deleting todo:", err);
    }
  };


  const updateTodo = async (id, newTitle, newDesc) => {
    try {
      const updated = { title: newTitle, description: newDesc };

      await axios.put(`http://localhost:5000/api/todos/${id}`, updated);

      setTodos(
        todos.map((t) =>
          t.id === id
            ? { ...t, title: newTitle, description: newDesc } 
            : t
        )
      );
    } catch (err) {
      console.error("Error updating todo:", err);
    }
  };

  const total = todos.length + deletedTodos.length;
  const completed = todos.filter((t) => t.completed).length;
  const pending = todos.filter((t) => !t.completed).length;
  const deleted = deletedTodos.length;

  return (
    <div className="app-container">
      <h1 className="heading">✏️ ToDo List</h1>

      
      <div className="input-block">
        <div className="input-row">
          <span className="icon">📝</span>
          <input
            type="text"
            placeholder="Enter Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="input-row">
          <span className="icon">📄</span>
          <input
            type="text"
            placeholder="Enter Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <button className="add-btn" onClick={addTodo}>
          Add Task
        </button>
      </div>

      
      <div className="stats-box">
        <h3>📊 Task Summary</h3>
        <p><strong>Total:</strong> {total}</p>
        <p><strong>Completed:</strong> {completed}</p>
        <p><strong>Pending:</strong> {pending}</p>
        <p><strong>Deleted:</strong> {deleted}</p>
      </div>

      
      <div className="dropdown-header" onClick={() => setShowRecent(!showRecent)}>
        <h3>🕒 Recent Tasks {showRecent ? "▲" : "▼"}</h3>
      </div>
      {showRecent && (
        <div className="dropdown-content">
          <TodoList
            todos={[...todos].slice(-3).reverse()}
            toggleComplete={toggleComplete}
            updateTodo={updateTodo}
            deleteTodo={deleteTodo}
          />
        </div>
      )}

      
      <div className="dropdown-header" onClick={() => setShowAll(!showAll)}>
        <h3>📋 All Tasks {showAll ? "▲" : "▼"}</h3>
      </div>
      {showAll && (
        <div className="dropdown-content">
          <TodoList
            todos={todos}
            toggleComplete={toggleComplete}
            updateTodo={updateTodo}
            deleteTodo={deleteTodo}
          />
        </div>
      )}

      
      <div className="dropdown-header" onClick={() => setShowPending(!showPending)}>
        <h3>⏳ Pending Tasks {showPending ? "▲" : "▼"}</h3>
      </div>
      {showPending && (
        <div className="dropdown-content">
          <TodoList
            todos={todos.filter((t) => !t.completed)}
            toggleComplete={toggleComplete}
            updateTodo={updateTodo}
            deleteTodo={deleteTodo}
          />
        </div>
      )}

      
      <div className="dropdown-header" onClick={() => setShowCompleted(!showCompleted)}>
        <h3>✅ Completed Tasks {showCompleted ? "▲" : "▼"}</h3>
      </div>
      {showCompleted && (
        <div className="dropdown-content">
          <TodoList
            todos={todos.filter((t) => t.completed)}
            toggleComplete={toggleComplete}
            updateTodo={updateTodo}
            deleteTodo={deleteTodo}
          />
        </div>
      )}
    </div>
  );
}

export default App;
