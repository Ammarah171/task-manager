// db.js
// Extremely small "database" for this demo app.
// Tasks are kept in memory and persisted to a JSON file on disk,
// so data survives server restarts without needing a real database.

const fs = require("fs");
const path = require("path");

const DB_FILE = path.join(__dirname, "tasks.json");

function loadTasks() {
  if (!fs.existsSync(DB_FILE)) return [];
  try {
    const raw = fs.readFileSync(DB_FILE, "utf-8");
    return JSON.parse(raw);
  } catch (err) {
    console.error("Failed to read tasks.json, starting with an empty list:", err);
    return [];
  }
}

function saveTasks(tasks) {
  fs.writeFileSync(DB_FILE, JSON.stringify(tasks, null, 2));
}

let tasks = loadTasks();
let nextId = tasks.reduce((max, t) => Math.max(max, t.id), 0) + 1;

const VALID_STATUSES = ["To Do", "In Progress", "Done"];

function getAllTasks() {
  return tasks;
}

function getTaskById(id) {
  return tasks.find((t) => t.id === id);
}

function createTask({ title, description, status }) {
  const task = {
    id: nextId++,
    title,
    description: description || "",
    status: VALID_STATUSES.includes(status) ? status : "To Do",
    createdAt: new Date().toISOString(),
  };
  tasks.push(task);
  saveTasks(tasks);
  return task;
}

function updateTask(id, updates) {
  const task = getTaskById(id);
  if (!task) return null;

  if (updates.title !== undefined) task.title = updates.title;
  if (updates.description !== undefined) task.description = updates.description;
  if (updates.status !== undefined) {
    if (!VALID_STATUSES.includes(updates.status)) {
      throw new Error(`Invalid status. Must be one of: ${VALID_STATUSES.join(", ")}`);
    }
    task.status = updates.status;
  }

  saveTasks(tasks);
  return task;
}

function deleteTask(id) {
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) return false;
  tasks.splice(index, 1);
  saveTasks(tasks);
  return true;
}

module.exports = {
  VALID_STATUSES,
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
};
