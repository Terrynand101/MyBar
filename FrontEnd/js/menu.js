const LINKS = [
    {href: "index.html", texto: "Home"},
    {href: "contas.html", texto: "Contas"},
    {href: "cardapio.html", texto: "Cardapio"},
    {href: "tipos-item.html", texto: "Tipos de Item"},
    {href: "cozinha.html", texto: "Cozinha"},
    {href: "usuarios.html", texto: "Usuarios"},
    {href: "balcao.html", texto: "Balcao"},
    {href: "configuracao.html", texto: "Configuração"}
];

function montarMenu() {
    const paginaAtual = location.pathname.split("/").pop() || "index.html";

    const nav = document.createElement("nav");
    nav.className = "menu"

    const marca = document.createElement("span");
    marca.className = "menu-marca";
    marca.textContent = "MyBar";
    nav.appendChild(marca);

    for (const i of LINKS) {
        const link = document.createElement("a");
        link.href = i.href;
        link.textContent = i.texto;

        if (i.href === paginaAtual) {
            link.classList.add("ativo");
        }

        nav.appendChild(link)
    }

    document.body.prepend(nav);
}

montarMenu();