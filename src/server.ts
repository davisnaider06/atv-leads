import { app } from "./app";

const PORT = 3000;

app.listen(PORT, function () {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});