import { Router } from "express";
import { listar, criar, atualizar, deletar } from "../controllers/disciplinaController.js";
import { autenticar } from "../middlewares/authMiddleware.js";

const router = Router();

/**
 * @swagger
 * /disciplinas:
 *   get:
 *     summary: Lista todas as disciplinas
 *     tags: [Disciplinas]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Lista de disciplinas
 */
router.get("/", autenticar, listar);

/**
 * @swagger
 * /disciplinas:
 *   post:
 *     summary: Cadastra uma nova disciplina
 *     tags: [Disciplinas]
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nome, carga_horaria]
 *             properties:
 *               nome: { type: string }
 *               carga_horaria: { type: integer }
 *     responses:
 *       201:
 *         description: Disciplina criada
 */
router.post("/", autenticar, criar);
router.put("/:id", autenticar, atualizar);
router.delete("/:id", autenticar, deletar);

export default router;