import express from "express";
import cors from "cors";
import connectDB from "./config/db";
import errorMiddleware from "./middlewares/errorMiddleware";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";

dotenv.config();

connectDB();

const app = express();

app.use(express.json());

app.use(cors());

app.use(cookieParser());

app.use(errorMiddleware);
const PORT = process.env.PORT;

if (!PORT) {
  throw new Error("CRITICAL: PORT environment variable is missing.");
}

app.listen(PORT, () => {
  console.log(`Server is running on PORT ${PORT}`);
});
