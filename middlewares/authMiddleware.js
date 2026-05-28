import User from "../api/user/user.model.js";
import jwt from "jsonwebtoken";

const authMiddleware = async (req, res, next) => {
  try {
    const token =
      req.cookies?.refreshToken ||
      req.headers.authorization?.replace("Bearer ", "");

    // Check token
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Token not provided",
      });
    }

    // Verify token
    const decodedToken = jwt.verify(token, process.env.SECRET_ACCESS_TOKEN);

    // Find user
    const user = await User.findById(decodedToken._id).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Attach user to request
    req.user = user;

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};

export default authMiddleware;
