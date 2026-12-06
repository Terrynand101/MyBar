package br.com.MyBar_API.MyBar_Project.dto;

import br.com.MyBar_API.MyBar_Project.model.Sexo;

public class AberturaConta {

	private Integer numero;
	private String cpf;
	private String nome;
	private String celular;
	private Sexo sexo;
	private String codigoGarcom;
	private String senhaGarcom;

	public Integer getNumero() {
		return numero;
	}

	public void setNumero(Integer numero) {
		this.numero = numero;
	}

	public String getCpf() {
		return cpf;
	}

	public void setCpf(String cpf) {
		this.cpf = cpf;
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
}