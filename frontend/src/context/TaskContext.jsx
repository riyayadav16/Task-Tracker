import { createContext, useContext, useReducer, useMemo } from "react";

const TaskContext = createContext(null);

const initialState = {
  tasks: [],
  stats: null,
  loading: false,
  error: null,
  pagination: null,
  filters: {
    search: "",
    status: "",
    priority: "",
    sort: "-createdAt",
    page: 1,
    limit: 10,
  },
};

const taskReducer = (state, action) => {
  switch (action.type) {
    case "FETCH_START":
      return { ...state, loading: true, error: null };
    case "FETCH_SUCCESS":
      return {
        ...state,
        loading: false,
        tasks: action.payload.data,
        stats: action.payload.stats,
        pagination: action.payload.pagination || null,
      };
    case "FETCH_ERROR":
      return { ...state, loading: false, error: action.payload, pagination: null };
    case "SET_FILTER":
      return {
        ...state,
        filters: { ...state.filters, ...action.payload, page: 1 },
      };
    case "SET_PAGE":
      return { ...state, filters: { ...state.filters, page: action.payload } };
    case "ADD_TASK":
      return { ...state, tasks: [action.payload, ...state.tasks] };
    case "UPDATE_TASK":
      return {
        ...state,
        tasks: state.tasks.map((t) => (t._id === action.payload._id ? action.payload : t)),
      };
    case "DELETE_TASK":
      return {
        ...state,
        tasks: state.tasks.filter((t) => t._id !== action.payload),
      };
    default:
      return state;
  }
};

export const TaskProvider = ({ children }) => {
  const [state, dispatch] = useReducer(taskReducer, initialState);

  const value = useMemo(() => ({ state, dispatch }), [state]);

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => useContext(TaskContext);
