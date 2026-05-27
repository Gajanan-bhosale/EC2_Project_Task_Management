import asyncHandler from "../../utils/asyncHandler.js";
import User from "./user.model.js";
import ApiError from "../../utils/ApiError.js";
import { generateAccessAndRefreshTokens } from "../../utils/generteToken.js";

export const registerUser = async (userdata) => {
  const { username, email, password } = userdata;

  if (!username || !email || !password) {
    throw new ApiError(400, "All fields are required");
  }

  const existingUser = await User.findOne({ $or: [{ username }, { email }] });

  if (!existingUser) {
    throw new ApiError(409, "User already exists.");
  }

  const user = await User.create({
    username,
    email,
    password,
  });

  return user;
};

// Get all the data from user
// check the fields
// check user is present by username or email
// validate the password
// generate the access and refresh token
// return user, accesstoken, and refrehtoken

export const loginUser = async (userdata) => {
  const { username, email, password } = userdata;

  if ((!username && !email) || !password) {
    throw new ApiError(400, "Username/Email and password are required.");
  }

  const user = await User.findOne({
    $or: [{ username }, { email }],
  });

  if (!user) {
    throw new ApiError(404, "User not found.");
  }

  const validatedPassword = await user.comparePassword(password);

  if (!validatedPassword) {
    throw new ApiError(400, "Invalid credentials");
  }

  const { accessToken, refreshToken } = await generateAccessAndRefreshTokens(
    user._id,
  );

  const loggedUser = await User.findById(user._id).select(
    "-password -refreshToken",
  );

  return {
    user: loggedUser,
    accessToken,
    refreshToken,
  };
};
