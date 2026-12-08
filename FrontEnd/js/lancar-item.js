const contaId = Number(new URLSearchParams(location.search).get("conta"));

const form = document.getElementById("form_item");
const campoDescricao = document.getElementById("item_descricao");
const campoValor = document.getElementById("item_valor");
const tabela = document.getElementById("tabela_itens");
const modalEclusao = document.getElementById("modal_exclusao");
const formExclusao = document.getElementById("form_exclusao");
const modalGarcom = document.getElementById("modal_garcom");
const formGarcom = document.getElementById("form_garcom");

let cardapio = [];
let itens = [];       
let pendentes = [];    
let proximoIdLocal = 1;
let itemParaExcluir = null;
let salvando = false;

const dinheiro = v => Number(v).toLocaleString("pt-BR", {style: "currency", currency: "BRL"});

function formatarCpf(cpf) {
    const d = String(cpf).replace(/\D/g, "");
    if (d.length !== 11) return cpf;
    return `${d.slice(0, 3)}.${d.slice(3, 6)}.${d.slice(6, 9)}-${d.slice(9)}`;
}

async function pedir(url, opcoes) {
    const resposta = await fetch(url, opcoes);

    if (!resposta.ok) {
        const erro = await resposta.json().catch(() => null);
        throw new Error(erro?.mensagem ?? erro?.message ?? `Erro ${resposta.status}`);
    }

    return resposta.status === 204 ? null : await resposta.json().catch(() => null);
}

const api = {
    conta:    () => pedir(`${API_URL}/contas/${contaId}`),
    cardapio: () => pedir(`${API_URL}/item-cardapio`),
    itens:    () => pedir(`${API_URL}/item-conta/conta/${contaId}`),

    lancar:   corpo => pedir(`${API_URL}/item-conta`, {
                    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(corpo) }),

    verificarAdmin: corpo => pedir(`${API_URL}/usuarios/verificar-admin`, {
                    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(corpo) }),

    remover:  itemId => pedir(`${API_URL}/item-conta/${itemId}`, {
                    method: "DELETE" })
};

async function iniciar() {
    try {
        const conta = await api.conta();
        document.getElementById("conta_numero").textContent = conta.numero;
        document.getElementById("conta_cpf").textContent = formatarCpf(conta.cliente.cpf);
        document.getElementById("conta_nome").textContent = conta.cliente.nome;
        cardapio = await api.cardapio();

        const dataList = document.getElementById("lista_cardapio");
        dataList.innerHTML = "";

        for (const item of cardapio.filter(i => i.ativo !== false)) {
            const option = document.createElement("option");

            option.value = item.codigo;
            option.textContent = `${item.descricao} - ${dinheiro(item.valor)}`;
            dataList.appendChild(option);
        }

        await recarregarItens();
    } catch (erro) {
        alert("Não foi possivel carregar a conta: " + erro.message);
    }
}

async function recarregarItens() {
    itens = (await api.itens()).filter(i => i.ativo != false);
    desenharTabela();
}

function criarBotaoExcluir(tipo, id) {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = "Excluir";
    b.dataset.tipo = tipo; 
    b.dataset.id = id;
    return b;
}

function criarLinha(valores, botao, pendente) {
    const tr = document.createElement("tr");
    if (pendente) tr.style.fontStyle = "italic";

    for (const v of valores) {
        const td = document.createElement("td");
        td.textContent = v;
        tr.append(td);
    }

    const td = document.createElement("td");
    td.appendChild(botao);
    tr.appendChild(td);
    return tr;
}

function desenharTabela() {
    tabela.innerHTML = "";

    for (const i of itens) {
        const valores = [i.itemCardapio.codigo, i.itemCardapio.descricao, i.quantidade, dinheiro(i.valorUnitario)];
        tabela.appendChild(criarLinha(valores, criarBotaoExcluir("salvo", i.id), false));
    }

    for (const p of pendentes) {
        const valores = [p.codigoItem, p.descricao + " (não salvo)", p.quantidade, dinheiro(p.valorUnitario)];
        tabela.appendChild(criarLinha(valores, criarBotaoExcluir("local", p.idLocal), true));
    }
}

// mostra o valor do item ao colocar o codigo
form.elements.codigoItem.addEventListener("input", () => {
    const item = cardapio.find(i => String(i.codigo) === form.elements.codigoItem.value.trim());
    campoDescricao.value = item ? item.descricao : "";
    campoValor.value = item ? dinheiro(item.valor) : "";
});

// INSERIR: guarda só localmente, sem garçom e sem ir pro banco
form.addEventListener("submit", (event) => {
    event.preventDefault();

    const d = Object.fromEntries(new FormData(form));
    const erros = [];

    if (!/^\d{4}$/.test(d.codigoItem.trim())) erros.push("O código do item deve ter 4 dígitos.");

    else if (!cardapio.some(i => String(i.codigo) === d.codigoItem.trim())) erros.push("Item não encontrado no cardápio.");

    if (!/^\d{1,2}$/.test(d.quantidade) || Number(d.quantidade) < 1) erros.push("A quantidade deve ir de 1 a 99.");

    if (erros.length > 0) { alert(erros.join("\n\n")); return; }

    const item = cardapio.find(i => String(i.codigo) === d.codigoItem.trim());

    pendentes.push({
        idLocal: proximoIdLocal++,
        codigoItem: d.codigoItem.trim(),
        descricao: item.descricao,
        valorUnitario: item.valor,
        quantidade: Number(d.quantidade)
    });

    form.reset();
    campoDescricao.value = "";
    campoValor.value = "";
    form.elements.codigoItem.focus();

    desenharTabela();
});

// EXCLUIR
tabela.addEventListener("click", (event) => {
    const botao = event.target.closest("button");

    if (!botao) return;

    itemParaExcluir = {
        tipo: botao.dataset.tipo,
        id: Number(botao.dataset.id)
    };

    modalEclusao.style.display = "flex";
});

function fecharExclusao() {
    modalEclusao.style.display = "none";
    formExclusao.reset();
    itemParaExcluir = null;
}
document.getElementById("fechar_exclusao").addEventListener("click", fecharExclusao);

formExclusao.addEventListener("submit", async (event) => {
    event.preventDefault();
    const d = Object.fromEntries(new FormData(formExclusao));

    try {
        await api.verificarAdmin({
            codigoAdmin: d.usuario.trim(),
            senhaAdmin: d.senha
        });
    } catch (erro) {
        alert(erro.message);
        return;
    }

    try {
        if (itemParaExcluir.tipo === "local") {
            pendentes = pendentes.filter(p => p.idLocal !== itemParaExcluir.id);
            desenharTabela();
        } else {
            await api.remover(itemParaExcluir.id);
            await recarregarItens();
        }

        fecharExclusao();
    } catch (erro) {
        alert(erro.message);
    }
});

// SALVAR: se houver pendentes, pede o garçom; se não, só volta
function fecharGarcom() {
    modalGarcom.style.display = "none";
    formGarcom.reset();
}
document.getElementById("fechar_garcom").addEventListener("click", fecharGarcom);

document.getElementById("btn_salvar").addEventListener("click", () => {
    if (pendentes.length === 0) {
        location.href = "contas.html";
        return;
    }

    modalGarcom.style.display = "flex";
    formGarcom.elements.codigoGarcom.focus();
});

// confirmou o garçom: agora sim tudo sobe de uma vez
formGarcom.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (salvando) return;

    const d = Object.fromEntries(new FormData(formGarcom));
    const erros = [];

    if (!/^\d{4}$/.test(d.codigoGarcom.trim())) erros.push("O código do garçom deve ter 4 dígitos.");
    if (!/^\d{4}$/.test(d.senhaGarcom)) erros.push("A senha deve ter 4 dígitos.");

    if (erros.length > 0) { alert(erros.join("\n\n")); return; }

    salvando = true;

    try {
        await api.lancar({
            contaId: contaId,
            codigoGarcom: d.codigoGarcom.trim(),
            senhaGarcom: d.senhaGarcom,
            itens: pendentes.map(p => ({ codigoItem: p.codigoItem, quantidade: p.quantidade }))
        });

        pendentes = [];
        location.href = "contas.html";
    } catch (erro) {
        alert("Não foi possível salvar: " + erro.message);
        formGarcom.elements.senhaGarcom.value = "";
        salvando = false;
    }
});

// VOLTAR
document.getElementById("btn_voltar").addEventListener("click", () => {
    if (pendentes.length > 0 && !confirm("Há itens não salvos. Sair mesmo assim? Eles serão perdidos.")) return;

    pendentes = [];
    location.href = "contas.html";
});

iniciar();