const URL_BALCAO = `${API_URL}/balcao`;

const tabela = document.getElementById("tabela_pedidos");
const formPesquisa = document.getElementById("form_pesquisa");
const buscaConta = document.getElementById("busca_conta");
const buscaCliente = document.getElementById("busca_cliente");

const modalEntrega = document.getElementById("modal_entrega");
const formEntrega = document.getElementById("form_entrega");
const nomeGarcom = document.getElementById("nome_garcom");
const itemEntrega = document.getElementById("item_entrega");

const ROTULOS_STATUS = {
    SOLICITADO: "Solicitado",
    RECEBIDO: "Recebido",
    EM_PREPARACAO: "Em Preparação",
    ENTREGUE: "Entregue"
};

const ORDEM_STATUS = {
    SOLICITADO: 0,
    RECEBIDO: 1,
    EM_PREPARACAO: 1,
    ENTREGUE: 2
};

let pedidos = [];
let garcons = [];
let pedidoEntrega = null;

function ehDaCozinha(p) {
    return p.itemCardapio?.tipoItem?.cozinha === true;
}

function podeReceber(p) {
    return p.status === "SOLICITADO" && !ehDaCozinha(p);
}

function podeEntregar(p) {
    if (ehDaCozinha(p)) {
        return p.status === "ENTREGUE" && !p.garcomEntrega;
    }
    return p.status === "EM_PREPARACAO";
}

function rotuloStatus(p) {
    if (ehDaCozinha(p) && p.status === "ENTREGUE" && !p.garcomEntrega) {
        return "Pronto para entrega";
    }
    return ROTULOS_STATUS[p.status] ?? p.status;
}

function formatarData(valor) {
    if (!valor) return "";
    return new Date(valor).toLocaleString("pt-BR", {dateStyle: "short", timeStyle: "short"});
}

function criarBotao(texto, acao, id, habilitado) {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = texto;
    b.dataset.acao = acao;
    b.dataset.id = id;
    b.disabled = !habilitado;
    return b;
}

function desenharTabela(lista) {
    tabela.innerHTML = "";

    for (const p of lista) {
        const tr = document.createElement("tr");

        const valores = [
            p.conta ? p.conta.numero : "",
            p.itemCardapio.tipoItem.descricao,
            p.itemCardapio.descricao,
            p.quantidade,
            formatarData(p.dataSolicitacao),
            rotuloStatus(p)
        ];

        for (const v of valores) {
            const td = document.createElement("td");
            td.textContent = v;
            tr.appendChild(td);
        }

        const tdComandos = document.createElement("td");
        tdComandos.appendChild(criarBotao("Receber", "receber", p.id, podeReceber(p)));
        tdComandos.appendChild(criarBotao("Entregar", "entregar", p.id, podeEntregar(p)));
        tr.appendChild(tdComandos);

        tabela.appendChild(tr);
    }
}

function pesquisar() {
    const conta = buscaConta.value.trim();
    const cliente = buscaCliente.value.trim().toLowerCase();

    const resultado = pedidos
        .filter(p => p.ativo !== false)
        .filter(p => conta === "" || String(p.conta?.numero) === conta)
        .filter(p => cliente === "" || (p.conta?.cliente?.nome ?? "").toLowerCase().includes(cliente))
        .sort((a, b) =>
            (ORDEM_STATUS[a.status] - ORDEM_STATUS[b.status]) ||
            (new Date(a.dataSolicitacao) - new Date(b.dataSolicitacao))
        );

    desenharTabela(resultado);
}

formPesquisa.addEventListener("submit", (event) => {
    event.preventDefault();
    pesquisar();
});

async function receber(id) {
    try {
        const resposta = await fetch(`${URL_BALCAO}/pedidos/${id}/receber`, {method: "PUT"});

        if (resposta.status === 409) {
            alert("Não foi possível receber: o sistema precisa estar no modo Atendimento e o pedido precisa estar solicitado e não ser da cozinha.");
            await carregar(true);
            return;
        }

        if (!resposta.ok) throw new Error(`Erro ${resposta.status}`);

        await carregar(true);
    } catch (erro) {
        console.log(erro);
        alert("Não foi possível receber o pedido.");
    }
}

function abrirEntrega(pedido) {
    pedidoEntrega = pedido;
    formEntrega.reset();
    nomeGarcom.value = "";
    itemEntrega.textContent = `Pedido: ${pedido.itemCardapio.descricao} (conta ${pedido.conta?.numero ?? ""})`;

    modalEntrega.style.display = "flex";
    formEntrega.elements.codigoGarcom.focus();
}

function fecharEntrega() {
    modalEntrega.style.display = "none";
    formEntrega.reset();
    nomeGarcom.value = "";
    pedidoEntrega = null;
}

document.getElementById("fechar_entrega").addEventListener("click", fecharEntrega);

modalEntrega.addEventListener("click", (event) => {
    if (event.target === modalEntrega) fecharEntrega();
});

// ao digitar o código do garçom, mostra o nome dele
formEntrega.elements.codigoGarcom.addEventListener("input", () => {
    const codigo = formEntrega.elements.codigoGarcom.value.trim();
    const garcom = garcons.find(g => g.codigo === codigo);

    if (garcom) {
        nomeGarcom.value = garcom.nome;
    } else {
        nomeGarcom.value = codigo.length === 4 ? "Garçom não encontrado" : "";
    }
});

formEntrega.addEventListener("submit", async (event) => {
    event.preventDefault();

    const d = Object.fromEntries(new FormData(formEntrega));
    const erros = [];

    if (!/^\d{4}$/.test(d.codigoGarcom.trim())) {
        erros.push("O código do garçom deve ter 4 dígitos.");
    } else if (!garcons.some(g => g.codigo === d.codigoGarcom.trim())) {
        erros.push("Garçom não encontrado.");
    }

    if (!/^\d{4}$/.test(d.codigoAtendente.trim())) {
        erros.push("O código do atendente deve ter 4 dígitos.");
    }

    if (!/^\d{4}$/.test(d.senhaAtendente)) {
        erros.push("A senha do atendente deve ter 4 dígitos.");
    }

    if (erros.length > 0) {
        alert(erros.join("\n\n"));
        return;
    }

    try {
        const resposta = await fetch(`${URL_BALCAO}/pedidos/${pedidoEntrega.id}/entregar`, {
            method: "PUT",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({
                codigoGarcom: d.codigoGarcom.trim(),
                codigoAtendente: d.codigoAtendente.trim(),
                senhaAtendente: d.senhaAtendente
            })
        });

        if (resposta.status === 401) {
            alert("Código ou senha do atendente inválidos.");
            formEntrega.elements.senhaAtendente.value = "";
            return;
        }

        if (resposta.status === 400) {
            alert("Garçom inválido.");
            return;
        }

        if (resposta.status === 409) {
            alert("Não foi possível entregar: o sistema precisa estar no modo Atendimento e o pedido precisa estar pronto para entrega.");
            fecharEntrega();
            await carregar(true);
            return;
        }

        if (!resposta.ok) throw new Error(`Erro ${resposta.status}`);

        fecharEntrega();
        await carregar(true);
    } catch (erro) {
        console.log(erro);
        alert("Não foi possível registrar a entrega.");
    }
});

tabela.addEventListener("click", (event) => {
    const botao = event.target.closest("button");
    if (!botao) return;

    const pedido = pedidos.find(p => p.id === Number(botao.dataset.id));
    if (!pedido) return;

    if (botao.dataset.acao === "receber") {
        receber(pedido.id);
    } else if (botao.dataset.acao === "entregar") {
        abrirEntrega(pedido);
    }
});


async function carregarGarcons() {
    try {
        const resposta = await fetch(`${API_URL}/usuarios`);
        if (!resposta.ok) throw new Error(`Erro ${resposta.status}`);

        garcons = (await resposta.json()).filter(u => u.tipo === "GARCOM" && u.ativo !== false);
    } catch (erro) {
        console.log(erro);
    }
}

async function carregar(silencioso = false) {
    try {
        const resposta = await fetch(`${URL_BALCAO}/pedidos`);
        if (!resposta.ok) throw new Error(`Erro ${resposta.status}`);

        pedidos = await resposta.json();
        pesquisar();
    } catch (erro) {
        console.log(erro);
        if (!silencioso) alert("Não foi possível carregar os pedidos.");
    }
}

carregarGarcons();
carregar();

// atualiza sozinho, sem alertas de erro
setInterval(() => carregar(true), 15000);
