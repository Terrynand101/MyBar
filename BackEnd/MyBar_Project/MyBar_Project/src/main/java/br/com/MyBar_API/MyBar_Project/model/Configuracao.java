package br.com.MyBar_API.MyBar_Project.model;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name="configuracao")
public class Configuracao {

	@Id
	@GeneratedValue(strategy=GenerationType.IDENTITY)
	@Column(name="id")
	private Integer id;

	@Column(name="valor_ingresso_masc", nullable=false, precision=10, scale=2)
	private BigDecimal valorIngressoMasculino = BigDecimal.ZERO;

	@Column(name="valor_ingresso_femin", nullable=false, precision=10, scale=2)
	private BigDecimal valorIngressoFeminino = BigDecimal.ZERO;

	@Enumerated(EnumType.STRING)
	@Column(name="modo_operacao", length=20, nullable=false)
	private ModoOperacao modoOperacao = ModoOperacao.GESTAO;

	@Column(name="data_hora")
	private LocalDateTime dataHora;

	public Integer getId() {
		return id;
	}

	public void setId(Integer id) {
		this.id = id;
	}

	public BigDecimal getValorIngressoMasculino() {
		return valorIngressoMasculino;
	}

	public void setValorIngressoMasculino(BigDecimal valorIngressoMasculino) {
		this.valorIngressoMasculino = valorIngressoMasculino;
	}

	public BigDecimal getValorIngressoFeminino() {
		return valorIngressoFeminino;
	}

	public void setValorIngressoFeminino(BigDecimal valorIngressoFeminino) {
		this.valorIngressoFeminino = valorIngressoFeminino;
	}

	public ModoOperacao getModoOperacao() {
		return modoOperacao;
	}

	public void setModoOperacao(ModoOperacao modoOperacao) {
		this.modoOperacao = modoOperacao;
	}

	public LocalDateTime getDataHora() {
		return dataHora;
	}

	public void setDataHora(LocalDateTime dataHora) {
		this.dataHora = dataHora;
	}  
	
	
	
	

	
}