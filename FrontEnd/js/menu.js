(function () {
const PAGINAS = {
    "index.html":        {texto: "Home",          menu: true,  tipos: ["ADMINISTRADOR", "GARCOM", "COZINHA", "ATENDENTE"]},
    "contas.html":       {texto: "Contas",        menu: true,  tipos: ["GARCOM"]},
    "lancar-item.html":  {                        menu: false, tipos: ["GARCOM"]},
    "fechar-conta.html": {                        menu: false, tipos: ["GARCOM"]},
    "cozinha.html":      {texto: "Cozinha",       menu: true,  tipos: ["COZINHA"]},
    "balcao.html":       {texto: "Balcao",        menu: true,  tipos: ["ATENDENTE"]},
    "cardapio.html":     {texto: "Cardapio",      menu: true,  tipos: ["ADMINISTRADOR"]},
    "tipos-item.html":   {texto: "Tipos de Item", menu: true,  tipos: ["ADMINISTRADOR"]},
    "usuarios.html":     {texto: "Usuarios",      menu: true,  tipos: ["ADMINISTRADOR"]},
    "configuracao.html": {texto: "Configuracao",  menu: true,  tipos: ["ADMINISTRADOR"]},
    "relatorio.html":    {texto: "Relatorio",     menu: true,  tipos: ["ADMINISTRADOR"]}
};

const ROTULOS_TIPO = {
    ADMINISTRADOR: "Administrador",
    GARCOM: "Garçom",
    COZINHA: "Cozinha",
    ATENDENTE: "Atendente"
};

function usuarioLogado() {
    try {
        return JSON.parse(sessionStorage.getItem("usuario"));
    } catch (erro) {
        return null;
    }
}

function sair() {
    sessionStorage.removeItem("usuario");
    location.replace("login.html");
}

function paginaAtual() {
    return location.pathname.split("/").pop() || "index.html";
}

function temAcesso(usuario, pagina) {
    const regra = PAGINAS[pagina];
    return regra !== undefined && regra.tipos.includes(usuario.tipo);
}

function montarMenu(usuario) {
    const atual = paginaAtual();

    const nav = document.createElement("nav");
    nav.className = "menu";

    const marca = document.createElement("span");
    marca.className = "menu-marca";
    marca.textContent = "MyBar";
    nav.appendChild(marca);

    for (const [pagina, regra] of Object.entries(PAGINAS)) {
        if (!regra.menu || !regra.tipos.includes(usuario.tipo)) continue;

        const link = document.createElement("a");
        link.href = pagina;
        link.textContent = regra.texto;

        if (pagina === atual) {
            link.classList.add("ativo");
        }

        nav.appendChild(link);
    }

    // quem está logado + botão Sair, no canto direito
    const info = document.createElement("span");
    info.className = "menu-usuario";
    info.style.marginLeft = "auto";
    info.textContent = `${usuario.nome} (${ROTULOS_TIPO[usuario.tipo] ?? usuario.tipo})`;
    nav.appendChild(info);

    const botaoSair = document.createElement("a");
    botaoSair.href = "#";
    botaoSair.textContent = "Sair";
    botaoSair.addEventListener("click", (event) => {
        event.preventDefault();
        sair();
    });
    nav.appendChild(botaoSair);

    document.body.prepend(nav);
}

function iniciarMenu() {
    const usuario = usuarioLogado();

    // sem login: vai para a tela de login
    if (!usuario) {
        location.replace("login.html");
        return;
    }

    // sem permissão para esta página: volta para a home
    if (!temAcesso(usuario, paginaAtual())) {
        location.replace("index.html");
        return;
    }

    montarMenu(usuario);

    const boasVindas = document.getElementById("boas_vindas");
    if (boasVindas) {
        boasVindas.textContent = `Bem-vindo, ${usuario.nome}!`;
    }
}

iniciarMenu();

window.usuarioLogado = usuarioLogado;
window.sair = sair;
})();