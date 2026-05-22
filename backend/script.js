function pegarTarefa() {
  return JSON.parse(localStorage.getItem("tarefa")) || [];
}

function salvarBanco(tarefa) {
  localStorage.setItem("tarefas", JSON.stringify(tarefa));
}

function salvar() {
  const tarefa = pegar();

  tarefa.push({
    id: Date.now(),
    nome: nome.value,
    inicio: inicio.value,
    fim: fim.value,
    descricao: descricao.value,
    imagem: imagem.value || "https://via.placeholder.com/300"
  });

  salvarBanco(tarefa);
  listar();
}

function listar() {
  const lista = document.getElementById("lista");
  const tarefa = pegar();

  lista.innerHTML = "";

  tarefa.forEach(t => {
    lista.innerHTML += `
      <div class="card">
        <img src="${t.imagem}" style="width:100%; border-radius:10px;">

        <h3>${t.nome}</h3>
        <p>${t.inicio} até ${t.fim}</p>

        <button onclick="ver(${t.id})">Ver</button>
        <button onclick="excluir(${t.id})">Excluir</button>
      </div>
    `;
  });
}

function excluir(id) {
  let tarefa = pegarTarefa();

  tarefa = tarefa.filter(t => t.id !== id);

  salvarBanco(tarefa);
  listar();
}

function ver(id) {
  const tarefa = pegarTarefa();
  const tarefa = tarefa.find(t => t.id === id);

  if (tarefa) {
    alert(tarefa.descricao || "Sem descrição");
  }
}
function limpar() {
  document.getElementById("nome").value = "";
  document.getElementById("inicio").value = "";
  document.getElementById("fim").value = "";
  document.getElementById("descricao").value = "";
}

document.addEventListener("DOMContentLoaded", listar);