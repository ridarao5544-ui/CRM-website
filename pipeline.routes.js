
import { Router } from "express";
import { getPipeline, moveLead, getPipelineStats } from "../controllers/pipelineController.js";
import { protect } from "../middleware/auth.middleware.js";
const router = Router();
router.use(protect);
router.get("/",             getPipeline);
router.get("/stats",        getPipelineStats);
router.put("/:leadId/move", moveLead);
export default router;
