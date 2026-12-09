package br.com.MyBar_API.MyBar_Project.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.Map;
import java.util.TreeMap;

public class RelatorioContas {
	
	private LocalDate inicio;
	private LocalDate fim;
	private int totalContas;
	private BigDecimal ticketMedio = BigDecimal.ZERO;
	private BigDecimal faturamentoTotal = BigDecimal.ZERO;
	private BigDecimal ingressos = BigDecimal.ZERO;
	private BigDecimal gorjetas = BigDecimal.ZERO;
	private Map<String, BigDecimal> porTipo = new TreeMap<>();
	private Map<String, BigDecimal> porFormaPagamento = new TreeMap<>();
	
	public LocalDate getInicio() {
		return inicio;
	}
	public void setInicio(LocalDate inicio) {
		this.inicio = inicio;
	}
	public LocalDate getFim() {
		return fim;
	}
	public void setFim(LocalDate fim) {
		this.fim = fim;
	}
	public int getTotalContas() {
		return totalContas;
	}
	public void setTotalContas(int totalContas) {
		this.totalContas = totalContas;
	}
	public BigDecimal getTicketMedio() {
		return ticketMedio;
	}
	public void setTicketMedio(BigDecimal ticketMedio) {
		this.ticketMedio = ticketMedio;
	}
	public BigDecimal getFaturamentoTotal() {
		return faturamentoTotal;
	}
	public void setFaturamentoTotal(BigDecimal faturamentoTotal) {
		this.faturamentoTotal = faturamentoTotal;
	}
	public BigDecimal getIngressos() {
		return ingressos;
	}
	public void setIngressos(BigDecimal ingressos) {
		this.ingressos = ingressos;
	}
	public BigDecimal getGorjetas() {
		return gorjetas;
	}
	public void setGorjetas(BigDecimal gorjetas) {
		this.gorjetas = gorjetas;
	}
	public Map<String, BigDecimal> getPorTipo() {
		return porTipo;
	}
	public void setPorTipo(Map<String, BigDecimal> porTipo) {
		this.porTipo = porTipo;
	}
	public Map<String, BigDecimal> getPorFormaPagamento() {
		return porFormaPagamento;
	}
	public void setPorFormaPagamento(Map<String, BigDecimal> porFormaPagamento) {
		this.porFormaPagamento = porFormaPagamento;
	}
	
	

}
