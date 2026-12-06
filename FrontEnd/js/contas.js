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

// dados de teste
let contas = [
  { id: 1, numero: 120, status: "ABERTA", dataAbertura: "2026-12-05T21:32:00",
    cliente: { cpf: "52601815906", nome: "Raimundo Moura", celular: "86 99999-9999", sexo: "MASCULINO" },
    garconAbertura: { codigo: "1010", nome: "João Limão" } },

  { id: 2, numero: 108, status: "ABERTA", dataAbertura: "2026-12-05T20:10:00",
    cliente: { cpf: "08301661305", nome: "Kelson Aires", celular: "86 98888-8888", sexo: "MASCULINO" },
    garconAbertura: { codigo: "1010", nome: "João Limão" } },

  { id: 3, numero: 33, status: "FECHADA", dataAbertura: "2026-12-04T22:45:00",
    cliente: { cpf: "18609139034", nome: "Maria Alice Sousa", celular: "86 98123-4567", sexo: "FEMININO" },
    garconAbertura: { codigo: "1011", nome: "Ana Paula" } },

  { id: 4, numero: 7, status: "ABERTA", dataAbertura: "2026-12-05T19:05:00",
    cliente: { cpf: "99603082430", nome: "Ana Beatriz Carvalho", celular: "86 99456-7788", sexo: "FEMININO" },
    garconAbertura: { codigo: "1011", nome: "Ana Paula" } },

  { id: 5, numero: 1204, status: "ABERTA", dataAbertura: "2026-12-05T22:18:00",
    cliente: { cpf: "62819482112", nome: "Zélia Nascimento Albuquerque Figueiredo de Sá", celular: "86 99211-3344", sexo: "FEMININO" },
    garconAbertura: { codigo: "1012", nome: "Carlos Eduardo" } },

  { id: 6, numero: 15, status: "FECHADA", dataAbertura: "2026-12-04T23:50:00",
    cliente: { cpf: "99351819019", nome: "Álvaro Teixeira", celular: "86 98765-4321", sexo: "MASCULINO" },
    garconAbertura: { codigo: "1012", nome: "Carlos Eduardo" } },

  // mesmo cliente do id 1, mas conta antiga já fechada
  { id: 7, numero: 42, status: "FECHADA", dataAbertura: "2026-11-28T21:00:00",
    cliente: { cpf: "52601815906", nome: "Raimundo Moura", celular: "86 99999-9999", sexo: "MASCULINO" },
    garconAbertura: { codigo: "1010", nome: "João Limão" } },

  // aberta depois da meia-noite
  { id: 8, numero: 250, status: "ABERTA", dataAbertura: "2026-12-05T00:40:00",
    cliente: { cpf: "75749118606", nome: "Beatriz Lima", celular: "86 99701-2020", sexo: "FEMININO" },
    garconAbertura: { codigo: "1012", nome: "Carlos Eduardo" } },

  // dois clientes com o mesmo nome e CPFs diferentes
  { id: 9, numero: 88, status: "ABERTA", dataAbertura: "2026-12-05T20:55:00",
    cliente: { cpf: "54323194897", nome: "João Silva", celular: "86 98001-1111", sexo: "MASCULINO" },
    garconAbertura: { codigo: "1011", nome: "Ana Paula" } },

  { id: 10, numero: 91, status: "ABERTA", dataAbertura: "2026-12-05T21:02:00",
    cliente: { cpf: "93786579741", nome: "João Silva", celular: "86 98002-2222", sexo: "MASCULINO" },
    garconAbertura: { codigo: "1010", nome: "João Limão" } },

  { id: 11, numero: 3, status: "FECHADA", dataAbertura: "2026-12-04T21:15:00",
    cliente: { cpf: "25276018987", nome: "Lúcia Helena Ramos", celular: "86 99333-5566", sexo: "FEMININO" },
    garconAbertura: { codigo: "1010", nome: "João Limão" } }
];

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

pesquisar();