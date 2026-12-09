const formPeriodo = document.getElementById("form_periodo");
const resultado = document.getElementById("resultado");
const btnImprimir = document.getElementById("btn_imprimir");

const dinheiro = v => Number(v ?? 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
});

// "2026-12-08" -> "08/12/2026"
const dataBr = iso => iso.split("-").reverse().join("/");

// nomes do enum FormaPagamento -> como aparece na tela (todas aparecem, mesmo zeradas)
const FORMAS = {
    ESPECIE: "Dinheiro",
    DEBITO: "Débito",
    CREDITO: "Crédito",
    PIX: "Pix",
    ENTREGA_ITENS: "Entrega de itens"
};

function linha(tbody, rotulo, valor) {
    const tr = document.createElement("tr");

    const tdRotulo = document.createElement("td");
    tdRotulo.textContent = rotulo;

    const tdValor = document.createElement("td");
    tdValor.textContent = valor;

    tr.append(tdRotulo, tdValor);
    tbody.appendChild(tr);
}

function mostrar(r) {
    document.getElementById("periodo").textContent = `${dataBr(r.inicio)} a ${dataBr(r.fim)}`;
    document.getElementById("total_contas").textContent = r.totalContas;
    document.getElementById("ticket_medio").textContent = dinheiro(r.ticketMedio);
    document.getElementById("faturamento").textContent = dinheiro(r.faturamentoTotal);

    // Detalhamento: entrada, um valor por tipo de item, gorjetas
    const detalhamento = document.getElementById("tabela_detalhamento");
    detalhamento.innerHTML = "";

    linha(detalhamento, "Entrada (ingressos)", dinheiro(r.ingressos));
    for (const [tipo, valor] of Object.entries(r.porTipo ?? {})) {
        linha(detalhamento, tipo, dinheiro(valor));
    }
    linha(detalhamento, "Gorjetas", dinheiro(r.gorjetas));

    // Formas de pagamento
    const pagamentos = document.getElementById("tabela_pagamentos");
    pagamentos.innerHTML = "";

    const porForma = r.porFormaPagamento ?? {};
    for (const [forma, rotulo] of Object.entries(FORMAS)) {
        linha(pagamentos, rotulo, dinheiro(porForma[forma]));
    }

    resultado.style.display = "block";
    btnImprimir.disabled = false;
}

formPeriodo.addEventListener("submit", async (event) => {
    event.preventDefault();

    const d = Object.fromEntries(new FormData(formPeriodo));

    if (!d.inicio || !d.fim) {
        alert("Informe o período.");
        return;
    }

    if (d.inicio > d.fim) {
        alert("A data inicial não pode ser depois da final.");
        return;
    }

    try {
        const params = new URLSearchParams({inicio: d.inicio, fim: d.fim});
        const resposta = await fetch(`${API_URL}/relatorio/contas?${params}`);

        if (!resposta.ok) {
            const erro = await resposta.json().catch(() => null);
            throw new Error(erro?.message || `Erro ${resposta.status}`);
        }

        mostrar(await resposta.json());
    } catch (erro) {
        console.log(erro);
        alert("Não foi possível gerar o relatório: " + erro.message);
    }
});

btnImprimir.addEventListener("click", () => window.print());

// já abre com o mês atual preenchido
const hoje = new Date();
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
formPeriodo.elements.inicio.value = iso(new Date(hoje.getFullYear(), hoje.getMonth(), 1));
formPeriodo.elements.fim.value = iso(hoje);