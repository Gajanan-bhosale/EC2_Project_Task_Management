import express from "express";
import * as userController from "./user.controller.js";

const router = express.Router();

router.post("/register", userController.registerUSerController);

router.post("/", userController.loginUserCntroller);

export default router;
