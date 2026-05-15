import request from "supertest";
import app from "../server.js";

// Token gerado via /auth/login (substitua por um válido em ambiente real)
let token = "";

describe("Auth", () => {
  test("POST /auth/registrar - deve registrar usuário", async () => {
    const res = await request(app).post("/auth/registrar").send({
      nome: "Teste",
      email: `teste${Date.now()}@email.com`,
      senha: "123456"
    });
    expect([201, 400]).toContain(res.statusCode);
  });

  test("POST /auth/login - deve retornar erro com senha incorreta", async () => {
    const res = await request(app).post("/auth/login").send({
      email: "naoeexiste@email.com",
      senha: "errada"
    });
    expect([401, 404]).toContain(res.statusCode);
  });

  test("POST /auth/login - deve fazer login e retornar token", async () => {
    // Primeiro registra
    const email = `login${Date.now()}@email.com`;
    await request(app).post("/auth/registrar").send({
      nome: "Login Teste",
      email,
      senha: "123456"
    });

    const res = await request(app).post("/auth/login").send({ email, senha: "123456" });
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("token");
    token = res.body.token;
  });
});

describe("Alunos", () => {
  test("GET /alunos - deve retornar 401 sem token", async () => {
    const res = await request(app).get("/alunos");
    expect(res.statusCode).toBe(401);
  });

  test("GET /alunos - deve listar alunos com token", async () => {
    if (!token) return;
    const res = await request(app)
      .get("/alunos")
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test("POST /alunos - deve retornar erro sem nome", async () => {
    if (!token) return;
    const res = await request(app)
      .post("/alunos")
      .set("Authorization", `Bearer ${token}`)
      .send({ cpf: "000.000.000-00" });
    expect(res.statusCode).toBe(400);
  });
});

describe("Disciplinas", () => {
  test("POST /disciplinas - deve retornar erro sem carga horária", async () => {
    if (!token) return;
    const res = await request(app)
      .post("/disciplinas")
      .set("Authorization", `Bearer ${token}`)
      .send({ nome: "Matemática" });
    expect(res.statusCode).toBe(400);
  });

  test("GET /disciplinas - deve retornar status 200", async () => {
    if (!token) return;
    const res = await request(app)
      .get("/disciplinas")
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toBe(200);
  });
});

describe("Professores", () => {
  test("GET /professores - deve retornar status 200", async () => {
    if (!token) return;
    const res = await request(app)
      .get("/professores")
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toBe(200);
  });

  test("POST /professores - deve retornar erro sem nome", async () => {
    if (!token) return;
    const res = await request(app)
      .post("/professores")
      .set("Authorization", `Bearer ${token}`)
      .send({ email: "prof@email.com" });
    expect(res.statusCode).toBe(400);
  });
});

describe("Turmas", () => {
  test("GET /turmas - deve retornar status 200", async () => {
    if (!token) return;
    const res = await request(app)
      .get("/turmas")
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toBe(200);
  });
});

describe("Notas", () => {
  test("GET /notas - deve retornar status 200", async () => {
    if (!token) return;
    const res = await request(app)
      .get("/notas")
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toBe(200);
  });

  test("POST /notas - deve retornar erro sem campos obrigatórios", async () => {
    if (!token) return;
    const res = await request(app)
      .post("/notas")
      .set("Authorization", `Bearer ${token}`)
      .send({ nota: 8.5 });
    expect(res.statusCode).toBe(400);
  });
});