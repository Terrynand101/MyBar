package br.com.MyBar_API.MyBar_Project.model;

public enum StatusPedido {
    SOLICITADO("Solicitado"),
    RECEBIDO("Recebido"),
    EM_PREPARACAO("Em Preparação"),
    ENTREGUE("Entregue");

    private final String descricao;

    StatusPedido(String descricao) {
        this.descricao = descricao;
    }

    public String getDescricao() {
        return descricao;
    }
}