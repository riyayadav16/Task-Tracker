import DashboardCards from "../components/DashboardCards";
import SearchBar from "../components/SearchBar";
import TaskCard from "../components/TaskCard";
import EmptyState from "../components/EmptyState";
import Loader from "../components/Loader";
import TaskForm from "../components/TaskForm";
import ConfirmDeleteModal from "../components/ConfirmDeleteModal";
import { useTaskApi } from "../hooks/useTasks";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

const Dashboard = () => {
  const { fetchTasks, createTask, updateTask, deleteTask, tasks, stats, loading, error, dispatch } = useTaskApi();
  const navigate = useNavigate();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deleteTaskId, setDeleteTaskId] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleEdit = (task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  const handleDelete = (task) => {
    setDeleteTaskId(task._id);
  };

  const confirmDelete = async () => {
    setDeleteLoading(true);
    const success = await deleteTask(deleteTaskId);
    setDeleteLoading(false);
    if (!success) throw new Error("Delete failed");
  };

  const handleCreateClick = () => {
    setEditingTask(null);
    setIsFormOpen(true);
  };

  const handleNavigate = (filterType) => {
    let newFilters = {};
    if (filterType === "Completed") newFilters = { status: "Completed" };
    if (filterType === "Pending") newFilters = { status: "Pending" };
    if (filterType === "High Priority") newFilters = { priority: "High" };
    dispatch({ type: "SET_FILTER", payload: newFilters });
    navigate("/tasks");
  };

  const handleFormSubmit = async (data) => {
    const success = editingTask
      ? await updateTask(editingTask._id, data)
      : await createTask(data);
    if (success) setIsFormOpen(false);
  };

  const recentTasks = tasks.slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          Dashboard
        </h1>
        <button onClick={handleCreateClick} className="btn-primary">
          + New Task
        </button>
      </div>

      <DashboardCards stats={stats} onNavigate={handleNavigate} />

      <SearchBar placeholder="Search recent tasks..." />

      {loading && <Loader size="lg" />}

      {error && (
        <div className="card p-4 border-red-200 bg-red-50 dark:bg-red-900/20 dark:border-red-800">
          <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
        </div>
      )}

      {!loading && !error && recentTasks.length === 0 && (
        <EmptyState
          title="No tasks yet"
          description="Create your first task to see it here and track your progress."
          action={
            <button onClick={handleCreateClick} className="btn-primary">
              Create Task
            </button>
          }
        />
      )}

      {!loading && !error && recentTasks.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {recentTasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      <TaskForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleFormSubmit}
        task={editingTask}
      />

      <ConfirmDeleteModal
        isOpen={!!deleteTaskId}
        onClose={() => setDeleteTaskId(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
};

export default Dashboard;