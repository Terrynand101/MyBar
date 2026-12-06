package br.com.MyBar_API.MyBar_Project.dto;

import br.com.MyBar_API.MyBar_Project.model.Sexo;

public class EdicaoConta {

    private Integer numero;
	private String nome;
	private String celular;
	private Sexo sexo;
	public Integer getNumero() {
		return numero;
	}
	public void setNumero(Integer numero) {
		this.numero = numero;
	}
	public String getNome() {
		return nome;
	}
	public void setNome(String nome) {
		this.nome = nome;
	}
	public String getCelular() {
		return celular;
	}
	public void setCelular(String celular) {
		this.celular = celular;
	}
	public Sexo getSexo() {
		return sexo;
	}
	public void setSexo(Sexo sexo) {
		this.sexo = sexo;
	}
	
	

}
