const form = document.getElementById("form_login");

// quem já está logado vai direto para a home
if (sessionStorage.getItem("usuario")) {
    location.replace("index.html");
}

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const d = Object.fromEntries(new FormData(form));
    const erros = [];

    if (!/^\d{4}$/.test(d.codigo.trim())) {
        erros.push("O código deve ter 4 dígitos.");
    }

    if (!d.email || !d.email.includes("@")) {
        erros.push("Informe um e-mail válido.");
    }

    if (!/^\d{4}$/.test(d.senha)) {
        erros.push("A senha deve ter 4 dígitos.");
    }

    if (erros.length > 0) {
        alert(erros.join("\n\n"));
        return;
    }

    const params = new URLSearchParams({
        codigo: d.codigo.trim(),
        email: d.email.trim(),
        senha: d.senha
    });

    try {
        const resposta = await fetch(`${API_URL}/login?${params}`);

        if (resposta.status === 401) {
            alert("Código, e-mail ou senha inválidos.");
            form.elements.senha.value = "";
            return;
        }

        if (!resposta.ok) throw new Error(`Erro ${resposta.status}`);

        const usuario = await resposta.json();

        if (usuario.ativo === false) {
            alert("Este usuário está inativo.");
            return;
        }

        // guarda só o necessário (o backend devolve a senha no JSON, não a guardo)
        sessionStorage.setItem("usuario", JSON.stringify({
            id: usuario.id,
            codigo: usuario.codigo,
            nome: usuario.nome,
            tipo: usuario.tipo
        }));

        location.href = "index.html";
    } catch (erro) {
        console.log(erro);
        alert("Não foi possível entrar.");
    }
});