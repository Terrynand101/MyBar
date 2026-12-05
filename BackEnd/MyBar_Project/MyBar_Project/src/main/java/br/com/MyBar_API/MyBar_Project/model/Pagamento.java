package br.com.MyBar_API.MyBar_Project.model;

import java.math.BigDecimal;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name="pagamento")
public class Pagamento {
	
	@Id
	@GeneratedValue(strategy=GenerationType.IDENTITY)
	@Column(name="id")
	private Integer id;
	
	@Enumerated(EnumType.STRING)
	@Column(name="forma", length=45, nullable=false)
	private FormaPagamento forma;
	
	@Column(name="valor", nullable=false)
	private BigDecimal valor;
	
	@Column(name="ativo", nullable=false)
	private boolean ativo=true;
	
	@ManyToOne(optional = false)
	@JoinColumn(name = "conta_id")
	private Conta conta;

	@ManyToOne(optional = false)
	@JoinColumn(name = "quem_lancou_id")
	private Usuario quemLancou;

	@ManyToOne
	@JoinColumn(name = "quem_excluiu_id")
	private Usuario quemExcluiu;


	public Integer getId() {
		return id;
	}

	public void setId(Integer id) {
		this.id = id;
	}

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

	public boolean isAtivo() {
		return ativo;
	}

	public void setAtivo(boolean ativo) {
		this.ativo = ativo;
	}

	public Conta getConta() {
		return conta;
	}

	public void setConta(Conta conta) {
		this.conta = conta;
	}

	public Usuario getQuemLancou() {
		return quemLancou;
	}

	public void setQuemLancou(Usuario quemLancou) {
		this.quemLancou = quemLancou;
	}

	public Usuario getQuemExcluiu() {
		return quemExcluiu;
	}

	public void setQuemExcluiu(Usuario quemExcluiu) {
		this.quemExcluiu = quemExcluiu;
	}
	
	
	
	
	
	

}
