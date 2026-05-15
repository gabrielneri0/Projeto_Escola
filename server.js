import app from "./src/app.js";// Importa o app que configuramos acima
import dotenv from "dotenv";

dotenv.config();

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(` Servidor rodando em: http://localhost:${PORT}`);
  console.log(` Documentação: http://localhost:${PORT}/api-docs`);
});