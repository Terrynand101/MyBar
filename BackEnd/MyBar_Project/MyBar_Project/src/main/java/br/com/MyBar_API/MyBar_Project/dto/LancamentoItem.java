package br.com.MyBar_API.MyBar_Project.dto;

import java.util.List;

public class LancamentoItem {

	private Integer contaId;
	private String codigoGarcom;
	private String senhaGarcom;
	private List<ItemPedido> itens;
	
	public Integer getContaId() {
		return contaId;
	}
	public void setContaId(Integer contaId) {
		this.contaId = contaId;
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
	public List<ItemPedido> getItens() {
		return itens;
	}
	public void setItens(List<ItemPedido> itens) {
		this.itens = itens;
	}
	
	
	
	
	
	

    
    
}
