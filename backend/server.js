require('dotenv').config();
const express = require('express');
const cors = require("cors");

const tarefaRoutes = require("./src/routes/tarefa.routes");

const app = express();

app.use(express.json());
app.use(cors());

app.use(tarefaRoutes);

app.get("/", (req, res) => {
  res.send("Servidor funcionando");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});