import { Router } from "express";
import * as teoriasController from './../controller/teoriasController.js'

const router = Router();


router.get("/", teoriasController.listarTodos);
router.get("/:id", teoriasController.listarUm)
router.post("/", teoriasController.criar)
router.delete("/:id", teoriasController.apagar)
router.put("/:id", teoriasController.atualizar)

export default router;