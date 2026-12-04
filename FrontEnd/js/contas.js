// modal
const modal = document.getElementById("cadastro_modal");
const btnAbrir = document.getElementById("btn-abrir");
const btnFechar = document.getElementById("btn-fechar");
const form = document.getElementById("form_usuario");

function abrirModal() {
    modal.style.display = "flex";
    console.log("teste")
}

function fecharModal() {
    modal.style.display = "none";
    form.reset()
}

btnAbrir.addEventListener("click", abrirModal);
btnFechar.addEventListener("click", fecharModal);

modal.addEventListener("click", (event) => {
    if (event.target === modal) fecharModal();
})

// verificar valores
form.addEventListener("submit", (event) => {
    event.preventDefault();
    const dados = Object.fromEntries(new FormData(form));

    console.log(dados)
    fecharModal();
})

