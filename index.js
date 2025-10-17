const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Database connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Ma@110503",
  database: "employee_tracker",
});

db.connect((err) => {
  if (err) {
    console.log("DB Connection Failed:", err);
  } else {
    console.log("Connected to MySQL Database!");
  }
});

// ROUTES

// 1️⃣ Get all tasks
app.get("/tasks", (req, res) => {
  db.query("SELECT * FROM tasks", (err, data) => {
    if (err) return res.json(err);
    return res.json(data);
  });
});

// 2️⃣ Add a new task
app.post("/tasks", (req, res) => {
  const { employee_name, task_name, status } = req.body;
  const q = "INSERT INTO tasks (employee_name, task_name, status) VALUES (?, ?, ?)";
  db.query(q, [employee_name, task_name, status], (err, data) => {
    if (err) return res.json(err);
    return res.json("Task added successfully!");
  });
});

// 3️⃣ Update task status
app.put("/tasks/:id", (req, res) => {
  const taskId = req.params.id;
  const { status } = req.body;
  const q = "UPDATE tasks SET status = ? WHERE id = ?";
  db.query(q, [status, taskId], (err, data) => {
    if (err) return res.json(err);
    return res.json("Task updated!");
  });
});

// 4️⃣ Delete a task
app.delete("/tasks/:id", (req, res) => {
  const taskId = req.params.id;
  const q = "DELETE FROM tasks WHERE id = ?";
  db.query(q, [taskId], (err, data) => {
    if (err) return res.json(err);
    return res.json("Task deleted!");
  });
});

app.listen(8081, () => {
  console.log("Server running on port 8081");
});

