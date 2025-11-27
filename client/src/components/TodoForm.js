import React, { useState } from "react";

function TodoForm({ addTodo }) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const handleAdd = () => {
    if (!title.trim()) return;
    addTodo(title, desc);
    setTitle("");
    setDesc("");
  };

  return (
    <div className="form-wrapper">

      {}
      <div className="input-row">
        <div className="icon-box">➕</div>
        <input
          type="text"
          placeholder="Enter the Title"
          className="input-field"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button className="small-add-btn" onClick={handleAdd}>
          Add
        </button>
      </div>

      {}
      <div className="input-row">
        <div className="icon-box">📝</div>
        <input
          type="text"
          placeholder="Enter Description (optional)"
          className="input-field"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />
        <button className="small-add-btn" onClick={handleAdd}>
          Add
        </button>
      </div>

      {}
      <button className="big-add-btn" onClick={handleAdd}>
        Add
      </button>
    </div>
  );
}

export default TodoForm;
