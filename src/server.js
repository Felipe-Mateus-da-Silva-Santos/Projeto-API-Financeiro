import "dotenv/config";
import app from "./app.js";
import { conectar, desconectar } from "./config/database.js";

const PORT = 3000;

async function iniciarServidor() {
  await conectar();

  const servidor = app.listen(PORT, () => {
    console.log(`API rodando em http://localhost:${PORT}`);
  });

  async function encerrar() {
    servidor.close(async () => {
      await desconectar();
      process.exit(0);
    });
  }

  process.once("SIGINT", encerrar);
  process.once("SIGTERM", encerrar);
}

iniciarServidor().catch((erro) => {
  console.error("Falha ao iniciar a API:", erro.message);
  process.exit(1);
});
