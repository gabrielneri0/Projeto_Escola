import conexao from "../config/db.js";

export const listar = async (req, res) => {
  let conn;
  try {
    conn = await conexao.getConnection();
    const [rows] = await conn.query("SELECT * FROM professores");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ mensagem: "Erro ao listar professores", erro: error.message });
  } finally {
    if (conn) conn.release();
  }
};

export const criar = async (req, res) => {
  let conn;
  try {
    const { nome, email, telefone, especialidade } = req.body;
    if (!nome)
      return res.status(400).json({ mensagem: "Nome é obrigatório" });

    conn = await conexao.getConnection();
    await conn.query(
      "INSERT INTO professores (nome, email, telefone, especialidade) VALUES (?, ?, ?, ?)",
      [nome, email, telefone, especialidade]
    );
    res.status(201).json({ mensagem: "Professor criado com sucesso" });
  } catch (error) {
    res.status(500).json({ mensagem: "Erro ao criar professor", erro: error.message });
  } finally {
    if (conn) conn.release();
  }
};

export const atualizar = async (req, res) => {
  let conn;
  try {
    const { id } = req.params;
    const { nome, email, telefone, especialidade } = req.body;
    conn = await conexao.getConnection();
    await conn.query(
      "UPDATE professores SET nome = ?, email = ?, telefone = ?, especialidade = ? WHERE id = ?",
      [nome, email, telefone, especialidade, id]
    );
    res.json({ mensagem: "Professor atualizado com sucesso" });
  } catch (error) {
    res.status(500).json({ mensagem: "Erro ao atualizar professor", erro: error.message });
  } finally {
    if (conn) conn.release();
  }
};

export const deletar = async (req, res) => {
  let conn;
  try {
    const { id } = req.params;
    conn = await conexao.getConnection();
    await conn.query("DELETE FROM professores WHERE id = ?", [id]);
    res.json({ mensagem: "Professor deletado com sucesso" });
  } catch (error) {
    res.status(500).json({ mensagem: "Erro ao deletar professor", erro: error.message });
  } finally {
    if (conn) conn.release();
  }
};