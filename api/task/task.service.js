import Task from "./task.model.js";
import ApiError from "../../utils/ApiError.js";
import mongoose from "mongoose";

export const createTask = async (payload, userId) => {
  const { title, description, priority, dueDate } = payload;

  if (!title || !description || !dueDate) {
    throw new ApiError(400, "These fields are required.");
  }

  const task = await Task.create({
    title,
    description,
    priority,
    dueDate,
    user: userId,
  });

  return task;
};

export const getTasks = async (page = 1, limit = 50) => {
  page = Math.max(page, 1);
  limit = Math.min(limit, 70);

  const skip = (page - 1) * limit;

  const filter = {
    status: {
      $in: ["pending", "in-progress"],
    },
  };

  const taskList = await Task.find(filter)
    .limit(limit)
    .skip(skip)
    .populate("user", "username email");

  if (taskList.length === 0) {
    throw new ApiError(404, "No any task listed");
  }

  return taskList;
};

export const getSingleTask = async (taskId, userId) => {
  if (!mongoose.Types.ObjectId.isValid(taskId)) {
    throw new ApiError(400, "Invalid task id.");
  }

  const task = await Task.findOne({
    _id: taskId,
    user: userId,
  }).populate("user", "name email");

  if (!task) {
    throw new ApiError(404, "Task not found.");
  }

  return task;
};

export const deleteTask = async (taskId, userId) => {
  if (!taskId) {
    throw new ApiError(400, "Please provide task id.");
  }

  if (!mongoose.Types.ObjectId.isValid(taskId)) {
    throw new ApiError(401, "Unauthorized acccess.");
  }

  const task = await Task.findOneAndDelete({
    _id: taskId,
    user: userId,
  });

  if (!task) {
    throw new ApiError(404, "Task not found.");
  }

  return { message: "Task deleted successfully" };
};

export const updateTask = async (taskId, userId, payload) => {
  if (!taskId || !userId) {
    throw new ApiError(400, "Please provide taskId and userId.");
  }

  if (!mongoose.Types.ObjectId.isValid(taskId)) {
    throw new ApiError(400, "Invalid task id.");
  }

  const task = await Task.findOneAndUpdate(
    {
      _id: taskId,
      user: userId,
    },
    payload,
    {
      new: true,
      runValidators: true,
    },
  ).populate("user", "name email");

  if (!task) {
    throw new ApiError(404, "Tak not found");
  }

  return {
    message: "Task updated successfully",
    data: task,
  };
};
