package br.com.MyBar_API.MyBar_Project.dto;

import java.math.BigDecimal;

public class AdicionarItemNoCardapio {

    private String codigo;
    private String descricao;
    private Integer tipoId;
    private BigDecimal valor_unitario;
    private BigDecimal gorjeta;
    
	public String getCodigo() {
		return codigo;
	}
	public void setCodigo(String codigo) {
		this.codigo = codigo;
	}
	public String getDescricao() {
		return descricao;
	}
	public void setDescricao(String descricao) {
		this.descricao = descricao;
	}
	public BigDecimal getValor_unitario() {
		return valor_unitario;
	}
	public void setValor_unitario(BigDecimal valor_unitario) {
		this.valor_unitario = valor_unitario;
	}
	public BigDecimal getGrojeta() {
		return gorjeta;
	}
	public void setGrojeta(BigDecimal grojeta) {
		this.gorjeta = grojeta;
	}
	public Integer getTipoId() {
		return tipoId;
	}
	public void setTipoId(Integer tipoId) {
		this.tipoId = tipoId;
	}

    
}
