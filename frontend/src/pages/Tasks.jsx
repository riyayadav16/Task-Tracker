import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import TaskCard from "../components/TaskCard";
import TaskTable from "../components/TaskTable";
import EmptyState from "../components/EmptyState";
import Loader from "../components/Loader";
import TaskForm from "../components/TaskForm";
import ConfirmDeleteModal from "../components/ConfirmDeleteModal";
import { useTasks } from "../context/TaskContext";
import { useFetchTasks, useCreateTask, useUpdateTask, useDeleteTask } from "../hooks/useTasks";

const Tasks = () => {
  const { dispatch } = useTasks();
  const { fetchTasks, loading, error, tasks, pagination, filters } = useFetchTasks();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deleteTaskId, setDeleteTaskId] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const navigate = useNavigate();

  const createTask = useCreateTask();
  const updateTask = useUpdateTask();
  const deleteTask = useDeleteTask();

  useEffect(() => {
    fetchTasks();
  }, [filters]);

  const handleEdit = (task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  const handleDelete = (task) => {
    setDeleteTaskId(task._id);
  };

  const confirmDelete = async () => {
    setDeleteLoading(true);
    await deleteTask(deleteTaskId);
    setDeleteLoading(false);
    setDeleteTaskId(null);
  };

  const handleCreateClick = () => {
    setEditingTask(null);
    setIsFormOpen(true);
  };

  const handleFormSubmit = async (data) => {
    const success = editingTask
      ? await updateTask(editingTask._id, data)
      : await createTask(data);
    if (success) setIsFormOpen(false);
  };

  const handleFilterChange = (field, value) => {
    dispatch({ type: "SET_FILTER", payload: { [field]: value } });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          Tasks
        </h1>
        <button onClick={handleCreateClick} className="btn-primary">
          + New Task
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-4">
        <div className="flex-1">
          <SearchBar
            value={filters.search}
            onChange={(val) => handleFilterChange("search", val)}
          />
        </div>
        <FilterBar
          filters={filters}
          setFilters={(payload) => dispatch({ type: "SET_FILTER", payload })}
          statuses={["Pending", "In Progress", "Completed"]}
          priorities={["Low", "Medium", "High"]}
        />
      </div>

      {loading && <Loader size="lg" />}

      {error && (
        <div className="card p-4 border-red-200 bg-red-50 dark:bg-red-900/20 dark:border-red-800">
          <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
        </div>
      )}

      {!loading && !error && tasks.length === 0 && (
        <EmptyState
          title="No tasks found"
          description="Get started by creating your first task or adjust your filters."
          action={
            <button onClick={handleCreateClick} className="btn-primary">
              Create Task
            </button>
          }
        />
      )}

      {!loading && !error && tasks.length > 0 && (
        <>
          <div className="grid gap-4 lg:hidden">
            {tasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
          <div className="hidden lg:block">
            <TaskTable
              tasks={tasks}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </div>

          {pagination && pagination.totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-4">
              <button
                onClick={() => dispatch({ type: "SET_PAGE", payload: pagination.page - 1 })}
                disabled={pagination.page <= 1}
                className="btn-secondary"
              >
                Previous
              </button>
              <span className="text-sm text-gray-600 dark:text-gray-300">
                Page {pagination.page} of {pagination.totalPages}
              </span>
              <button
                onClick={() => dispatch({ type: "SET_PAGE", payload: pagination.page + 1 })}
                disabled={pagination.page >= pagination.totalPages}
                className="btn-secondary"
              >
                Next
              </button>
            </div>
          )}
        </>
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
        loading={deleteLoading}
      />
    </div>
  );
};

export default Tasks;
