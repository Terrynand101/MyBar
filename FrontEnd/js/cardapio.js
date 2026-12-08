const URL_CARDAPIO = `${API_URL}/item-cardapio`;
const URL_TIPOS = `${API_URL}/tipos-item`;

const modal = document.getElementById("cadastro_modal");
const tituloModal = document.getElementById("titulo_modal");
const form = document.getElementById("form_item");
const campoTipo = document.getElementById("campo_tipo");
const campoGorjeta = document.getElementById("campo_gorjeta");
const btnSalvar = document.getElementById("btn_salvar");
const tabela = document.getElementById("tabela_itens");

const formPesquisa = document.getElementById("form_pesquisa");
const buscaCodigo = document.getElementById("busca_codigo");
const buscaDescricao = document.getElementById("busca_descricao");
const buscaTipo = document.getElementById("busca_tipo");

const dinheiro = v => Number(v).toLocaleString("pt-BR", {style: "currency", currency: "BRL"});
const percentual = g => `${Number(g)}%`;

let itens = [];
let tipos = [];
let modoAtual = "novo";
let itemEditando = null;

function mostrarGorjeta() {
    const tipo = tipos.find(t => String(t.id) === campoTipo.value);
    campoGorjeta.value = tipo ? percentual(tipo.gorjeta) : "";
}

campoTipo.addEventListener("change", mostrarGorjeta);

function abrirModal(modo = "novo", item = null) {
    modoAtual = modo;
    itemEditando = item;
    form.reset();
    campoGorjeta.value = "";

    const titulos = {
        novo: "Novo Item",
        alterar: "Alterar Item",
        visualizar: "visualizar Item"
    }
    tituloModal.textContent = titulos[modo];

    if (item) {
        form.elements.codigo.value = item.codigo;
        form.elements.descricao.value = item.descricao;
        form.elements.tipoId.value = item.tipoItem ? item.tipoItem.id : "";
        form.elements.valor.value = item.valor;
        mostrarGorjeta();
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
    campoGorjeta.value = "";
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

    if (!d.tipoId) {
        erros.push("Escolha o tipo de item.");
    }

    if (!d.valor || Number(d.valor) <= 0) {
        erros.push("Informe um valor unitário maior que zero.");
    }

    return erros;
}

form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (modoAtual === "visualizar") {
        return;
    }

    const d = Object.fromEntries(new FormData(form));
    const erros = validarDados(d, modoAtual);

    if (erros.length > 0) {
        alert(erros.join("\n\n"));
        return
    }

    const corpo = {
        codigo: (modoAtual === "novo" ? d.codigo : itemEditando.codigo).trim(),
        descricao: d.descricao.trim(),
        tipoId: Number(d.tipoId),
        valor_unitario: Number(d.valor)
    };

    let metodo = "POST";
    let url = URL_CARDAPIO;

    if (modoAtual === "alterar") {
        metodo = "PUT";
        url = `${URL_CARDAPIO}/${itemEditando.id}`;
    }

    if (modoAtual === "novo") {
        pedirAdmin(() => enviarItem(corpo, metodo, url));
    } else {
        enviarItem(corpo, metodo, url);
    }
});

async function enviarItem(corpo, metodo, url) {
    try {
        const resposta = await fetch(url, {
            method: metodo,
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(corpo)
        });

        if (resposta.status === 409) {
            alert("Já existe um item com esse codigo");
            return;
        }

        if (!resposta.ok) {
            throw new Error(`Erro ${resposta.status}`);
        }

        fecharModal();
        carregar();
    } catch (erro) {
        console.log(erro);
        alert("Nao foi possivel salvar o item");
    }
}

const modalAdmin = document.getElementById("modal_admin");
const formAdmin = document.getElementById("form_admin");
let acaoAposAdmin = null;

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

document.getElementById("fechar_admin").addEventListener("click", fecharAdmin);

formAdmin.addEventListener("submit", async (event) => {
    event.preventDefault();
    const d = Object.fromEntries(new FormData(formAdmin));

    try {
        const resposta = await fetch(`${API_URL}/usuarios/verificar-admin`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({codigoAdmin: d.usuario.trim(), senhaAdmin: d.senha})
        });

        if (!resposta.ok) throw new Error(`Erro ${resposta.status}`);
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

    for (const i of lista) {
        const tr = document.createElement("tr");

        const valores = [
            i.codigo,
            i.descricao,
            i.tipoItem ? i.tipoItem.descricao : "",
            dinheiro(i.valor),
            i.tipoItem ? percentual(i.tipoItem.gorjeta) : ""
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
            b.dataset.id = i.id;
            tdComandos.appendChild(b);
        }
        tr.appendChild(tdComandos);

        tabela.appendChild(tr);
    }
}

async function excluirItem(item) {
    if (!confirm(`Excluir o item ${item.descricao} (codigo ${item.codigo})`)) {
        return;
    }

    pedirAdmin(async () => {
        try {
            const resposta = await fetch(`${URL_CARDAPIO}/${item.id}`, {method: "DELETE"});
            if (!resposta.ok) throw new Error(`Erro ${resposta.status}`);
            carregar();
        } catch (erro) {
            console.log(erro);
            alert("Nao foi possivel excluir o item");
        }
    });
}

tabela.addEventListener("click", (event) => {
    const botao = event.target.closest("button");
    if (!botao) return;

    const item = itens.find(i => i.id === Number(botao.dataset.id));
    if (!item) return;

    if (botao.dataset.acao === "visualizar") {
        abrirModal("visualizar", item);
    } else if (botao.dataset.acao === "alterar") {
        abrirModal("alterar", item);
    } else if (botao.dataset.acao === "excluir") {
        excluirItem(item);
    }
});

function pesquisar() {
    const codigo = buscaCodigo.value.trim();
    const descricao = buscaDescricao.value.trim().toLowerCase();
    const tipoId = buscaTipo.value;

    const resultado = itens
        .filter(i => i.ativo !== false)
        .filter(i => i.codigo.includes(codigo))
        .filter(i => i.descricao.toLowerCase().includes(descricao))
        .filter(i => tipoId === "" || String(i.tipoItem?.id) === tipoId)
        .sort((a, b) => a.descricao.localeCompare(b.descricao, "pt-BR"));

    desenharTabela(resultado);
}

formPesquisa.addEventListener("submit", (event) => {
    event.preventDefault();
    pesquisar();
})

function preencherTipos() {
    for (const select of [buscaTipo, campoTipo]) {
        while (select.options.length > 1) {
            select.remove(1);
        }

        for (const t of tipos) {
            const option = document.createElement("option");
            option.value = t.id;
            option.textContent = t.descricao;
            select.appendChild(option);
        }
    }
}

async function carregar() {
    try {
        const [respTipos, respItens] = await Promise.all([fetch(URL_TIPOS), fetch(URL_CARDAPIO)]);

        if (!respTipos.ok || !respItens.ok) {
            throw new Error("Erro ao carregar");
        }

        tipos = (await respTipos.json()).filter(t => t.ativo !== false);
        itens = await respItens.json();

        preencherTipos();
        pesquisar();
    } catch (erro) {
        console.log(erro);
        alert("Não foi possivel Carregar o cardapio")
    }
}

carregar();