export const formatDate = (date) => {
  if (!date) return "";
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

export const isOverdue = (dueDate, status) => {
  return new Date(dueDate) < new Date() && status !== "Completed";
};

export const cn = (...classes) => {
  return classes.filter(Boolean).join(" ");
};
