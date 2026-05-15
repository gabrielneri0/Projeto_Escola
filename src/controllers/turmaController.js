import conexao from "../config/db.js";

export const listar = async (req, res) => {
  let conn;
  try {
    conn = await conexao.getConnection();
    const [rows] = await conn.query(`
      SELECT t.id, t.nome, t.ano_letivo, t.professor_id,
             p.nome AS professor_nome
      FROM turmas t
      LEFT JOIN professores p ON t.professor_id = p.id
    `);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ mensagem: "Erro ao listar turmas", erro: error.message });
  } finally {
    if (conn) conn.release();
  }
};

export const criar = async (req, res) => {
  let conn;
  try {
    const { nome, ano_letivo, professor_id } = req.body;
    if (!nome || !ano_letivo)
      return res.status(400).json({ mensagem: "Nome e ano letivo são obrigatórios" });

    conn = await conexao.getConnection();
    await conn.query(
      "INSERT INTO turmas (nome, ano_letivo, professor_id) VALUES (?, ?, ?)",
      [nome, ano_letivo, professor_id || null]
    );
    res.status(201).json({ mensagem: "Turma criada com sucesso" });
  } catch (error) {
    res.status(500).json({ mensagem: "Erro ao criar turma", erro: error.message });
  } finally {
    if (conn) conn.release();
  }
};

export const atualizar = async (req, res) => {
  let conn;
  try {
    const { id } = req.params;
    const { nome, ano_letivo, professor_id } = req.body;
    conn = await conexao.getConnection();
    await conn.query(
      "UPDATE turmas SET nome = ?, ano_letivo = ?, professor_id = ? WHERE id = ?",
      [nome, ano_letivo, professor_id || null, id]
    );
    res.json({ mensagem: "Turma atualizada com sucesso" });
  } catch (error) {
    res.status(500).json({ mensagem: "Erro ao atualizar turma", erro: error.message });
  } finally {
    if (conn) conn.release();
  }
};

export const deletar = async (req, res) => {
  let conn;
  try {
    const { id } = req.params;
    conn = await conexao.getConnection();
    await conn.query("DELETE FROM turmas WHERE id = ?", [id]);
    res.json({ mensagem: "Turma deletada com sucesso" });
  } catch (error) {
    res.status(500).json({ mensagem: "Erro ao deletar turma", erro: error.message });
  } finally {
    if (conn) conn.release();
  }
};