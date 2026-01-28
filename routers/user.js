import express from "express";
import authMiddleware from "../middlewares/user.js";
import authorizeRoles from "../middlewares/role.js";
const router = express.Router();

router.get("/admin", authMiddleware, authorizeRoles("admin"), (req, res) => {
  res.json({ message: "Admin data" });
});
router.get(
  "/user",
  authMiddleware,
  authorizeRoles("admin", "user"),
  (req, res) => {
    res.json({ message: "user data" });
  },
);

export default router;
