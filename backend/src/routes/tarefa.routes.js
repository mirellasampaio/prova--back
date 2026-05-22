const express = require("express");
const router = express.Router();

const tarefaControllers = require("../controllers/tarefa.controllers");

router.post("/tarefa", tarefaControllers.cadastrar);
router.get("/tarefa", tarefaControllers.listar);
router.delete("/tarefa/:id", tarefaControllers.excluir);

module.exports = router;