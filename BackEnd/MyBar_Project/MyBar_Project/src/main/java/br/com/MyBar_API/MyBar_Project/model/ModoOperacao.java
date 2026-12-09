package br.com.MyBar_API.MyBar_Project.model;

public enum ModoOperacao {
	GESTAO("Gestão"),
    ATENDIMENTO("Atendimento");

    private final String descricao;

    ModoOperacao(String descricao) {
        this.descricao = descricao;
    }

    public String getDescricao() {
        return descricao;
    }

}
