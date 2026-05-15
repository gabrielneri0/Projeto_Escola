import { Router } from "express";
import { listar, criar, atualizar, deletar } from "../controllers/notaController.js";
import { autenticar } from "../middlewares/authMiddleware.js";

const router = Router();

/**
 * @swagger
 * /notas:
 *   get:
 *     summary: Lista todas as notas (com nome do aluno e disciplina via INNER JOIN)
 *     tags: [Notas]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Lista de notas
 */
router.get("/", autenticar, listar);

/**
 * @swagger
 * /notas:
 *   post:
 *     summary: Cadastra uma nova nota
 *     tags: [Notas]
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [aluno_id, disciplina_id, nota, bimestre]
 *             properties:
 *               aluno_id: { type: integer }
 *               disciplina_id: { type: integer }
 *               nota: { type: number }
 *               bimestre: { type: string, example: "1º bimestre" }
 *               observacao: { type: string }
 *     responses:
 *       201:
 *         description: Nota criada
 */
router.post("/", autenticar, criar);
router.put("/:id", autenticar, atualizar);
router.delete("/:id", autenticar, deletar);

export default router;