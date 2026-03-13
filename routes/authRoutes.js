import express from "express";
import {
  registerUser,
  loginUser,
  getProfile,
  getUsers,
} from "../controllers/authController.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/getusers", getUsers);
router.get("/profile", getProfile);

export default router;
