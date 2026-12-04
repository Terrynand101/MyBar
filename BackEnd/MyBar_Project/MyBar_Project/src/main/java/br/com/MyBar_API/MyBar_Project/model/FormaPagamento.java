package br.com.MyBar_API.MyBar_Project.model;

public enum FormaPagamento {
	PIX("pix"),
	CREDITO("crédito"),
	DEBITO("debito"),
	ESPECIE("especie");
	
	private final String pagamento;
	
	FormaPagamento(String pagamento){
		this.pagamento=pagamento;
	}
	
	public String getPagamento() {
		return this.pagamento;
	}
	

}
