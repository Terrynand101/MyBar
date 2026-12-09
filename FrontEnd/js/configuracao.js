const URL_CONFIG = `${API_URL}/configuracao`;

const ROTULOS_MODO = {
    GESTAO: "Gestão",
    ATENDIMENTO: "Atendimento"
};

const modoAtual = document.getElementById("modo_atual");
const formIngresso = document.getElementById("form_ingresso");
const formLiberar = document.getElementById("form_liberar");
const formFechar = document.getElementById("form_fechar");
const btnLiberar = document.getElementById("btn_liberar");
const btnFechar = document.getElementById("btn_fechar");
const modalAdmin = document.getElementById("modal_admin");
const formAdmin = document.getElementById("form_admin");

let configuracao = null;
let acaoAposAdmin = null;

function dataLocal() {
    const d = new Date();
    const mes = String(d.getMonth() + 1).padStart(2, "0");
    const dia = String(d.getDate()).padStart(2, "0");
    return `${d.getFullYear()}-${mes}-${dia}`;
}

function horaLocal() {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

function preencherDataHora(form) {
    form.elements.data.value = dataLocal();
    form.elements.hora.value = horaLocal();
}

function formatarDataHora(valor) {
    return new Date(valor).toLocaleString("pt-BR", {dateStyle: "short", timeStyle: "short"});
}

function mostrarConfiguracao() {
    const rotulo = ROTULOS_MODO[configuracao.modoOperacao] ?? configuracao.modoOperacao;
    const desde = configuracao.dataHora ? ` desde ${formatarDataHora(configuracao.dataHora)}` : "";
    modoAtual.textContent = `Modo atual: ${rotulo}${desde}`;

    formIngresso.elements.masculino.value = configuracao.valorIngressoMasculino;
    formIngresso.elements.feminino.value = configuracao.valorIngressoFeminino;

    btnLiberar.disabled = configuracao.modoOperacao === "ATENDIMENTO";
    btnFechar.disabled = configuracao.modoOperacao === "GESTAO";
}

async function carregar() {
    try {
        const resposta = await fetch(URL_CONFIG);

        if (!resposta.ok) {
            throw new Error(`Erro ${resposta.status}`);
        }

        configuracao = await resposta.json();
        mostrarConfiguracao();
    } catch (erro) {
        console.log(erro);
        modoAtual.textContent = "Nao foi possivel carregar a configuracao";
    }
}

async function enviar(url, metodo, corpo, mensagemConflito, mensagemSucesso) {
    try {
        const resposta = await fetch(url, {
            method: metodo,
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(corpo)
        });

        if (resposta.status === 409) {
            alert(mensagemConflito);
            await carregar();
            return;
        }

        if (!resposta.ok) {
            throw new Error(`Erro ${resposta.status}`);
        }

        await carregar();
        if (mensagemSucesso) {
            alert(mensagemSucesso);
        }
    } catch (erro) {
        console.log(erro);
        alert("Não foi possivel salvar a configuração");
    }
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

formIngresso.addEventListener("submit", (event) => {
    event.preventDefault();

    const d = Object.fromEntries(new FormData(formIngresso));
    const erros = [];

    if (d.masculino === "" || Number(d.masculino) < 0) {
        erros.push("Informe o valor do ingresso masculino.");
    }

    if (d.feminino === "" || Number(d.feminino) < 0) {
        erros.push("Informe o valor do ingresso feminino.");
    }

    if (erros.length > 0) {
        alert(erros.join("\n\n"));
        return;
    }

    const corpo = {
        valorMasculino: Number(d.masculino),
        valorFeminino: Number(d.feminino)
    };

    pedirAdmin(() => enviar(`${URL_CONFIG}/ingresso`, "PUT", corpo, "", "Valores de ingresso salvos."));
});

function tratarMudancaModo(form, rota, mensagemConflito) {
    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const d = Object.fromEntries(new FormData(form));

        if (!d.data || !d.hora) {
            alert("Informe a data e a hora.");
            return;
        }

        const corpo = {data: d.data, hora: d.hora};

        pedirAdmin(() => enviar(`${URL_CONFIG}/${rota}`, "POST", corpo, mensagemConflito, ""));
    });
}

tratarMudancaModo(formLiberar, "liberar", "O atendimento já está liberado.");
tratarMudancaModo(formFechar, "fechar", "O atendimento já está fechado.");

preencherDataHora(formLiberar);
preencherDataHora(formFechar);
carregar();
