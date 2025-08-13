// Array para armazenar os nomes dos amigos
let listaAmigos = [];

// Função para adicionar amigo à lista
function adicionarAmigo() {
  const input = document.getElementById("amigo");
  const nome = input.value.trim();

  // Validação
  if (nome === "") {
    alert("Por favor, digite um nome.");
    return;
  }
  if (listaAmigos.includes(nome)) {
    alert("Este nome já foi adicionado.");
    return;
  }

  // Adiciona o nome ao array
  listaAmigos.push(nome);
  input.value = ""; // limpa o campo

  atualizarListaAmigos();
}

// Função para exibir os nomes na tela
function atualizarListaAmigos() {
  const ul = document.getElementById("listaAmigos");
  ul.innerHTML = ""; // limpa a lista

  listaAmigos.forEach(amigo => {
    const li = document.createElement("li");
    li.textContent = amigo;
    ul.appendChild(li);
  });
}

// Função para sortear um amigo aleatório
function sortearAmigo() {
  const resultadoUl = document.getElementById("resultado");
  resultadoUl.innerHTML = "";

  if (listaAmigos.length < 2) {
    alert("Adicione pelo menos dois amigos para sortear.");
    return;
  }

  // Escolhe um amigo aleatório
  const indiceSorteado = Math.floor(Math.random() * listaAmigos.length);
  const amigoSorteado = listaAmigos[indiceSorteado];

  // Mostra o resultado
  const li = document.createElement("li");
  li.textContent = `O amigo secreto sorteado é: ${amigoSorteado}`;
  resultadoUl.appendChild(li);
}
