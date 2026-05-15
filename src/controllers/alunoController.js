import conexao from "../config/db.js";

export const listar = async (req, res) => {
  let conn;
  try {
    conn = await conexao.getConnection();
    const [rows] = await conn.query(`
      SELECT a.id, a.nome, a.cpf, a.email, a.telefone,
             a.data_nascimento, a.status, a.turma_id,
             t.nome AS turma_nome
      FROM alunos a
      LEFT JOIN turmas t ON a.turma_id = t.id
    `);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ mensagem: "Erro ao listar alunos", erro: error.message });
  } finally {
    if (conn) conn.release();
  }
};

export const criar = async (req, res) => {
  let conn;
  try {
    const { nome, cpf, email, telefone, data_nascimento, turma_id, status } = req.body;
    if (!nome || !cpf)
      return res.status(400).json({ mensagem: "Nome e CPF são obrigatórios" });

    conn = await conexao.getConnection();
    const [existe] = await conn.query("SELECT id FROM alunos WHERE cpf = ?", [cpf]);
    if (existe.length > 0)
      return res.status(400).json({ mensagem: "CPF já cadastrado" });

    await conn.query(
      "INSERT INTO alunos (nome, cpf, email, telefone, data_nascimento, turma_id, status) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [nome, cpf, email, telefone, data_nascimento, turma_id || null, status || "ativo"]
    );
    res.status(201).json({ mensagem: "Aluno criado com sucesso" });
  } catch (error) {
    res.status(500).json({ mensagem: "Erro ao criar aluno", erro: error.message });
  } finally {
    if (conn) conn.release();
  }
};

export const atualizar = async (req, res) => {
  let conn;
  try {
    const { id } = req.params;
    const { nome, cpf, email, telefone, data_nascimento, turma_id, status } = req.body;
    conn = await conexao.getConnection();
    await conn.query(
      "UPDATE alunos SET nome = ?, cpf = ?, email = ?, telefone = ?, data_nascimento = ?, turma_id = ?, status = ? WHERE id = ?",
      [nome, cpf, email, telefone, data_nascimento, turma_id || null, status, id]
    );
    res.json({ mensagem: "Aluno atualizado com sucesso" });
  } catch (error) {
    res.status(500).json({ mensagem: "Erro ao atualizar aluno", erro: error.message });
  } finally {
    if (conn) conn.release();
  }
};

export const deletar = async (req, res) => {
  let conn;
  try {
    const { id } = req.params;
    conn = await conexao.getConnection();
    await conn.query("DELETE FROM alunos WHERE id = ?", [id]);
    res.json({ mensagem: "Aluno deletado com sucesso" });
  } catch (error) {
    res.status(500).json({ mensagem: "Erro ao deletar aluno", erro: error.message });
  } finally {
    if (conn) conn.release();
  }
};