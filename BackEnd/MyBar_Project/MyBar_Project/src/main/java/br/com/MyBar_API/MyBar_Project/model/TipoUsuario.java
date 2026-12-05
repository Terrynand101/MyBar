package br.com.MyBar_API.MyBar_Project.model;

public enum TipoUsuario {
	
	ADMINISTRADOR("Administrador"),
    COZINHA("Cozinha"),
    GARCOM("Garçom"),
    ATENDENTE("Atendente");

    private final String descricao;

    TipoUsuario(String descricao) {
        this.descricao = descricao;
    }

    public String getDescricao() {
        return descricao;
    }

}
