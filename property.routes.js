
import { Router } from "express";
import { getAll, getOne, create, update, remove, uploadImages } from "../controllers/propertyController.js";
import { protect, adminOnly } from "../middleware/auth.middleware.js";
const router = Router();
router.use(protect);
router.get("/",          getAll);
router.get("/:id",       getOne);
router.post("/",         create);
router.put("/:id",       update);
router.delete("/:id",    adminOnly, remove);
export default router;

