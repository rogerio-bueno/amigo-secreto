// Lista de amigos
const listaDeAmigos = []

// Função para adicionar amigo
function adicionarAmigo() {
  const input = document.getElementById("amigo")
  const nome = input.value.trim()
  limparMensagem()

  if (nome === "") {
    mostrarMensagem("Por favor, digite um nome válido.", "erro")
    return
  }

  if (listaDeAmigos.includes(nome)) {
    mostrarMensagem("Esse nome já foi adicionado!", "erro")
    return
  }

  listaDeAmigos.push(nome)
  atualizarLista()
  input.value = ""
  input.focus()
  mostrarMensagem("Nome adicionado com sucesso! ✅", "sucesso")
}

// Função para atualizar a lista visual
function atualizarLista() {
  const ul = document.getElementById("listaAmigos")
  ul.innerHTML = ""

  listaDeAmigos.forEach((amigo, index) => {
    const li = document.createElement("li")
    li.textContent = amigo + " "

    const botaoRemover = document.createElement("button")
    botaoRemover.textContent = "❌"
    botaoRemover.style.marginLeft = "10px"
    botaoRemover.onclick = () => removerAmigo(index)

    li.appendChild(botaoRemover)
    ul.appendChild(li)
  })
}

// Função para remover amigo
function removerAmigo(index) {
  listaDeAmigos.splice(index, 1)
  atualizarLista()
  mostrarMensagem("Amigo removido!", "sucesso")
}

// Função para sortear amigo
function sortearAmigo() {
  const resultado = document.getElementById("resultado")
  resultado.innerHTML = ""
  limparMensagem()

  if (listaDeAmigos.length < 3) {
    mostrarMensagem("Adicione pelo menos 3 amigos para sortear!", "erro")
    return
  }

  const indiceSorteado = Math.floor(Math.random() * listaDeAmigos.length)
  const nomeSorteado = listaDeAmigos[indiceSorteado]

  resultado.innerHTML = `<li>O amigo secreto sorteado foi: <strong>${nomeSorteado}</strong></li>`
  mostrarMensagem("Sorteio realizado com sucesso! 🎉", "sucesso")

  const botaoNovo = document.getElementById("novoSorteio")
  botaoNovo.classList.remove("d-none")
}

// Função para novo sorteio
function novoSorteio() {
  const resultado = document.getElementById("resultado")
  resultado.innerHTML = ""
  const botaoNovo = document.getElementById("novoSorteio")
  botaoNovo.classList.add("d-none")
  limparMensagem()
}

// Função para mostrar mensagem
function mostrarMensagem(texto, tipo) {
  let msg = document.getElementById("mensagem")
  if (!msg) {
    msg = document.createElement("div")
    msg.id = "mensagem"
    document.querySelector(".input-section").appendChild(msg)
  }

  msg.textContent = texto
  msg.className = tipo
  msg.style.display = "block"
}

// Função para limpar mensagem
function limparMensagem() {
  const msg = document.getElementById("mensagem")
  if (msg) {
    msg.style.display = "none"
  }
}

// Event listeners quando o DOM carregar
document.addEventListener("DOMContentLoaded", () => {
  const btnAdicionar = document.getElementById("btnAdicionar")
  const btnSortear = document.getElementById("btnSortear")
  const btnNovo = document.getElementById("novoSorteio")
  const inputAmigo = document.getElementById("amigo")

  // Adicionar amigo
  btnAdicionar.addEventListener("click", adicionarAmigo)

  // Sortear amigo
  btnSortear.addEventListener("click", sortearAmigo)

  // Novo sorteio
  btnNovo.addEventListener("click", novoSorteio)

  // Enter no input
  inputAmigo.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      adicionarAmigo()
    }
  })

  // Focus inicial no input
  inputAmigo.focus()
})
