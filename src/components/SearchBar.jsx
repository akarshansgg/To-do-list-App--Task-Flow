import "./SearchBar.css";

export default function SearchBar({
  searchTerm,
  onSearchChange,
  filterPriority,
  onFilterChange,
  sortBy,
  onSortChange,
}) {
  return (
    <div className="search-bar-container">
      <div className="search-input-wrapper">
        <input
          type="text"
          placeholder="Search tasks..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="search-input"
        />
        <span className="search-icon">🔍</span>
      </div>

      <div className="filter-sort-controls">
        <select
          value={filterPriority}
          onChange={(e) => onFilterChange(e.target.value)}
          className="filter-btn"
          title="Filter by priority"
        >
          <option value="all">All Priorities</option>
          <option value="high">High Priority</option>
          <option value="medium">Medium Priority</option>
          <option value="low">Low Priority</option>
        </select>

        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          className="sort-btn"
          title="Sort tasks"
        >
          <option value="time">Sort by Time</option>
          <option value="priority">Sort by Priority</option>
        </select>
      </div>
    </div>
  );
}
