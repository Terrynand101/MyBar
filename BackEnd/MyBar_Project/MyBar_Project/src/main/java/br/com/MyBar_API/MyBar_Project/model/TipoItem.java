package br.com.MyBar_API.MyBar_Project.model;

import java.math.BigDecimal;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name="tipo_item")
public class TipoItem {
	
	@Id
	@GeneratedValue(strategy=GenerationType.IDENTITY)
	@Column(name="id")
	private Integer id;
	
	@Column(name="codigo", length=4, nullable=false, unique=true)
	private String codigo;
	
	@Column(name="descricao", length=45, nullable=false)
	private String descricao;
	
	@Column(name="gorjeta", nullable=false)
	private BigDecimal gorjeta;
	
	@Column(name="cozinha", nullable=false)
	private boolean cozinha;
	
	@Column(name="ativo", nullable=false)
	private boolean ativo=true;

	public Integer getId() {
		return id;
	}

	public void setId(Integer id) {
		this.id = id;
	}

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

	public BigDecimal getGorjeta() {
		return gorjeta;
	}

	public void setGorjeta(BigDecimal gorjeta) {
		this.gorjeta = gorjeta;
	}

	public boolean isCozinha() {
		return cozinha;
	}

	public void setCozinha(boolean cozinha) {
		this.cozinha = cozinha;
	}

	public boolean isAtivo() {
		return ativo;
	}

	public void setAtivo(boolean ativo) {
		this.ativo = ativo;
	}
	
	
	
}
