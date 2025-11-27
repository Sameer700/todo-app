import React, { useState } from "react";

function TodoItem({ todo, toggleComplete, updateTodo, requestDelete }) {
  const [isEditing, setIsEditing] = useState(false);

  // Backend uses "description", not "desc"
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDesc, setEditDesc] = useState(todo.description);

  const saveEdit = () => {
    updateTodo(todo.id, editTitle, editDesc);
    setIsEditing(false);
  };

  return (
    <li
      className="todo-card"
      style={{
        opacity: todo.completed ? 0.6 : 1,
        transition: "0.3s"
      }}
    >
      <div className="todo-left">

        {isEditing ? (
          <>
            <input
              className="edit-input"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
            />

            <input
              className="edit-input"
              value={editDesc}
              onChange={(e) => setEditDesc(e.target.value)}
            />
          </>
        ) : (
          <>
            <h3
              className="todo-title"
              style={{
                textDecoration: todo.completed ? "line-through" : "none",
                color: todo.completed ? "#777" : "#000"
              }}
            >
              {todo.title}
            </h3>

            <p
              className="todo-desc"
              style={{
                textDecoration: todo.completed ? "line-through" : "none",
                color: todo.completed ? "#999" : "#333"
              }}
            >
              {todo.description}
            </p>
          </>
        )}

        <p className="todo-date">
          Created: {todo.createdAt ? new Date(todo.createdAt).toLocaleString() : ""}
        </p>
      </div>

      <div className="todo-right">

        <button className="btn complete" onClick={() => toggleComplete(todo.id)}>
          {todo.completed ? "Undo" : "Complete"}
        </button>

        {!isEditing ? (
          <button className="btn edit" onClick={() => setIsEditing(true)}>
            Edit
          </button>
        ) : (
          <button className="btn save" onClick={saveEdit}>
            Save
          </button>
        )}

        {isEditing && (
          <button className="btn cancel" onClick={() => setIsEditing(false)}>
            Cancel
          </button>
        )}

        <button className="btn delete" onClick={() => requestDelete(todo.id)}>
          Delete
        </button>
      </div>
    </li>
  );
}

export default TodoItem;
