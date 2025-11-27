const fs = require("fs");
const path = require("path");


const dataPath = path.join(__dirname, "../models/todoModel.json");


function loadTodos() {
  if (!fs.existsSync(dataPath)) return [];
  const data = fs.readFileSync(dataPath, "utf8");
  return JSON.parse(data);
}


function saveTodos(todos) {
  fs.writeFileSync(dataPath, JSON.stringify(todos, null, 2));
}

exports.getTodos = (req, res) => {
  const todos = loadTodos();
  res.json(todos);
};

exports.createTodo = (req, res) => {
  const todos = loadTodos();

  const newTodo = {
    id: Date.now(),
    title: req.body.title,
    description: req.body.description || "",
    deadline: req.body.deadline || null,
    completed: req.body.completed || false,
    createdAt: req.body.createdAt || new Date().toISOString(),
  };

  todos.push(newTodo);
  saveTodos(todos);

  res.status(201).json(newTodo);
};

exports.updateTodo = (req, res) => {
  const todos = loadTodos();
  const id = Number(req.params.id);
  const index = todos.findIndex((todo) => todo.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Todo not found" });
  }

  todos[index] = { ...todos[index], ...req.body };
  saveTodos(todos);

  res.json(todos[index]);
};

exports.deleteTodo = (req, res) => {
  const todos = loadTodos();
  const id = Number(req.params.id);
  const filtered = todos.filter((todo) => todo.id !== id);

  if (todos.length === filtered.length) {
    return res.status(404).json({ message: "Todo not found" });
  }

  saveTodos(filtered);
  res.json({ message: "Deleted" });
};

exports.clearTodos = (req, res) => {
  saveTodos([]);
  res.json({ message: "All todos cleared" });
};
