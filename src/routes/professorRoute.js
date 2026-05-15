import { Router } from "express";
import { listar, criar, atualizar, deletar } from "../controllers/professorController.js";
import { autenticar } from "../middlewares/authMiddleware.js";

const router = Router();

/**
 * @swagger
 * /professores:
 *   get:
 *     summary: Lista todos os professores
 *     tags: [Professores]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Lista de professores
 */
router.get("/", listar);

/**
 * @swagger
 * /professores:
 *   post:
 *     summary: Cadastra um novo professor
 *     tags: [Professores]
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nome]
 *             properties:
 *               nome: { type: string }
 *               email: { type: string }
 *               telefone: { type: string }
 *               especialidade: { type: string }
 *     responses:
 *       201:
 *         description: Professor criado
 */
router.post("/",  criar);
router.put("/:id", autenticar, atualizar);
router.delete("/:id", autenticar, deletar);

export default router;