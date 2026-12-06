import { Router } from "express";
import * as resenhaController from "../controllers/resenhaController";

const router = Router();
router.get("/", resenhaController.recuperarTodos);
router.post("/", resenhaController.cadastrar);
router.put("/:id", resenhaController.atualizarPorId);
router.get("/:id", resenhaController.recuperarPorId);
router.delete("/:id", resenhaController.removerPorId);
export default router;
