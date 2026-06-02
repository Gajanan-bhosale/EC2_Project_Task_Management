import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
// import errorMiddleware from "./middlewares/errorMiddleware.js";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import authRoute from "./api/user/user.route.js";
import taskRoute from "./api/task/task.route.js";

dotenv.config();

connectDB();

const app = express();

app.use(express.json());

app.use(cors());

app.use(cookieParser());

app.use("/api/v1/auth", authRoute);
app.use("/api/v1/task", taskRoute);

// app.use(errorMiddleware);

const PORT = process.env.PORT;

if (!PORT) {
  throw new Error("CRITICAL: PORT environment variable is missing.");
}

app.listen(PORT, () => {
  console.log(`Server is running on PORT ${PORT}`);
});
