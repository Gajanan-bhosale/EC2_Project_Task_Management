import express from "express";
import * as taskController from "./task.controller.js";
import authMiddeware from "../../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", authMiddeware, taskController.creatTaskController);

router.get("/", authMiddeware, taskController.getTasksController);

router.get("/:id", authMiddeware, taskController.getSingleTaskController);

router.delete("/:id", authMiddeware, taskController.deleteTask);

router.put("/:id", authMiddeware, taskController.updateTask);

export default router;
