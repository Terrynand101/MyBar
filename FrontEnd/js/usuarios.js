// tela de cadastro

let modoAtual = "novo";
let usuarioEditando = null;

const tituloModal = document.getElementById("titulo_modal");
const campoSenha = document.getElementById("campo_senha");
const btnSalvar = document.getElementById("btn_salvar")

const modal = document.getElementById("cadastro_modal");
const btnAbrir = document.getElementById("btn-abrir");
const btnFechar = document.getElementById("btn-fechar");
const form = document.getElementById("form_usuario");

function abrirModal(modo = "novo", usuario = null) {
    modoAtual = modo;
    usuarioEditando = usuario;
    form.reset();

    const titulos = {novo: "Cadastro", alterar: "Alterar usuário", visulizar: "Visualizar usuário"};
    tituloModal.textContent = titulos[modo];

    if (usuario) {
        form.elements.codigo.value = usuario.codigo;
        form.elements.nome.value = usuario.nome;
        form.elements.tipo.value = usuario.tipo;
        form.elements.email.value = usuario.email;
    }

    const somenteLeitura = modo === "visualizar";
    for (const el of form.elements) {
        el.disabled = somenteLeitura;
    }

    form.elements.codigo.readOnly = modo !== "novo";
    campoSenha.style.display = somenteLeitura ? "none" : "";
    campoSenha.placeholder = modo === "alterar" ? "nova senha (vazio mantem a atual)" : "senha";
    btnSalvar.style.display = somenteLeitura ? "none" : "";

    modal.style.display = "flex";
}

function fecharModal() {
    modal.style.display = "none";
    form.reset()
}

btnAbrir.addEventListener("click", () => abrirModal("novo"));
btnFechar.addEventListener("click", fecharModal);

modal.addEventListener("click", (event) => {
    if (event.target === modal) fecharModal();
})

// validacao dos dados
function validarDados(dados, modo) {
    erros = []

    if (!dados.codigo || dados.codigo.trim() === "") {
        erros.push("Campo codigo deve estar preenchido")
    }else if (!/^\d{4}$/.test(dados.codigo)) {
        erros.push("O codigo deve ter exatamente 4 digitos.");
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
    } else if (!dados.email.includes("@")) {
        erros.push("Informe um e-mail valido");
    }

    const senhaVazia = !dados.senha || dados.senha.trim() === "";

    if (senhaVazia) {
        if (modo !== "alterar") {
            erros.push("Campo senha deve estar preenchido.");
        }

    } else if (!/^\d{4}$/.test(dados.senha)) {
        erros.push("A senha deve ter exatamente 4 dígitos.");
    }

    return erros;
}

// post para cadastro de usuario
form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (modoAtual === "visualizar") return;

    const dados = Object.fromEntries(new FormData(form));
    const erros = validarDados(dados, modoAtual);

    if (erros.length > 0) {
        alert(erros.join("\n\n"));
        return;
    }

    const corpo = {
        codigo: dados.codigo.trim(),
        nome: dados.nome.trim(),
        tipo: dados.tipo,
        email: dados.email.trim()
    };

    if (dados.senha && dados.senha.trim() !== "") {
        corpo.senha = dados.senha;
    }

    let metodo = "POST";
    let url = `${API_URL}/usuarios`;
    if (modoAtual === "alterar") {
        metodo = "PUT";
        url = `${API_URL}/usuarios/${usuarioEditando.id}`;
        corpo.id = usuarioEditando.id;
        corpo.ativo = usuarioEditando.ativo;
    }

    try {
        const resposta = await fetch(url, {
            method: metodo,
            headers: { "Content-Type": "application/json"},
            body: JSON.stringify(corpo)
        });
        if (resposta.status === 409) {
            alert("Já existe esse usuário");
            return;
        }
        if (!resposta.ok) {
            throw new Error(`Erro ${resposta.status}: ${await resposta.text()}`);
        }

        fecharModal();
        carregar();
    } catch (erro) {
        console.log(erro);
        alert("Nao foi possivel cadastrar o usuario");
    }
});

const ROTULOS_TIPO = {
    ADMINISTRADOR: "Administrador",
    COZINHA: "Cozinha",
    GARCOM: "Garçom",
    ATENDENTE_BALCAO: "Atendente"
};

const tabela = document.getElementById("tabela_usuarios");

// mostrar usuarios
function desenharTabela(lista) {
    tabela.innerHTML = "";

    for (const i of lista) {
        const tr = document.createElement("tr");
        
        for (const valor of [i.codigo, i.nome, ROTULOS_TIPO[i.tipo]]) {
            const td = document.createElement("td");
            td.textContent = valor;
            tr.appendChild(td)
        }

        const tdComandos = document.createElement("td");
        for (const acao of ["Visualizar", "Alterar", "Excluir"]) {
            const b = document.createElement("button");
            b.textContent = acao;
            b.dataset.acao = acao.toLowerCase();
            b.dataset.id = i.id;

            tdComandos.appendChild(b);
        }
        tr.appendChild(tdComandos);

        tabela.appendChild(tr);
    }
}

async function excluirUsuario(usuario) {
    if (!confirm(`Exlcuir o usuario ${usuario.nome} codigo( ${usuario.codigo})`)) {
        return;
    }

    try {
        const resposta = await fetch(`${API_URL}/usuarios/${usuario.id}`, {method: "DELETE"});
        if (!resposta.ok) throw new Error(`Erro ${resposta.status}`);
        carregar();
    } catch (erro) {
        console.log(erro);
        alert("Nao foi possivel excluir o usuario");
    }
}

tabela.addEventListener("click", (event) => {
    const botao = event.target.closest("button");

    if (!botao) {
        return;
    }

    const usuario = usuarios.find(u => u.id === Number(botao.dataset.id));
    if (!usuario) {
        return;
    }

    if (botao.dataset.acao === "visualizar") {
        abrirModal("vizualizar", usuario); 
    } else if (botao.dataset.acao === "alterar") {
        abrirModal("alterar", usuario);
    } else if (botao.dataset.acao === "excluir") {
        excluirUsuario(usuario);
    }
});

// pesquisa e ordena os usuarios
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

let usuarios = [];

// get usuarios da api
async function carregar() {
    try {
        const resposta = await fetch(`${API_URL}/usuarios`);
        if (!resposta.ok) throw new Error(`Erro ${resposta.status}`);
        usuarios = await resposta.json();
        pesquisar();
    } catch (erro) {
        console.log(erro);
        alert("Não foi possivel carregar os usuarios")
    }
}

carregar()