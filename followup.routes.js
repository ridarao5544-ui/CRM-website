
import { Router } from "express";
import { getAll, getOne, getToday, create, update, markDone, remove } from "../controllers/followupController.js";
import { protect } from "../middleware/auth.middleware.js";
const router = Router();
router.use(protect);
router.get("/",          getAll);
router.get("/today",     getToday);
router.get("/:id",       getOne);
router.post("/",         create);
router.put("/:id",       update);
router.put("/:id/done",  markDone);
router.delete("/:id",    remove);
export default router;

