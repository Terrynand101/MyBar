package br.com.MyBar_API.MyBar_Project.dto;

import java.math.BigDecimal;

public class IngressoConfig {
	private BigDecimal valorMasculino;
	private BigDecimal valorFeminino;
	
	public BigDecimal getValorMasculino() {
		return valorMasculino;
	}
	public void setValorMasculino(BigDecimal valorMasculino) {
		this.valorMasculino = valorMasculino;
	}
	public BigDecimal getValorFeminino() {
		return valorFeminino;
	}
	public void setValorFeminino(BigDecimal valorFeminino) {
		this.valorFeminino = valorFeminino;
	}
	
	

}
