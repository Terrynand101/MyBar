package br.com.MyBar_API.MyBar_Project.dto;

import java.math.BigDecimal;
import java.util.List;

import br.com.MyBar_API.MyBar_Project.model.Pagamento;

public class FecharConta {

    private Integer contaId;
    private BigDecimal valorTotal;
    private BigDecimal valorPago;
    private String codigoGarcom;
    private String senhaGarcom;
    private List<Pagamento> formasDePagamento;
    
	public Integer getContaId() {
		return contaId;
	}
	public void setContaId(Integer contaId) {
		this.contaId = contaId;
	}
	public BigDecimal getValorTotal() {
		return valorTotal;
	}
	public void setValorTotal(BigDecimal valorTotal) {
		this.valorTotal = valorTotal;
	}
	public BigDecimal getValorPago() {
		return valorPago;
	}
	public void setValorPago(BigDecimal valorPago) {
		this.valorPago = valorPago;
	}
	public String getCodigoGarcom() {
		return codigoGarcom;
	}
	public void setCodigoGarcom(String codigoGarcom) {
		this.codigoGarcom = codigoGarcom;
	}
	public String getSenhaGarcom() {
		return senhaGarcom;
	}
	public void setSenhaGarcom(String senhaGarcom) {
		this.senhaGarcom = senhaGarcom;
	}
	public List<Pagamento> getFormasDePagamento() {
		return formasDePagamento;
	}
	public void setFormasDePagamento(List<Pagamento> formasDePagamento) {
		this.formasDePagamento = formasDePagamento;
	}
    
    
    
	
    
    

    
}
