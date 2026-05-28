import * as taskService from "./task.service.js";
import asyncHandler from "../../utils/asyncHandler.js";

export const creatTaskController = asyncHandler(async (req, res) => {
  const userId = req.user._id;

  const task = await taskService.createTask(req.body, userId);
  return res.status(201).json({
    success: true,
    message: "Task created successfully",
    data: task,
  });
});

export const getTasksController = asyncHandler(async (req, res) => {
  const { page, limit } = req.query;

  const tasks = await taskService.getTasks(page, limit);

  return res.status(200).json({
    success: true,
    message: "Tasks retrived successfully.",
    data: tasks,
  });
});

export const getSingleTaskController = asyncHandler(async (req, res) => {
  const { taskId } = req.params;
  const userId = req.user._id;

  const task = await taskService.getSingleTask(taskId, userId);

  return res.status(200).json({
    success: true,
    message: "Task retrived successfully.",
    data: task,
  });
});

export const deleteTask = asyncHandler(async (req, res) => {
  const { taskId } = req.params;
  const userId = req.user._id;

  const task = await taskService.deleteTask(taskId, userId);

  return res.status(200).json({
    success: true,
    message: "Task deleted successfully.",
    data: task,
  });
});

export const updateTask = asyncHandler(async (req, res) => {
  const { taskId } = req.params;
  const userId = req.user._id;

  const task = await taskService.updateTask(taskId, userId, req.body);

  return res.status(200).json({
    success: true,
    message: "Task updated successfully.",
    data: task,
  });
});
