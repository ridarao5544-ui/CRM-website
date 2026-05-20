
import { Router } from "express";
import { getAll, getOne, create, update, updateStatus, remove } from "../controllers/leadController.js";
import { protect, adminOnly } from "../middleware/auth.middleware.js";
const router = Router();
router.use(protect);
router.get("/",           getAll);
router.get("/:id",        getOne);
router.post("/",          create);
router.put("/:id",        update);
router.put("/:id/status", updateStatus);
router.delete("/:id",     adminOnly, remove);
export default router;

