package br.com.MyBar_API.MyBar_Project.model;

public enum Sexo {
	
	MASCULINO("masculino"),
	FEMININO("feminino");
	
	private final String sexo;
	
	Sexo(String sexo){
		this.sexo=sexo;
	}

	public String getSexo() {
		return sexo;
	}
	
}
