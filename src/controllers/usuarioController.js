import conexao from "../config/db.js";
import bcrypt from "bcryptjs";

export const listar = async (req, res) => {
  let conn;
  try {
    conn = await conexao.getConnection();
    const [rows] = await conn.query("SELECT id, nome, email, perfil, criado_em FROM usuarios");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ mensagem: "Erro ao listar usuários", erro: error.message });
  } finally {
    if (conn) conn.release();
  }
};

export const criar = async (req, res) => {
  let conn;
  try {
    const { nome, email, senha, perfil } = req.body;
    if (!nome || !email || !senha)
      return res.status(400).json({ mensagem: "Nome, email e senha são obrigatórios" });

    conn = await conexao.getConnection();
    const [existe] = await conn.query("SELECT id FROM usuarios WHERE email = ?", [email]);
    if (existe.length > 0)
      return res.status(400).json({ mensagem: "Email já cadastrado" });

    const senhaCriptografada = await bcrypt.hash(senha, 10);
    await conn.query(
      "INSERT INTO usuarios (nome, email, senha, perfil) VALUES (?, ?, ?, ?)",
      [nome, email, senhaCriptografada, perfil || "admin"]
    );
    res.status(201).json({ mensagem: "Usuário criado com sucesso" });
  } catch (error) {
    res.status(500).json({ mensagem: "Erro ao criar usuário", erro: error.message });
  } finally {
    if (conn) conn.release();
  }
};

export const atualizar = async (req, res) => {
  let conn;
  try {
    const { id } = req.params;
    const { nome, email, perfil } = req.body;
    conn = await conexao.getConnection();
    await conn.query(
      "UPDATE usuarios SET nome = ?, email = ?, perfil = ? WHERE id = ?",
      [nome, email, perfil, id]
    );
    res.json({ mensagem: "Usuário atualizado com sucesso" });
  } catch (error) {
    res.status(500).json({ mensagem: "Erro ao atualizar usuário", erro: error.message });
  } finally {
    if (conn) conn.release();
  }
};

export const deletar = async (req, res) => {
  let conn;
  try {
    const { id } = req.params;
    conn = await conexao.getConnection();
    await conn.query("DELETE FROM usuarios WHERE id = ?", [id]);
    res.json({ mensagem: "Usuário deletado com sucesso" });
  } catch (error) {
    res.status(500).json({ mensagem: "Erro ao deletar usuário", erro: error.message });
  } finally {
    if (conn) conn.release();
  }
};