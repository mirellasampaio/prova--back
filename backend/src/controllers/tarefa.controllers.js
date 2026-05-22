const prisma = require("../data/prisma");

const cadastrar = async (req, res) => {
  try {
    const { nome, inicio, fim, descricao, imagem } = req.body;

    const tarefa = await prisma.tarefa.create({
      data: {
        nome,
        inicio,
        fim,
        descricao,
        imagem,
      },
    });

    res.status(201).json(tarefa);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: error.message });
  }
};


const listar = async (req, res) => {
  try {
    const tarefa = await prisma.tarefa.findMany({
      orderBy: { id: "desc" }
    });

    res.status(200).json(tarefa);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const excluir = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.tarefa.delete({
      where: { id: Number(id) },
    });

    res.status(200).json({ message: "Tarefa excluída com sucesso" });
  } catch (error) {
    res.status(404).json({ error: "Tarefa não encontrada" });
  }
};

module.exports = {
  cadastrar,
  listar,
  excluir,
};