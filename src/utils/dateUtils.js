/**
 * Format ISO datetime string to readable format
 * @param {string} dateTimeString - ISO format datetime string (e.g., "2026-03-02T14:30")
 * @returns {string} Formatted readable date and time (e.g., "Sun, Mar 2, 2:30 PM")
 */
export function formatDateTime(dateTimeString) {
  if (!dateTimeString) return "No time set";

  try {
    // Create date object from ISO string
    const date = new Date(dateTimeString);

    // Check if date is valid
    if (isNaN(date.getTime())) {
      return "Invalid date";
    }

    // Use toLocaleString for readable format
    const options = {
      weekday: "short",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    };

    return date.toLocaleString("en-US", options);
  } catch (error) {
    return "Invalid date";
  }
}

/**
 * Check if a task is overdue
 * @param {string} taskDateTime - ISO format datetime string
 * @param {boolean} isCompleted - Whether the task is completed
 * @returns {boolean} True if task is overdue and not completed
 */
export function isTaskOverdue(taskDateTime, isCompleted) {
  if (isCompleted || !taskDateTime) {
    return false;
  }

  try {
    const taskDate = new Date(taskDateTime);
    const currentDate = new Date();

    return taskDate < currentDate;
  } catch (error) {
    return false;
  }
}

/**
 * Get formatted time display for task
 * @param {string} taskDateTime - ISO format datetime string
 * @returns {string} Formatted time for display
 */
export function getTaskTimeDisplay(taskDateTime) {
  if (!taskDateTime) return "";

  try {
    const date = new Date(taskDateTime);

    if (isNaN(date.getTime())) {
      return "";
    }

    const options = {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    };

    return date.toLocaleString("en-US", options);
  } catch (error) {
    return "";
  }
}
