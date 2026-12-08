const contaId = Number(new URLSearchParams(location.search).get("conta"));

const formPagamento = document.getElementById("form_pagamento");
const tabelaItens = document.getElementById("tabela_itens");
const tabelaPagamentos = document.getElementById("tabela_pagamentos");
const modalEclusao = document.getElementById("modal_exclusao");

let pagamentoParaExcluir = null;
let indexParaExcluir = null;
let valorTotalDaConta = 0;
let totalPago = 0;

let pagamentosSalvos = [];
let pagamentosPendentes = [];

const dinheiro = v => Number(v).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
});

function formatarCpf(cpf) {
    const d = String(cpf).replace(/\D/g, "");
    if (d.length !== 11) return cpf;
    return `${d.slice(0, 3)}.${d.slice(3, 6)}.${d.slice(6, 9)}-${d.slice(9)}`
}

async function pedir(URL, opcoes) {
    const resposta = await fetch(URL, opcoes);

    if(!resposta.ok) {
        const erro = await resposta.json().catch(() => null);
        throw new Error(erro?.mensagem ?? erro?.message ?? `Erro ${resposta.status}`);
    }

    return resposta.status === 204 ? null : await resposta.json().catch(() => null);
}

const api = {
    conta: () => pedir(`${API_URL}/contas/${contaId}`),
    itens: () => pedir(`${API_URL}/item-conta/conta/${contaId}`),

    verificarAdmin: corpo => pedir(`${API_URL}/usuarios/verificar-admin`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(corpo)
    }),

    concluirFechamento: corpo => pedir(`${API_URL}/pagamentos`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(corpo)
    })
};

async function iniciar() {
    try {
        const conta = await api.conta();
        document.getElementById("conta_numero").textContent = conta.numero;
        document.getElementById("conta_cpf").textContent = formatarCpf(conta.cliente.cpf);
        document.getElementById("conta_nome").textContent = conta.cliente.nome;

        await carregarItens();
        await renderizarPagamentos();
    } catch (erro) {
        alert("Não foi possivel carregar a conta " + erro.message);
    }
}

async function carregarItens() {
    const itens = (await api.itens()).filter(i => i.ativo !== false);
    tabelaItens.innerHTML = "";
    valorTotalDaConta = 0;

    for (const i of itens) {
        const subtotal = Number(i.valorUnitario) * Number(i.quantidade);
        valorTotalDaConta += subtotal;

        const tr = document.createElement("tr");
        const valores = [i.itemCardapio.codigo, i.itemCardapio.descricao, i.quantidade, dinheiro(i.valorUnitario)];

        for (const v of valores) {
            const td = document.createElement("td");
            td.textContent = v;
            tr.appendChild(td);
        }

        tabelaItens.appendChild(tr);
    }

    document.getElementById("valor_total").textContent = dinheiro(valorTotalDaConta);
    document.getElementById("valor_total").textContent = dinheiro(valorTotalDaConta);
    document.getElementById("total_itens").innerHTML = `<strong>${dinheiro(valorTotalDaConta)}</strong>`;
}

async function carregarPagamentos() {
    pagamentosSalvos = (await api.pagamentos()).filter(p => p.ativo !== false);
    renderizarPagamentos();
}

function renderizarPagamentos() {
    tabelaPagamentos.innerHTML = "";
    totalPago = 0;

    for (const p of pagamentosSalvos) {
        totalPago += Number(p.valor);
        adicionarLinhaPagamento(p.forma, p.valor, {idBanco: p.id});
    }

    pagamentosPendentes.forEach((p, index) => {
        totalPago += Number(p.valor);
        adicionarLinhaPagamento(p.forma, p.valor, {indexLocal: index});
    });

    document.getElementById("total_pagamentos").textContent = dinheiro(totalPago);

    const temPagamentos = pagamentosSalvos.length > 0 || pagamentosPendentes.length > 0;
    document.getElementById("secao_pagamentos").style.display = temPagamentos ? "block" : "none"
}

function adicionarLinhaPagamento(forma, valor, origem) {
    const tr = document.createElement("tr");

    const tdForma = document.createElement("td");
    tdForma.textContent = forma;
    tr.appendChild(tdForma);

    const tdValor = document.createElement("td");
    tdValor.textContent = dinheiro(valor);
    tr.appendChild(tdValor);

    const tdAcao = document.createElement("td");
    const btnExcluir = document.createElement("button");
    btnExcluir.textContent = "Excluir";

    if (origem.idBanco !== undefined) {
        btnExcluir.dataset.id = origem.idBanco;
    } else {
        btnExcluir.dataset.indexLocal = origem.indexLocal;
    }

    tdAcao.appendChild(btnExcluir);
    tr.appendChild(tdAcao);
    tabelaPagamentos.appendChild(tr);
}

formPagamento.addEventListener("submit", (event) => {
    event.preventDefault();

    const d = Object.fromEntries(new FormData(formPagamento));
    const erros = [];

    if (!d.valor || Number(d.valor) <= 0) erros.push("Informe um valor pago válido.");
    if (!d.forma) erros.push("Selecione a forma de pagamento.");

    if (erros.length > 0) {
        alert(erros.join("\n\n"));
        return
    }

    pagamentosPendentes.push({
        valor: Number(d.valor),
        forma: d.forma,
    });

    formPagamento.reset();
    renderizarPagamentos();
});

tabelaPagamentos.addEventListener("click", (event) => {
    const botao = event.target.closest("button");
    if (!botao) return;

    if (botao.dataset.indexLocal !== undefined) {
        indexParaExcluir = Number(botao.dataset.indexLocal);
        pagamentoParaExcluir = null;
    } else {
        pagamentoParaExcluir = Number(botao.dataset.id);
        indexParaExcluir = null;
    }

    modalEclusao.style.display = "flex";
});

function fecharModalExclusao() {
    modalEclusao.style.display = "none";
    indexParaExcluir = null;
    pagamentoParaExcluir = null;
}

document.getElementById("fechar_exclusao").addEventListener("click", fecharModalExclusao);

document.getElementById("form_exclusao").addEventListener("submit", async (event) => {
    event.preventDefault();
    const d = Object.fromEntries(new FormData(event.target));

    if (!/^\d{4}$/.test(d.usuario.trim()) || !/^\d{4}$/.test(d.senha)) {
        alert("Informe código e senha válidos (4 dígitos).");
        return;
    }

    try {
        await api.verificarAdmin({
            codigoAdmin: d.usuario.trim(),
            senhaAdmin: d.senha
        });

        if (indexParaExcluir !== null) {
            pagamentosPendentes.splice(indexParaExcluir, 1);
            renderizarPagamentos();
        }

        fecharModalExclusao();
    } catch (erro) {
        alert(`Administrador invalido: ${erro.message}`);
    }
});

document.getElementById("btn_concluir").addEventListener("click", async () => {
    if (Math.abs(totalPago - valorTotalDaConta) > 0.01) {
        alert(`O total de pagamentos (${dinheiro(totalPago)}) não confere com o valor total da conta (${dinheiro(valorTotalDaConta)}).`);
        return;
    }

    const codigoGarcom = document.getElementById("codigo_garcom").value.trim();
    const senhaGarcom = document.getElementById("senha_garcom").value;
    const erros = []

    if (!/^\d{4}$/.test(codigoGarcom)) erros.push("O código do garçom deve ter 4 dígitos.");
    if (!/^\d{4}$/.test(senhaGarcom)) erros.push("A senha deve ter 4 dígitos.");

    if (erros.length > 0) {
        alert(erros.join("\n\n"));
        return;
    }

    try {
        await api.concluirFechamento({
            contaId: contaId,
            valorTotal: valorTotalDaConta,
            valorPago: totalPago,
            codigoGarcom: codigoGarcom,
            senhaGarcom: senhaGarcom,
            formasDePagamento: pagamentosPendentes
        });

        alert("Conta fechada com sucesso!");
        location.href = "contas.html";
    } catch (erro) {
        alert(erro.message);
    }
});

iniciar();
