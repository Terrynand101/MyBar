package br.com.MyBar_API.MyBar_Project.model;

public enum StatusConta {
	
	ABERTA("aberta"),
	FECHADA("fechada");
	
	private final String status;
	
	StatusConta(String status){
		this.status=status;
	}

	public String getStatus() {
		return status;
	}
	

}
