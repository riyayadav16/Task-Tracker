const PriorityBadge = ({ priority }) => {
  const colors = {
    High: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
    Medium: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
    Low: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
  };

  return (
    <span className={`badge ${colors[priority] || "bg-gray-100 text-gray-800"}`}>
      {priority}
    </span>
  );
};

const StatusBadge = ({ status }) => {
  const colors = {
    Completed: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
    "In Progress": "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
    Pending: "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300",
  };

  return (
    <span className={`badge ${colors[status] || "bg-gray-100 text-gray-800"}`}>
      {status}
    </span>
  );
};

const TaskCard = ({ task, onEdit, onDelete }) => {
  const isOverdue = new Date(task.dueDate) < new Date() && task.status !== "Completed";

  return (
    <div className="card p-5 transition-all duration-200 hover:shadow-md hover:-translate-y-0.5">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 dark:text-gray-100 line-clamp-1">
            {task.title}
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">
            {task.description}
          </p>
        </div>
        <div className="flex items-center gap-2 ml-3">
          <StatusBadge status={task.status} />
          <PriorityBadge priority={task.priority} />
        </div>
      </div>
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
        <span
          className={`text-xs ${isOverdue ? "text-red-600 dark:text-red-400 font-medium" : "text-gray-500 dark:text-gray-400"}`}
        >
          Due: {new Date(task.dueDate).toLocaleDateString()}
          {isOverdue && " (Overdue)"}
        </span>
        <span className="text-xs text-gray-400 dark:text-gray-500">
          {new Date(task.createdAt).toLocaleDateString()}
        </span>
      </div>
      <div className="flex items-center justify-end gap-2 mt-4">
        <button
          onClick={() => onEdit(task)}
          className="btn-secondary text-sm px-3 py-1.5"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(task)}
          className="btn-danger text-sm px-3 py-1.5"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
export { StatusBadge, PriorityBadge };
