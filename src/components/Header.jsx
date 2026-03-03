import "./Header.css";

export default function Header({ 
  onAddTask, 
  pendingCount = 0, 
  overdueCount = 0,
  onNotificationClick
}) {
  return (
    <div className="header">
      <div className="header-left">
        <h1>Hello, Akarshan</h1>
        <p>
          You have <span className="highlight">{pendingCount} tasks</span>{" "}
          pending today
        </p>
      </div>

      <div className="header-right">
        <button 
          className="notification-btn"
          onClick={onNotificationClick}
          title={overdueCount > 0 ? `${overdueCount} overdue tasks` : "No overdue tasks"}
        >
          🔔
          {overdueCount > 0 && (
            <span className="notification-badge">{overdueCount}</span>
          )}
        </button>
        <button className="add-btn" onClick={onAddTask}>
          + Add New Task
        </button>
      </div>
    </div>
  );
}