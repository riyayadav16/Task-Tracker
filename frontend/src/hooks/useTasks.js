import { toast } from "react-toastify";
import { useCallback, useRef } from "react";
import { taskAPI } from "../services/api";
import { useTasks } from "../context/TaskContext";

export const useTaskApi = () => {
  const { state, dispatch } = useTasks();
  const dispatchRef = useRef(dispatch);
  dispatchRef.current = dispatch;

  const fetchState = useRef(state);
  fetchState.current = state;

  const fetchTasks = useCallback(async () => {
    dispatchRef.current({ type: "FETCH_START" });
    try {
      const [tasksRes, statsRes] = await Promise.all([
        taskAPI.getTasks(fetchState.current.filters),
        taskAPI.getStats(),
      ]);
      dispatchRef.current({
        type: "FETCH_SUCCESS",
        payload: {
          data: tasksRes.data.data,
          pagination: tasksRes.data.pagination,
          stats: statsRes.data.data,
        },
      });
    } catch (error) {
      dispatchRef.current({
        type: "FETCH_ERROR",
        payload: error.response?.data?.message || "Failed to fetch tasks",
      });
      toast.error(error.response?.data?.message || "Failed to fetch tasks");
    }
  }, []);

  const createTask = useCallback(async (taskData) => {
    try {
      const res = await taskAPI.createTask(taskData);
      dispatchRef.current({ type: "ADD_TASK", payload: res.data.data });
      toast.success("Task created successfully");
      await fetchTasks();
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create task");
      return false;
    }
  }, [fetchTasks]);

  const updateTask = useCallback(async (id, taskData) => {
    try {
      const res = await taskAPI.updateTask(id, taskData);
      dispatchRef.current({ type: "UPDATE_TASK", payload: res.data.data });
      toast.success("Task updated successfully");
      await fetchTasks();
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update task");
      return false;
    }
  }, [fetchTasks]);

  const deleteTask = useCallback(async (id) => {
    try {
      await taskAPI.deleteTask(id);
      dispatchRef.current({ type: "DELETE_TASK", payload: id });
      toast.success("Task deleted successfully");
      await fetchTasks();
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete task");
      return false;
    }
  }, [fetchTasks]);

  return {
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
    tasks: state.tasks,
    stats: state.stats,
    loading: state.loading,
    error: state.error,
    pagination: state.pagination,
    filters: state.filters,
    dispatch: dispatchRef.current,
  };
};