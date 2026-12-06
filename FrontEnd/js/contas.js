// modal
const modal = document.getElementById("cadastro_modal");
const btnAbrir = document.getElementById("btn-abrir");
const btnFechar = document.getElementById("btn-fechar");
const form = document.getElementById("form_conta");

function abrirModal() {
    modal.style.display = "flex";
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

// valida cpf
function cpfValido(cpf) {
    const d = cpf.replace(/\D/g, "");
    if (d.length !== 11 || /^(\d)\1{10}$/.test(d)) return false;

    for (const tamanho of [9, 10]) {
        let soma = 0;

        for (let i = 0; i < tamanho; i++) {
            soma += Number(d[i]) * (tamanho + 1 - i);
        }

        const digito = ((soma * 10) % 11) % 10;
        if (digito !== Number(d[tamanho])) return false;
    }

    return true;
}

// valida os dados do formulario
function validarDados(dados) {
    const erros = [];

    if (!dados.cpf || dados.cpf.trim() === "") {
        erros.push("Campo CPF deve estar preenchido.");
    } else if (!cpfValido(dados.cpf)) {
        erros.push("Informe um CPF válido.");
    }

    if (!dados.nome || dados.nome.trim() === "") {
        erros.push("Campo nome deve estar preenchido.");
    } else if (dados.nome.length > 255) {
        erros.push("O nome deve ter até 255 caracteres.");
    }

    if (!dados.celular || dados.celular.trim() === "") {
        erros.push("Campo celular deve estar preenchido.");
    } else if (!/^\d{2} \d{5}-\d{4}$/.test(dados.celular.trim())) {
        erros.push("O celular deve estar no formato 99 99999-9999.");
    }

    if (!dados.sexo) {
        erros.push("Escolha o sexo.");
    } else if (dados.sexo !== "MASCULINO" && dados.sexo !== "FEMININO") {
        erros.push("Sexo inválido.");
    }

    if (!dados.numero || dados.numero.trim() === "") {
        erros.push("Campo número da conta deve estar preenchido.");
    } else if (!/^\d{4}$/.test(dados.numero.trim())) {
        erros.push("O número da conta deve ter de 1 a 4 dígitos.");
    }

    if (!dados.codigoGarcom || dados.codigoGarcom.trim() === "") {
        erros.push("Campo código do garçom deve estar preenchido.");
    } else if (!/^\d{4}$/.test(dados.codigoGarcom.trim())) {
        erros.push("O código do garçom deve ter exatamente 4 dígitos.");
    }

    if (!dados.senhaGarcom || dados.senhaGarcom.trim() === "") {
        erros.push("Campo senha deve estar preenchido.");
    } else if (!/^\d{4}$/.test(dados.senhaGarcom)) {
        erros.push("A senha deve ter exatamente 4 dígitos.");
    }

    return erros;
}

// todo: put na api, esperar controller ficar pronto
form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const dados = Object.fromEntries(new FormData(form));
    const erros = validarDados(dados);

    if (erros.length > 0) {
        alert(erros.join("\n\n"));
        return;
    }

    console.log(dados)
    const corpo = {
        cpf: dados.cpf.trim(),
        nome: dados.nome.trim(),
        celular: dados.celular.trim(),
        sexo: dados.sexo,
        numero: Number(dados.numero),
        codigoGarcom: dados.codigoGarcom.trim(),
        senhaGarcom: dados.senhaGarcom.trim()
    };

    let metodo = "POST";
    let url = `${API_URL}/contas`;

    try {
        const resposta = await fetch(url, {
            method: metodo,
            headers: { "Content-Type": "application/json"},
            body: JSON.stringify(corpo)
        });
        if (resposta.status === 409) {
            alert("essa conta ja existe");
            return
        }
        if (!resposta.ok) {
            throw new Error(`Erro ${resposta.status} : ${await resposta.text()}`);
        }
        
        fecharModal();
        carregar()
    } catch (erro) {
        console.log(erro);
        alert("Nao foi possivel registrar a conta")
    }
})

// dados de teste


function formatarCpf(cpf) {
    const d = String(cpf).replace(/\D/g, "");
    if (d.length !== 11) return cpf;
    return `${d.slice(0, 3)}.${d.slice(3, 6)}.${d.slice(6, 9)}-${d.slice(9)}`
}

const tabela = document.getElementById("tabela_contas");

function desenharTabela(lista) {
    tabela.innerHTML = "";

    for (const i of lista) {
        const aberta = i.status === "ABERTA"
        const tr = document.createElement("tr");
        
        const valores = [
            formatarCpf(i.cliente.cpf),
            i.cliente.nome,
            i.cliente.celular,
            i.numero,
            aberta ? "Sim" : "Não"
        ];

        for (const valor of valores) {
            const td = document.createElement("td");
            td.textContent = valor;
            tr.appendChild(td);
        }

        tabela.appendChild(tr);
    }
}

// pesquisar e ordenar as contas
const formPesquisa = document.getElementById("form_pesquisa");
const buscaTexto = document.getElementById("busca_texto");
const buscaCampo = document.getElementById("busca_campo");
const buscaAberta = document.getElementById("busca_aberta");

const CAMPOS = {
    cpf: c => c.cliente.cpf,
    nome: c => c.cliente.nome,
    celular: c => c.cliente.celular,
    numero: c => String(c.numero)
};

// retira tudo que nao eh um digito de uma string
function somenteDigitos(texto) {
    return String(texto).replace(/\D/g, "");
}

// tira os acentos e colocar tudo em caixa baixa
function normalizar(texto) {
    return String(texto).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}


function combina(campo, conta, texto) {
    const valor = CAMPOS[campo](conta);

    console.log(campo, "| texto:", texto, "| valor:", valor);
    if (campo === "cpf" || campo === "celular") {
        const digitos = somenteDigitos(texto);
        return digitos !== "" && somenteDigitos(valor).includes(digitos);
    }

    if (campo === "numero") {
        return String(valor) === texto;
    }

    return normalizar(valor).includes(normalizar(texto));
}

function pesquisar() {
    const texto = buscaTexto.value.trim();
    const campo = buscaCampo.value;
    const aberta = buscaAberta.value;

    const resultado = contas
        .filter(c => {
            if (texto === "") return true;
            if (campo === "") {
                return Object.keys(CAMPOS).some(k => combina(k, c, texto));
            }

            return combina(campo, c, texto);
        })
        .filter(c => aberta === "" || (aberta === "SIM") === (c.status === "ABERTA"))
        .sort((a, b) => a.cliente.nome.localeCompare(b.cliente.nome, "pt-BR"));

    desenharTabela(resultado)
}

formPesquisa.addEventListener("submit", (event) => {
    event.preventDefault();
    pesquisar()
});

async function carregar() {
    try {
        const resposta = await fetch(`${API_URL}/contas`);

        if (!resposta.ok) throw new Error(`Erro ${resposta.status}`);
        contas = await resposta.json();
        pesquisar();
    } catch (erro) {
        console.log(erro);
        alert("Nao foi possivel carregar as contas")
    }
}

carregar();