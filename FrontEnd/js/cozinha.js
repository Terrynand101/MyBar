const URL_COZINHA = `${API_URL}/cozinha`;

const ROTULOS_STATUS = {
    SOLICITADO: "Solicitado",
    RECEBIDO: "Recebido",
    EM_PREPARACAO: "Em Preparação",
    ENTREGUE: "Entregue"
};

// ordem da ERSw: solicitado, depois recebidos, depois entregues
const ORDEM_STATUS = {
    SOLICITADO: 0,
    RECEBIDO: 1,
    EM_PREPARACAO: 1,
    ENTREGUE: 2
};

let pedidos = [];

const tabela = document.getElementById("tabela_pedidos");
const formPesquisa = document.getElementById("form_pesquisa");
const buscaConta = document.getElementById("busca_conta");
const buscaStatus = document.getElementById("busca_status");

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
            ROTULOS_STATUS[p.status] ?? p.status
        ];

        for (const v of valores) {
            const td = document.createElement("td");
            td.textContent = v;
            tr.appendChild(td);
        }

        // Receber só com status solicitado; Entregar só com status recebido
        const tdComandos = document.createElement("td");
        tdComandos.appendChild(criarBotao("Receber", "receber", p.id, p.status === "SOLICITADO"));
        tdComandos.appendChild(criarBotao("Entregar", "entregar", p.id, p.status === "RECEBIDO"));
        tr.appendChild(tdComandos);

        tabela.appendChild(tr);
    }
}

function pesquisar() {
    const conta = buscaConta.value.trim();
    const status = buscaStatus.value;

    const resultado = pedidos
        .filter(p => p.ativo !== false)
        .filter(p => p.itemCardapio?.tipoItem?.cozinha === true)
        .filter(p => conta === "" || String(p.conta?.numero) === conta)
        .filter(p => status === "" || p.status === status)
        .sort((a, b) =>
            (ORDEM_STATUS[a.status] - ORDEM_STATUS[b.status]) ||
            (new Date(a.dataSolicitacao) - new Date(b.dataSolicitacao))
        );

    desenharTabela(resultado);
}

async function mudarStatus(id, acao) {
    try {
        const resposta = await fetch(`${URL_COZINHA}/pedidos/${id}/${acao}`, {method: "PUT"});

        if (resposta.status === 409) {
            alert("Não foi possível: o sistema precisa estar no modo Atendimento e o pedido no status correto.");
            await carregar(true);
            return;
        }

        if (!resposta.ok) throw new Error(`Erro ${resposta.status}`);

        await carregar(true);
    } catch (erro) {
        console.log(erro);
        alert("Não foi possível atualizar o pedido.");
    }
}

tabela.addEventListener("click", (event) => {
    const botao = event.target.closest("button");
    if (!botao) return;

    mudarStatus(Number(botao.dataset.id), botao.dataset.acao);
});

formPesquisa.addEventListener("submit", (event) => {
    event.preventDefault();
    pesquisar();
});

async function carregar(silencioso = false) {
    try {
        const resposta = await fetch(URL_COZINHA);
        if (!resposta.ok) throw new Error(`Erro ${resposta.status}`);

        pedidos = await resposta.json();
        pesquisar();
    } catch (erro) {
        console.log(erro);
        if (!silencioso) alert("Não foi possível carregar os pedidos.");
    }
}

carregar();

// atualiza sozinho para a cozinha ver novos pedidos (sem alertas de erro)
setInterval(() => carregar(true), 15000);