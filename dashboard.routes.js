
import { Router } from "express";
import { getStats, getSummary } from "../controllers/dashboardController.js";
import { protect } from "../middleware/auth.middleware.js";

const router = Router();

router.use(protect);

router.get("/stats",   getStats);
router.get("/summary", getSummary);

export default router;

