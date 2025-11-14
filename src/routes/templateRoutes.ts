import { Router } from "express";
import {
  createTemplateHandler,
  deleteTemplateHandler,
  getTemplateById,
  getTemplates,
  updateTemplateHandler,
} from "../controllers/templateController";

const router = Router();

router.get("/", getTemplates);
router.get("/:id", getTemplateById);
router.post("/", createTemplateHandler);
router.put("/:id", updateTemplateHandler);
router.delete("/:id", deleteTemplateHandler);

export default router;
