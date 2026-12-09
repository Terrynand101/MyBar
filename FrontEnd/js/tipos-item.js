const URL_TIPOS = `${API_URL}/tipos-item`;
const percentual = g => `${Number(g)}%`;

const modal = document.getElementById("cadastro_modal");
const tituloModal = document.getElementById("titulo_modal");
const form = document.getElementById("form_tipo");
const btnSalvar = document.getElementById("btn_salvar");
const tabela = document.getElementById("tabela_tipos");

const formPesquisa = document.getElementById("form_pesquisa");
const buscaDescricao = document.getElementById("busca_descricao");

const modalAdmin = document.getElementById("modal_admin");
const formAdmin = document.getElementById("form_admin");

let tipos = [];
let modoAtual = "novo";
let tipoEditando = null;
let acaoAposAdmin = null;

function abrirModal(modo = "novo", tipo = null) {
    modoAtual = modo;
    tipoEditando = tipo;
    form.reset();

    const titulos = {
        novo: "Novo Tipo",
        alterar: "Alterar Tipo",
        visualizar: "Visualizar Tipo"
    };
    tituloModal.textContent = titulos[modo];

    if (tipo) {
        form.elements.codigo.value = tipo.codigo;
        form.elements.descricao.value = tipo.descricao;
        form.elements.gorjeta.value = tipo.gorjeta;
        form.elements.cozinha.value = String(tipo.cozinha);
    }

    const somenteLeitura = modo === "visualizar";
    for (const el of form.elements) {
        el.disabled = somenteLeitura;
    }

    form.elements.codigo.readOnly = modo !== "novo";
    btnSalvar.style.display = somenteLeitura ? "none" : "";

    modal.style.display = "flex";
}

function fecharModal() {
    modal.style.display = "none";
    form.reset();
}

document.getElementById("btn_novo").addEventListener("click", () => abrirModal("novo"));
document.getElementById("btn_fechar").addEventListener("click", fecharModal);

modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        fecharModal();
    }
});

function validarDados(d, modo) {
    const erros = [];

    if (modo === "novo") {
        if (!d.codigo || d.codigo.trim() === "") {
            erros.push("Campo código deve estar preenchido.");
        } else if (!/^\d{4}$/.test(d.codigo.trim())) {
            erros.push("O código deve ter exatamente 4 dígitos.");
        }
    }

    if (!d.descricao || d.descricao.trim() === "") {
        erros.push("Campo descrição deve estar preenchido.");
    } else if (d.descricao.length > 45) {
        erros.push("A descrição deve ter até 45 caracteres.");
    }

    if (d.gorjeta === "" || Number(d.gorjeta) < 0 || Number(d.gorjeta) > 100) {
        erros.push("Informe a gorjeta entre 0 e 100%.");
    }

    if (!d.cozinha) {
        erros.push("Informe se o tipo vai para a cozinha.");
    }

    return erros;
}

function pedirAdmin(acao) {
    acaoAposAdmin = acao;
    modalAdmin.style.display = "flex";
    formAdmin.elements.usuario.focus();
}

function fecharAdmin() {
    modalAdmin.style.display = "none";
    formAdmin.reset();
    acaoAposAdmin = null;
}

async function enviarTipo(corpo, metodo, url) {
    try {
        const resposta = await fetch(url, {
            method: metodo,
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(corpo)
        });

        if (resposta.status === 409) {
            alert("Já existe um tipo com esse código.");
            return;
        }

        if (!resposta.ok) {
            throw new Error(`Erro ${resposta.status}`);
        }

        fecharModal();
        carregar();
    } catch (erro) {
        console.log(erro);
        alert("Não foi possível salvar o tipo.");
    }
}


form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (modoAtual === "visualizar") {
        return;
    }

    const d = Object.fromEntries(new FormData(form));
    const erros = validarDados(d, modoAtual);

    if (erros.length > 0) {
        alert(erros.join("\n\n"));
        return;
    }

    const corpo = {
        codigo: (modoAtual === "novo" ? d.codigo : tipoEditando.codigo).trim(),
        descricao: d.descricao.trim(),
        gorjeta: Number(d.gorjeta),
        cozinha: d.cozinha === "true"
    }

    let metodo = "POST";
    let url = URL_TIPOS;

    if (modoAtual === "alterar") {
        metodo = "PUT";
        url = `${URL_TIPOS}/${tipoEditando.id}`;
    }

    pedirAdmin(() => enviarTipo(corpo, metodo, url));
});

document.getElementById("fechar_admin").addEventListener("click", fecharAdmin);

formAdmin.addEventListener("submit", async (event) => {
    event.preventDefault();
    const d = Object.fromEntries(new FormData(formAdmin));

    try {
        const resposta = await fetch(`${API_URL}/usuarios/verificar-admin`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({
                codigoAdmin: d.usuario.trim(),
                 senhaAdmin: d.senha})
        });

        if (!resposta.ok) {
            throw new Error(`Erro ${resposta.status}`);
        }
    } catch (erro) {
        alert("Administrador inválido");
        formAdmin.elements.senha.value = "";
        return;
    }

    const acao = acaoAposAdmin;
    fecharAdmin();
    await acao();
});

function desenharTabela(lista) {
    tabela.innerHTML = "";

    for (const t of lista) {
        const tr = document.createElement("tr");

        const valores = [
            t.codigo,
            t.descricao,
            t.cozinha ? "Sim" : "Não",
            percentual(t.gorjeta)
        ];

        for (const v of valores) {
            const td = document.createElement("td");
            td.textContent = v;
            tr.appendChild(td);
        }

        const tdComandos = document.createElement("td");
        for (const acao of ["Visualizar", "Alterar", "Excluir"]) {
            const b = document.createElement("button");
            b.type = "button";
            b.textContent = acao;
            b.dataset.acao = acao.toLowerCase();
            b.dataset.id = t.id;
            tdComandos.appendChild(b);
        }
        tr.appendChild(tdComandos);

        tabela.appendChild(tr);
    }
}

tabela.addEventListener("click", (event) => {
    const botao = event.target.closest("button");
    if (!botao) return;

    const tipo = tipos.find(t => t.id === Number(botao.dataset.id));
    if (!tipo) return;

    if (botao.dataset.acao === "visualizar") {
        abrirModal("visualizar", tipo);
    } else if (botao.dataset.acao === "alterar") {
        abrirModal("alterar", tipo);
    } else if (botao.dataset.acao === "excluir") {
        excluirTipo(tipo);
    }
});

formPesquisa.addEventListener("submit", (event) => {
    event.preventDefault();
    carregar();
});

async function carregar() {
    const descricao = buscaDescricao.value.trim();
    const url = descricao ? `${URL_TIPOS}?descricao=${encodeURIComponent(descricao)}` : URL_TIPOS;

    try {
        const resposta = await fetch(url);
        if (!resposta.ok) throw new Error(`Erro ${resposta.status}`);

        tipos = (await resposta.json())
            .filter(t => t.ativo !== false)
            .sort((a, b) => a.descricao.localeCompare(b.descricao, "pt-BR"));

        desenharTabela(tipos);
    } catch (erro) {
        console.log(erro);
        alert("Não foi possível carregar os tipos.");
    }
}

async function excluirTipo(tipo) {
    if (!confirm(`Excluir o tipo ${tipo.descricao} (código ${tipo.codigo})?`)) {
        return;
    }

    pedirAdmin(async () => {
        try {
            const resposta = await fetch(`${URL_TIPOS}/${tipo.id}`, {method: "DELETE"});
            if (!resposta.ok) throw new Error(`Erro ${resposta.status}`);
            carregar();
        } catch (erro) {
            console.log(erro);
            alert("Não foi possível excluir o tipo.");
        }
    });
}

carregar();