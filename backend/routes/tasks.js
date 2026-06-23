// routes/tasks.js
const express = require("express");
const db = require("../db");

const router = express.Router();

// GET /api/tasks - list all tasks
router.get("/", (req, res) => {
  res.json(db.getAllTasks());
});

// GET /api/tasks/:id - get a single task
router.get("/:id", (req, res) => {
  const task = db.getTaskById(Number(req.params.id));
  if (!task) return res.status(404).json({ error: "Task not found" });
  res.json(task);
});

// POST /api/tasks - create a new task
router.post("/", (req, res) => {
  const { title, description, status } = req.body;

  if (!title || !title.trim()) {
    return res.status(400).json({ error: "Title is required" });
  }

  const task = db.createTask({ title: title.trim(), description, status });
  res.status(201).json(task);
});

// PATCH /api/tasks/:id - update a task (title, description, and/or status)
router.patch("/:id", (req, res) => {
  try {
    const task = db.updateTask(Number(req.params.id), req.body);
    if (!task) return res.status(404).json({ error: "Task not found" });
    res.json(task);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE /api/tasks/:id - delete a task
router.delete("/:id", (req, res) => {
  const deleted = db.deleteTask(Number(req.params.id));
  if (!deleted) return res.status(404).json({ error: "Task not found" });
  res.status(204).send();
});

module.exports = router;
