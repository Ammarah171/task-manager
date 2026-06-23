// server.js
const express = require("express");
const cors = require("cors");
const tasksRouter = require("./routes/tasks");

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.use("/api/tasks", tasksRouter);

app.get("/", (req, res) => {
  res.json({ message: "Task Manager API is running. Try /api/tasks" });
});

app.listen(PORT, () => {
  console.log(`Task Manager API listening on http://localhost:${PORT}`);
});
