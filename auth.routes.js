
import { Router } from "express";
import { register, login, getMe, updateProfile, changePassword, getAgents, verifyLogin } from "../controllers/authController.js";
import { protect, adminOnly } from "../middleware/auth.middleware.js";

const router = Router();
router.post("/register",         register);
router.post("/login",            login);
router.get("/me",                protect, getMe);
router.get("/agents",            protect, adminOnly, getAgents);
router.get("/verify-login", verifyLogin);
router.put("/update-profile",    protect, updateProfile);
router.put("/change-password",   protect, changePassword);
export default router;

