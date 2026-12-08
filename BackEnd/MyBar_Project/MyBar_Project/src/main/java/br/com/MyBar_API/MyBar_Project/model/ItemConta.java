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
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name="item_conta")
public class ItemConta {
	
	@Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @ManyToOne(optional = false)
    @JoinColumn(name = "conta_id")
    private Conta conta;

    @ManyToOne(optional = false)
    @JoinColumn(name = "item_cardapio_id")
    private ItemCardapio itemCardapio;

    @Column(nullable = false)
    private Integer quantidade;

    @Column(name = "valor_unitario", nullable = false, precision = 10, scale = 2)
    private BigDecimal valorUnitario;

    @Column(nullable = false)
    private boolean ativo = true;

    @ManyToOne(optional = false)
    @JoinColumn(name = "quem_lancou_id")
    private Usuario quemLancou;

    @ManyToOne
    @JoinColumn(name = "quem_removeu_id")
    private Usuario quemRemoveu;

    @Column(name = "data_solicitacao", nullable = false)
    private LocalDateTime dataSolicitacao;

    @Column(name = "data_recebimento_cozinha")
    private LocalDateTime dataRecebimentoCozinha;

    @Column(name = "data_entrega_cozinha")
    private LocalDateTime dataEntregaCozinha;

    @Column(name = "data_recebimento_bar")
    private LocalDateTime dataRecebimentoBar;

    @Column(name = "data_entrega_bar")
    private LocalDateTime dataEntregaBar;

	@ManyToOne
	@JoinColumn(name = "garcom_entrega_id")
	private Usuario garcomEntrega;

	@ManyToOne
	@JoinColumn(name = "atendente_entrega_id")
	private Usuario atendenteEntrega;

	@Enumerated(EnumType.STRING)
	@Column(name = "status", length = 20, nullable = false)
	private StatusPedido status = StatusPedido.SOLICITADO;

	public StatusPedido getStatus() {
		return status;
	}

	public void setStatus(StatusPedido status) {
		this.status = status;
	}

	public Integer getId() {
		return id;
	}

	public void setId(Integer id) {
		this.id = id;
	}

	public Conta getConta() {
		return conta;
	}

	public void setConta(Conta conta) {
		this.conta = conta;
	}

	public ItemCardapio getItemCardapio() {
		return itemCardapio;
	}

	public void setItemCardapio(ItemCardapio itemCardapio) {
		this.itemCardapio = itemCardapio;
	}

	public Integer getQuantidade() {
		return quantidade;
	}

	public void setQuantidade(Integer quantidade) {
		this.quantidade = quantidade;
	}

	public BigDecimal getValorUnitario() {
		return valorUnitario;
	}

	public void setValorUnitario(BigDecimal valorUnitario) {
		this.valorUnitario = valorUnitario;
	}

	public boolean isAtivo() {
		return ativo;
	}

	public void setAtivo(boolean ativo) {
		this.ativo = ativo;
	}

	public Usuario getQuemLancou() {
		return quemLancou;
	}

	public void setQuemLancou(Usuario quemLancou) {
		this.quemLancou = quemLancou;
	}

	public Usuario getQuemRemoveu() {
		return quemRemoveu;
	}

	public void setQuemRemoveu(Usuario quemRemoveu) {
		this.quemRemoveu = quemRemoveu;
	}

	public LocalDateTime getDataSolicitacao() {
		return dataSolicitacao;
	}

	public void setDataSolicitacao(LocalDateTime dataSolicitacao) {
		this.dataSolicitacao = dataSolicitacao;
	}

	public LocalDateTime getDataRecebimentoCozinha() {
		return dataRecebimentoCozinha;
	}

	public void setDataRecebimentoCozinha(LocalDateTime dataRecebimentoCozinha) {
		this.dataRecebimentoCozinha = dataRecebimentoCozinha;
	}

	public LocalDateTime getDataEntregaCozinha() {
		return dataEntregaCozinha;
	}

	public void setDataEntregaCozinha(LocalDateTime dataEntregaCozinha) {
		this.dataEntregaCozinha = dataEntregaCozinha;
	}

	public LocalDateTime getDataRecebimentoBar() {
		return dataRecebimentoBar;
	}

	public void setDataRecebimentoBar(LocalDateTime dataRecebimentoBar) {
		this.dataRecebimentoBar = dataRecebimentoBar;
	}

	public LocalDateTime getDataEntregaBar() {
		return dataEntregaBar;
	}

	public void setDataEntregaBar(LocalDateTime dataEntregaBar) {
		this.dataEntregaBar = dataEntregaBar;
	}

	public Usuario getGarcomEntrega() {
		return garcomEntrega;
	}

	public void setGarcomEntrega(Usuario garcomEntrega) {
		this.garcomEntrega = garcomEntrega;
	}

	public Usuario getAtendenteEntrega() {
		return atendenteEntrega;
	}

	public void setAtendenteEntrega(Usuario atendenteEntrega) {
		this.atendenteEntrega = atendenteEntrega;
	}
    
    

}
