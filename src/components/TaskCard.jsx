import "./TaskCard.css";
import { formatDateTime, isTaskOverdue } from "../utils/dateUtils";

export default function TaskCard({
  id,
  title,
  team,
  time,
  priority,
  overdue,
  completed,
  tag,
  onToggle,
  onDelete,
}) {
  // Check if task is truly overdue based on datetime
  const isOverdue = isTaskOverdue(time, completed);
  
  // Format the datetime for display
  const displayTime = time ? formatDateTime(time) : (team || "No time set");

  return (
    <div
      className={`task-card ${priority} ${isOverdue ? "overdue" : ""} ${
        completed ? "completed" : ""
      }`}
    >
      <div className="task-left">
        <input
          type="checkbox"
          checked={completed}
          onChange={onToggle}
          className="task-checkbox"
        />
        <div className="task-info">
          <h4 className={completed ? "completed-text" : ""}>{title}</h4>
          <p>{displayTime}</p>
          <div className="task-meta">
            {team && <span className="task-team">{team}</span>}
            {tag && <span className="task-tag">{tag}</span>}
            {isOverdue && !completed && (
              <span className="overdue-label">Overdue</span>
            )}
          </div>
        </div>
      </div>

      <div className="task-right">
        <span className={`priority-badge ${priority}`}>{priority}</span>
        <button className="delete-btn" onClick={onDelete} title="Delete task">
          ✕
        </button>
      </div>
    </div>
  );
}