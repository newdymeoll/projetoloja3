const botaoTema = document.querySelector("#botao-tema");
const body = document.body;

// Verifica se o usuário já tinha salvo a preferência antes
const modoEscuroSalvo = localStorage.getItem("modo-escuro");

if (modoEscuroSalvo === "ativo") {
    body.classList.add("dark");
}

// Alterna o tema ao clicar no botão
botaoTema.addEventListener("click", () => {
    body.classList.toggle("dark");

    // Salva a preferência no navegador
    if (body.classList.contains("dark")) {
        localStorage.setItem("modo-escuro", "ativo");
    } else {
        localStorage.setItem("modo-escuro", "inativo");
    }
});
