import asyncHandler from "../../utils/asyncHandler.js";
import * as userService from "./user.service.js";

export const registerUSerController = asyncHandler(async (req, res) => {
  const user = await userService.registerUser(req.body);

  return res.status(201).json({
    success: true,
    message: "User created successfully",
    data: user,
  });
});

export const loginUserCntroller = asyncHandler(async (req, res) => {
  const user = await userService.loginUser(req.body);

  return res.status(200).json({
    success: true,
    message: "User logged in successfully.",
    data: user,
  });
});
