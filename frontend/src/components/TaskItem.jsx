// src/components/TaskItem.jsx
const STATUSES = ["To Do", "In Progress", "Done"];

const STATUS_CLASS = {
  "To Do": "status-todo",
  "In Progress": "status-progress",
  Done: "status-done",
};

export default function TaskItem({ task, onStatusChange, onDelete }) {
  return (
    <li className="task-item">
      <div className="task-info">
        <h3>{task.title}</h3>
        {task.description && <p>{task.description}</p>}
      </div>

      <div className="task-controls">
        <span className={`status-badge ${STATUS_CLASS[task.status]}`}>{task.status}</span>

        <select
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value)}
          aria-label={`Change status for ${task.title}`}
        >
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <button className="delete-btn" onClick={() => onDelete(task.id)}>
          Delete
        </button>
      </div>
    </li>
  );
}
