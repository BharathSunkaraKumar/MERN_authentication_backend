import express from "express";
import { login, register, profile } from "../controllers/user.js";
import authMiddleware from "../middlewares/user.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/profile", authMiddleware, profile);

export default router;
