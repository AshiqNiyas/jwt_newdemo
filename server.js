import express from "express";
import cors from "cors";
import authRouter from "./routes/authRoutes.js";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use("/auth", authRouter);

mongoose.connect(process.env.MONGO_URI).then(() => {
  console.log(`Connected to database`);
  app.listen(5000, () => {
    console.log(`Server running on port 5000`);
  });
});
