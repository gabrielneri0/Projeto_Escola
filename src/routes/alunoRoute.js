import { Router } from "express";
import { listar, criar, atualizar, deletar } from "../controllers/alunoController.js";
import { autenticar } from "../middlewares/authMiddleware.js";

const router = Router();

/**
 * @swagger
 * /alunos:
 *   get:
 *     summary: Lista todos os alunos (com nome da turma via LEFT JOIN)
 *     tags: [Alunos]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Lista de alunos
 */
router.get("/", autenticar, listar);

/**
 * @swagger
 * /alunos:
 *   post:
 *     summary: Cadastra um novo aluno
 *     tags: [Alunos]
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nome, cpf]
 *             properties:
 *               nome: { type: string }
 *               cpf: { type: string }
 *               email: { type: string }
 *               telefone: { type: string }
 *               data_nascimento: { type: string, format: date }
 *               turma_id: { type: integer }
 *               status: { type: string, example: "ativo" }
 *     responses:
 *       201:
 *         description: Aluno criado
 */
router.post("/", autenticar, criar);
router.put("/:id", autenticar, atualizar);
router.delete("/:id", autenticar, deletar);

export default router;