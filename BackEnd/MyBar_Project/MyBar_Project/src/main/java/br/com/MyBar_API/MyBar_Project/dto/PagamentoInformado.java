package br.com.MyBar_API.MyBar_Project.dto;

import java.math.BigDecimal;

import br.com.MyBar_API.MyBar_Project.model.FormaPagamento;

public class PagamentoInformado {
	private FormaPagamento forma;
	private BigDecimal valor;
	
	public FormaPagamento getForma() {
		return forma;
	}
	public void setForma(FormaPagamento forma) {
		this.forma = forma;
	}
	public BigDecimal getValor() {
		return valor;
	}
	public void setValor(BigDecimal valor) {
		this.valor = valor;
	}
	
	
}