import React, { useState } from "react";
import TodoItem from "./TodoItem";

function TodoList({ todos, toggleComplete, updateTodo, deleteTodo }) {
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  
  const confirmDelete = () => {
    deleteTodo(confirmDeleteId);
    setConfirmDeleteId(null);
  };

 
  const cancelDelete = () => {
    setConfirmDeleteId(null);
  };

  return (
    <>
      <ul className="todo-list">
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            toggleComplete={toggleComplete}
            updateTodo={updateTodo}
            requestDelete={() => setConfirmDeleteId(todo.id)}
          />
        ))}
      </ul>

      {}
      {confirmDeleteId !== null && (
        <div className="popup-overlay">
          <div className="popup-box">
            <h3>Are you sure you want to delete?</h3>

            <div className="popup-buttons">
              <button className="popup-yes" onClick={confirmDelete}>
                Yes
              </button>

              <button className="popup-no" onClick={cancelDelete}>
                No
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default TodoList;
