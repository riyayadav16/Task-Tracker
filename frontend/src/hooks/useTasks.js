import { toast } from "react-toastify";
import { useCallback } from "react";
import { taskAPI } from "../services/api";
import { useTasks } from "../context/TaskContext";

export const useFetchTasks = () => {
  const { state, dispatch } = useTasks();

  const fetchTasks = useCallback(async () => {
    dispatch({ type: "FETCH_START" });
    try {
      const [tasksRes, statsRes] = await Promise.all([
        taskAPI.getTasks(state.filters),
        taskAPI.getStats(),
      ]);
      dispatch({
        type: "FETCH_SUCCESS",
        payload: {
          data: tasksRes.data.data,
          pagination: tasksRes.data.pagination,
          stats: statsRes.data.data,
        },
      });
    } catch (error) {
      dispatch({
        type: "FETCH_ERROR",
        payload: error.response?.data?.message || "Failed to fetch tasks",
      });
      toast.error(error.response?.data?.message || "Failed to fetch tasks");
    }
  }, [dispatch, state.filters]);

  return { fetchTasks, ...state };
};

export const useCreateTask = () => {
  const { dispatch } = useTasks();
  const { fetchTasks } = useFetchTasks();

  const createTask = useCallback(
    async (taskData) => {
      try {
        const res = await taskAPI.createTask(taskData);
        dispatch({ type: "ADD_TASK", payload: res.data.data });
        toast.success("Task created successfully");
        fetchTasks();
        return true;
      } catch (error) {
        toast.error(error.response?.data?.message || "Failed to create task");
        return false;
      }
    },
    [dispatch, fetchTasks]
  );

  return createTask;
};

export const useUpdateTask = () => {
  const { dispatch } = useTasks();
  const { fetchTasks } = useFetchTasks();

  const updateTask = useCallback(
    async (id, taskData) => {
      try {
        const res = await taskAPI.updateTask(id, taskData);
        dispatch({ type: "UPDATE_TASK", payload: res.data.data });
        toast.success("Task updated successfully");
        fetchTasks();
        return true;
      } catch (error) {
        toast.error(error.response?.data?.message || "Failed to update task");
        return false;
      }
    },
    [dispatch, fetchTasks]
  );

  return updateTask;
};

export const useDeleteTask = () => {
  const { dispatch } = useTasks();
  const { fetchTasks } = useFetchTasks();

  const deleteTask = useCallback(
    async (id) => {
      try {
        await taskAPI.deleteTask(id);
        dispatch({ type: "DELETE_TASK", payload: id });
        toast.success("Task deleted successfully");
        fetchTasks();
        return true;
      } catch (error) {
        toast.error(error.response?.data?.message || "Failed to delete task");
        return false;
      }
    },
    [dispatch, fetchTasks]
  );

  return deleteTask;
};
