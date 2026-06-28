import { z } from "zod";

const taskSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().min(1, "Description is required"),
  status: z.enum(["Pending", "In Progress", "Completed"]),
  priority: z.enum(["Low", "Medium", "High"]),
  dueDate: z.string().refine(
    (val) => new Date(val) >= new Date(new Date().setHours(0, 0, 0, 0)),
    "Due date cannot be in the past"
  ),
});

export const validateTask = (req, res, next) => {
  try {
    taskSchema.parse({
      title: req.body.title,
      description: req.body.description,
      status: req.body.status,
      priority: req.body.priority,
      dueDate: req.body.dueDate,
    });
    next();
  } catch (error) {
    const message = error.errors?.[0]?.message || "Validation failed";
    res.status(400).json({ success: false, message });
  }
};
