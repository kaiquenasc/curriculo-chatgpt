function alternarTema() {
  const body = document.body;
  const botao = document.querySelector("header button");

  body.classList.toggle("dark-mode");

  if (body.classList.contains("dark-mode")) {
    botao.textContent = "☀️ Tema Claro";
  } else {
    botao.textContent = "🌙 Tema Escuro";
  }
}