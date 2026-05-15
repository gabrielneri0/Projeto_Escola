import conexao from "../config/db.js";

export const listar = async (req, res) => {
  let conn;
  try {
    conn = await conexao.getConnection();
    const [rows] = await conn.query(`
      SELECT n.id, n.nota, n.bimestre, n.observacao,
             a.nome AS aluno_nome,
             d.nome AS disciplina_nome
      FROM notas n
      INNER JOIN alunos a ON n.aluno_id = a.id
      INNER JOIN disciplinas d ON n.disciplina_id = d.id
    `);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ mensagem: "Erro ao listar notas", erro: error.message });
  } finally {
    if (conn) conn.release();
  }
};

export const criar = async (req, res) => {
  let conn;
  try {
    const { aluno_id, disciplina_id, nota, bimestre, observacao } = req.body;
    if (!aluno_id || !disciplina_id || nota === undefined || !bimestre)
      return res.status(400).json({ mensagem: "aluno_id, disciplina_id, nota e bimestre são obrigatórios" });

    conn = await conexao.getConnection();
    await conn.query(
      "INSERT INTO notas (aluno_id, disciplina_id, nota, bimestre, observacao) VALUES (?, ?, ?, ?, ?)",
      [aluno_id, disciplina_id, nota, bimestre, observacao || null]
    );
    res.status(201).json({ mensagem: "Nota criada com sucesso" });
  } catch (error) {
    res.status(500).json({ mensagem: "Erro ao criar nota", erro: error.message });
  } finally {
    if (conn) conn.release();
  }
};

export const atualizar = async (req, res) => {
  let conn;
  try {
    const { id } = req.params;
    const { aluno_id, disciplina_id, nota, bimestre, observacao } = req.body;
    conn = await conexao.getConnection();
    await conn.query(
      "UPDATE notas SET aluno_id = ?, disciplina_id = ?, nota = ?, bimestre = ?, observacao = ? WHERE id = ?",
      [aluno_id, disciplina_id, nota, bimestre, observacao, id]
    );
    res.json({ mensagem: "Nota atualizada com sucesso" });
  } catch (error) {
    res.status(500).json({ mensagem: "Erro ao atualizar nota", erro: error.message });
  } finally {
    if (conn) conn.release();
  }
};

export const deletar = async (req, res) => {
  let conn;
  try {
    const { id } = req.params;
    conn = await conexao.getConnection();
    await conn.query("DELETE FROM notas WHERE id = ?", [id]);
    res.json({ mensagem: "Nota deletada com sucesso" });
  } catch (error) {
    res.status(500).json({ mensagem: "Erro ao deletar nota", erro: error.message });
  } finally {
    if (conn) conn.release();
  }
};