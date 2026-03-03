import { useState, useEffect } from "react";
import "./Dashboard.css";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import TaskCard from "../components/TaskCard";
import AddTaskModal from "../components/AddTaskModal";
import { isTaskOverdue } from "../utils/dateUtils";

// Helper to create ISO datetime strings
function createTaskDateTime(hoursOffset = 0, minutesOffset = 0) {
  const date = new Date();
  date.setHours(date.getHours() + hoursOffset);
  date.setMinutes(date.getMinutes() + minutesOffset);
  return date.toISOString();
}

export default function Dashboard() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Review Q3 Financial Reports",
      description: "Complete financial review for Q3",
      time: createTaskDateTime(-1), // 1 hour ago - OVERDUE
      team: "Finance Team",
      priority: "high",
      completed: false,
      overdue: false,
      tag: "Work",
    },
    {
      id: 2,
      title: "Update Client Presentation",
      description: "Update slides with new data",
      time: createTaskDateTime(2), // 2 hours from now
      team: "Marketing Team",
      priority: "medium",
      completed: false,
      overdue: false,
      tag: "Work",
    },
    {
      id: 3,
      title: "Team Weekly Sync",
      description: "Weekly team standup meeting",
      time: createTaskDateTime(4, 30), // 4.5 hours from now
      team: "Development Team",
      priority: "low",
      completed: false,
      overdue: false,
      tag: "Work",
    },
    {
      id: 4,
      title: "Design new landing page",
      description: "Create mockups for new landing page",
      time: createTaskDateTime(3), // 3 hours from now
      team: "Design Team",
      priority: "high",
      completed: false,
      overdue: false,
      tag: "Design",
    },
    {
      id: 5,
      title: "Buy groceries",
      description: "Milk, bread, eggs, vegetables",
      time: createTaskDateTime(6), // 6 hours from now
      team: "Personal",
      priority: "medium",
      completed: false,
      overdue: false,
      tag: "Personal",
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterPriority, setFilterPriority] = useState("all");
  const [sortBy, setSortBy] = useState("time");
  const [sidebarFilter, setSidebarFilter] = useState("all");
  const [viewAll, setViewAll] = useState(false);

  // Filter and sort tasks
  const getFilteredTasks = () => {
    let filtered = tasks.filter((task) => {
      const matchesSearch = task.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesPriority =
        filterPriority === "all" || task.priority === filterPriority;
      
      // Apply sidebar filter
      let matchesSidebarFilter = true;
      if (sidebarFilter === "today") {
        matchesSidebarFilter = !task.completed;
      } else if (sidebarFilter === "important") {
        matchesSidebarFilter = task.priority === "high" && !task.completed;
      } else if (sidebarFilter === "pending") {
        matchesSidebarFilter = !task.completed;
      } else if (sidebarFilter === "completed") {
        matchesSidebarFilter = task.completed;
      }
      
      return matchesSearch && matchesPriority && matchesSidebarFilter;
    });

    // Sort tasks
    if (sortBy === "time") {
      filtered.sort((a, b) => {
        // If both have time, sort by datetime
        if (a.time && b.time) {
          return new Date(a.time) - new Date(b.time);
        }
        // If only one has time, it goes first
        if (a.time) return -1;
        if (b.time) return 1;
        return 0;
      });
    } else if (sortBy === "priority") {
      const priorityOrder = { high: 0, medium: 1, low: 2 };
      filtered.sort(
        (a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]
      );
    }

    return filtered;
  };

  const completedTasks = tasks.filter((task) => task.completed);
  const pendingTasks = tasks.filter((task) => !task.completed);
  const todayTasks = pendingTasks.length;
  const overdueTasks = tasks.filter(
    (task) => isTaskOverdue(task.time, task.completed)
  );
  const importantTasks = tasks.filter(
    (task) => task.priority === "high" && !task.completed
  );

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const addTask = (newTask) => {
    const task = {
      id: Math.max(...tasks.map((t) => t.id), 0) + 1,
      ...newTask,
      completed: false,
      overdue: false,
    };
    setTasks([...tasks, task]);
    setShowModal(false);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const filteredTasks = getFilteredTasks();

  return (
    <div className="dashboard">
      <Sidebar
        todayCount={todayTasks}
        pendingCount={pendingTasks.length}
        completedCount={completedTasks.length}
        importantCount={importantTasks.length}
        activeFilter={sidebarFilter}
        onFilterChange={setSidebarFilter}
      />

      <main className="main-content">
        <Header
          onAddTask={() => setShowModal(true)}
          pendingCount={todayTasks}
          overdueCount={overdueTasks.length}
          onNotificationClick={() => {
            setSidebarFilter("all");
            setFilterPriority("all");
            setSearchTerm("");
          }}
        />

        {sidebarFilter === "all" && (
          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            filterPriority={filterPriority}
            onFilterChange={setFilterPriority}
            sortBy={sortBy}
            onSortChange={setSortBy}
          />
        )}

        <section className="tasks-section">
          <div className="section-header">
            <h3 className="section-title">
              {sidebarFilter === "all" && "Today's Tasks"}
              {sidebarFilter === "today" && "Today's Tasks"}
              {sidebarFilter === "important" && "Important Tasks"}
              {sidebarFilter === "pending" && "Pending Tasks"}
              {sidebarFilter === "completed" && "Completed Tasks"}
            </h3>
            {filteredTasks.length > 0 && !viewAll && (
              <a
                href="#"
                className="view-all"
                onClick={(e) => {
                  e.preventDefault();
                  setViewAll(true);
                }}
              >
                View all
              </a>
            )}
            {viewAll && (
              <a
                href="#"
                className="view-all"
                onClick={(e) => {
                  e.preventDefault();
                  setViewAll(false);
                }}
              >
                Show Less
              </a>
            )}
          </div>

          {filteredTasks.length === 0 ? (
            <p className="no-tasks">
              {searchTerm
                ? "No tasks match your search"
                : `No ${sidebarFilter === "completed" ? "completed" : "pending"} tasks`}
            </p>
          ) : (
            <>
              {!viewAll && filteredTasks.length > 3 ? (
                filteredTasks.slice(0, 3).map((task) => (
                  <TaskCard
                    key={task.id}
                    {...task}
                    onToggle={() => toggleTask(task.id)}
                    onDelete={() => deleteTask(task.id)}
                  />
                ))
              ) : (
                filteredTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    {...task}
                    onToggle={() => toggleTask(task.id)}
                    onDelete={() => deleteTask(task.id)}
                  />
                ))
              )}
            </>
          )}
        </section>

        {sidebarFilter === "all" && completedTasks.length > 0 && (
          <section className="tasks-section">
            <h3 className="section-title">Completed</h3>
            {completedTasks.slice(0, 3).map((task) => (
              <TaskCard
                key={task.id}
                {...task}
                onToggle={() => toggleTask(task.id)}
                onDelete={() => deleteTask(task.id)}
              />
            ))}
          </section>
        )}
      </main>

      {showModal && (
        <AddTaskModal
          onClose={() => setShowModal(false)}
          onAdd={addTask}
          tags={["Personal", "Work", "Design"]}
        />
      )}
    </div>
  );
}