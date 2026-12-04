// tela de cadastro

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

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const dados = Object.fromEntries(new FormData(form));
    console.log(dados);
    fecharModal();
})

// mostrar usuarios

const ROTULOS_TIPO = {
    ADMINISTRADOR: "Administrador",
    COZINHA: "Cozinha",
    GARCOM: "Garçom",
    ATENDENTE: "Atendente"
};

// dados de teste
let usuarios = [
    { codigo: 10, nome: "João Limão", tipo: "GARCOM", email: "joao@limao.com", ativo: true },
    { codigo: 20, nome: "Raimundo Moura", tipo: "ATENDENTE", email: "rai@bar.com", ativo: true },
    { codigo: 30, nome: "Maria Alice", tipo: "COZINHA", email: "maria@bar.com", ativo: true },
    { codigo: 10, nome: "João Limão", tipo: "GARCOM", email: "joao@limao.com", ativo: true },
    { codigo: 20, nome: "Raimundo Moura", tipo: "ATENDENTE", email: "rai@bar.com", ativo: true },
    { codigo: 30, nome: "Maria Alice", tipo: "COZINHA", email: "maria@bar.com", ativo: true },
    { codigo: 10, nome: "João Limão", tipo: "GARCOM", email: "joao@limao.com", ativo: true },
    { codigo: 20, nome: "Raimundo Moura", tipo: "ATENDENTE", email: "rai@bar.com", ativo: true },
    { codigo: 30, nome: "Maria Alice", tipo: "COZINHA", email: "maria@bar.com", ativo: true },
    { codigo: 10, nome: "João Limão", tipo: "GARCOM", email: "joao@limao.com", ativo: true },
    { codigo: 20, nome: "Raimundo Moura", tipo: "ATENDENTE", email: "rai@bar.com", ativo: true },
    { codigo: 30, nome: "Maria Alice", tipo: "COZINHA", email: "maria@bar.com", ativo: true },
    { codigo: 10, nome: "João Limão", tipo: "GARCOM", email: "joao@limao.com", ativo: true },
    { codigo: 20, nome: "Raimundo Moura", tipo: "ATENDENTE", email: "rai@bar.com", ativo: true },
    { codigo: 30, nome: "Maria Alice", tipo: "COZINHA", email: "maria@bar.com", ativo: true },
    { codigo: 10, nome: "João Limão", tipo: "GARCOM", email: "joao@limao.com", ativo: true },
    { codigo: 20, nome: "Raimundo Moura", tipo: "ATENDENTE", email: "rai@bar.com", ativo: true },
    { codigo: 30, nome: "Maria Alice", tipo: "COZINHA", email: "maria@bar.com", ativo: true },
    { codigo: 10, nome: "João Limão", tipo: "GARCOM", email: "joao@limao.com", ativo: true },
    { codigo: 20, nome: "Raimundo Moura", tipo: "ATENDENTE", email: "rai@bar.com", ativo: true },
    { codigo: 30, nome: "Maria Alice", tipo: "COZINHA", email: "maria@bar.com", ativo: true },
    { codigo: 10, nome: "João Limão", tipo: "GARCOM", email: "joao@limao.com", ativo: true },
    { codigo: 20, nome: "Raimundo Moura", tipo: "ATENDENTE", email: "rai@bar.com", ativo: true },
    { codigo: 30, nome: "Maria Alice", tipo: "COZINHA", email: "maria@bar.com", ativo: true },
    { codigo: 10, nome: "João Limão", tipo: "GARCOM", email: "joao@limao.com", ativo: true },
    { codigo: 20, nome: "Raimundo Moura", tipo: "ATENDENTE", email: "rai@bar.com", ativo: true },
    { codigo: 30, nome: "Maria Alice", tipo: "COZINHA", email: "maria@bar.com", ativo: true },
    { codigo: 10, nome: "João Limão", tipo: "GARCOM", email: "joao@limao.com", ativo: true },
    { codigo: 20, nome: "Raimundo Moura", tipo: "ATENDENTE", email: "rai@bar.com", ativo: true }
];

const tabela = document.getElementById("tabela_usuarios");

function desenharTabela(lista) {
    tabela.innerHTML = "";

    for (const i of lista) {
        const tr = document.createElement("tr");
        
        for (const valor of [i.codigo, i.nome, ROTULOS_TIPO[i.tipo]]) {
            const td = document.createElement("td");
            td.textContent = valor;
            tr.appendChild(td)
        }

        tabela.appendChild(tr);
    }
}

function listar() {
    const ordenados = usuarios
        .filter(i => i.ativo)
        .sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
    desenharTabela(ordenados);
}

listar();

// pesquisa

const formPesquisa = document.getElementById("form_pesquisa");
const buscaNome = document.getElementById("busca_nome");
const tipoSelecionado = document.getElementById("busca_tipo");

function pesquisar () {
    const nome = buscaNome.value.trim().toLowerCase();
    const tipo = tipoSelecionado.value;

    const resultado = usuarios
        .filter(u => u.ativo !== false)
        .filter(u => u.nome.toLowerCase().includes(nome))
        .filter(u => tipo === "" || u.tipo === tipo)
        .sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));

    desenharTabela(resultado)
}

formPesquisa.addEventListener("submit", (event) => {
    event.preventDefault();
    pesquisar();
})