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

/* Object { codigo: "1234", nome: "fasd", "tipo": "administrador", email: "fdsa@fas.afas", senha: "fasd" }*/

function validarDados(dados) {
    erros = []

    if (!dados.codigo || dados.codigo.trim() === "") {
        erros.push("Campo codigo deve estar preenchido")
    }else if (!/^\d{4}$/.test(dados.codigo)) {
        erros.push("O codigo detve ter exatamente 4 digitos.");
    }

    if (!dados.nome || dados.nome.trim() === "") {
        erros.push("Campo nome deve estar preenchido")
    } else if (dados.nome.length > 255) {
        erros.push("O nome deve ter menos de 255 letras");
    }

    if (!dados.tipo) {
        erros.push("Escolha o tipo de usuario.");
    }

    if (!dados.email || dados.email.trim() === "") {
        erros.push("Campo email deve estar preenchido")
    }else if (!dados.email.includes("@")) {
        erros.push("Informe um e-mail valido");
    }

    if (!dados.senha || dados.senha.trim() === "") {
        erros.push("Campo senha deve estar preenchido")
    }else if (!/^\d{4}$/.test(dados.senha)) {
        erros.push("A senha detve ter exatamente 4 digitos.");
    }

    return erros
}

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const dados = Object.fromEntries(new FormData(form));
    
    const erros = validarDados(dados);
    if (erros.length > 0) {
        alert(erros.join("\n\n"));
        return;
    }

    console.log(dados)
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