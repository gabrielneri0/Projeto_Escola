import { Router } from "express";
import { listar, criar, atualizar, deletar } from "../controllers/turmaController.js";
import { autenticar } from "../middlewares/authMiddleware.js";

const router = Router();

/**
 * @swagger
 * /turmas:
 *   get:
 *     summary: Lista todas as turmas (com nome do professor via LEFT JOIN)
 *     tags: [Turmas]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Lista de turmas
 */
router.get("/", autenticar, listar);

/**
 * @swagger
 * /turmas:
 *   post:
 *     summary: Cadastra uma nova turma
 *     tags: [Turmas]
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nome, ano_letivo]
 *             properties:
 *               nome: { type: string }
 *               ano_letivo: { type: integer }
 *               professor_id: { type: integer }
 *     responses:
 *       201:
 *         description: Turma criada
 */
router.post("/", autenticar, criar);
router.put("/:id", autenticar, atualizar);
router.delete("/:id", autenticar, deletar);

export default router;