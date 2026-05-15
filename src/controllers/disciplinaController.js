import conexao from "../config/db.js";

export const listar = async (req, res) => {
  let conn;
  try {
    conn = await conexao.getConnection();
    const [rows] = await conn.query("SELECT * FROM disciplinas");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ mensagem: "Erro ao listar disciplinas", erro: error.message });
  } finally {
    if (conn) conn.release();
  }
};

export const criar = async (req, res) => {
  let conn;
  try {
    const { nome, carga_horaria } = req.body;
    if (!nome || !carga_horaria)
      return res.status(400).json({ mensagem: "Nome e carga horária são obrigatórios" });

    conn = await conexao.getConnection();
    await conn.query(
      "INSERT INTO disciplinas (nome, carga_horaria) VALUES (?, ?)",
      [nome, carga_horaria]
    );
    res.status(201).json({ mensagem: "Disciplina criada com sucesso" });
  } catch (error) {
    res.status(500).json({ mensagem: "Erro ao criar disciplina", erro: error.message });
  } finally {
    if (conn) conn.release();
  }
};

export const atualizar = async (req, res) => {
  let conn;
  try {
    const { id } = req.params;
    const { nome, carga_horaria } = req.body;
    conn = await conexao.getConnection();
    await conn.query(
      "UPDATE disciplinas SET nome = ?, carga_horaria = ? WHERE id = ?",
      [nome, carga_horaria, id]
    );
    res.json({ mensagem: "Disciplina atualizada com sucesso" });
  } catch (error) {
    res.status(500).json({ mensagem: "Erro ao atualizar disciplina", erro: error.message });
  } finally {
    if (conn) conn.release();
  }
};

export const deletar = async (req, res) => {
  let conn;
  try {
    const { id } = req.params;
    conn = await conexao.getConnection();
    await conn.query("DELETE FROM disciplinas WHERE id = ?", [id]);
    res.json({ mensagem: "Disciplina deletada com sucesso" });
  } catch (error) {
    res.status(500).json({ mensagem: "Erro ao deletar disciplina", erro: error.message });
  } finally {
    if (conn) conn.release();
  }
};