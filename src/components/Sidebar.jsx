import "./Sidebar.css";

export default function Sidebar({
  todayCount = 0,
  pendingCount = 0,
  completedCount = 0,
  importantCount = 0,
  activeFilter = "all",
  onFilterChange = () => {},
}) {
  const tags = ["Personal", "Work", "Design"];

  const menuItems = [
    { id: "all", label: "All Tasks" },
    { id: "today", label: "Today", count: todayCount },
    { id: "important", label: "Important", count: importantCount },
    { id: "pending", label: "Pending", count: pendingCount },
    { id: "completed", label: "Completed", count: completedCount },
  ];

  return (
    <aside className="sidebar">
      <div className="logo">
        <h2>TaskFlow</h2>
        <p>Workspace</p>
      </div>

      <nav className="menu">
        {menuItems.map((item) => (
          <button
            key={item.id}
            className={`menu-item ${activeFilter === item.id ? "active" : ""}`}
            onClick={() => onFilterChange(item.id)}
          >
            {item.label}
            {item.count > 0 && (
              <span className="count-badge">{item.count}</span>
            )}
          </button>
        ))}
      </nav>
      <div className="tags-section">
        <h4>Tags</h4>
        <div className="tags">
          {tags.map((tag) => (
            <button key={tag} className="tag">
              {tag}
            </button>
          ))}
        </div>
      </div>
      <div className="user-profile">
        <div className="avatar">A</div>
        <div className="user-info">
          <p className="user-name">Akarshan Prajapati</p>
          <p className="user-status">Online</p>
        </div>
      </div>
    </aside>
  );
}