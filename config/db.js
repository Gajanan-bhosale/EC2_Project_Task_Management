import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

// 1. Fail early if configuration is missing
const dbUri = process.env.MONGODB_URL;

if (!dbUri) {
  throw new Error("CRITICAL: MONGODB_URL environment varaible is missing");
}

const mongooseOptions = {
  autoIndex: false, // Prevent production drops by disabling automatic index builds
  serverSelectionTimeoutMS: 5000, // Fail fast instead of hanging if the databse id down
};

const connectDB = async () => {
  try {
    await mongoose.connect(dbUri, mongooseOptions);
    console.log("MongoDB connected successfully");
  } catch (err) {
    console.error("Failed to connect MongoDB Database", err.message);
    process.exit(1);
  }
};

mongoose.connection.on("disconnected", () => {
  console.warn("MongoDB lost connection. Attempting to reconnect...");
});

mongoose.connection.on("error", (err) => {
  console.error(`Databse connection error: ${err.message}`);
});

export default connectDB;
