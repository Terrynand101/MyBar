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

// verificar valores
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

