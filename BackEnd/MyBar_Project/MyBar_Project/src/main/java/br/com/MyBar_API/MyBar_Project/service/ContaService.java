package br.com.MyBar_API.MyBar_Project.service;

import java.util.List;

import org.springframework.stereotype.Service;

import br.com.MyBar_API.MyBar_Project.model.Conta;
import br.com.MyBar_API.MyBar_Project.repository.ContaInterface;

@Service
public class ContaService {

	private ContaInterface repository;
	
	public ContaService(ContaInterface repository) {
		this.repository=repository;
		
	}
	
	public List<Conta> listarConta(){
		List<Conta> lista=repository.findAll();
		return lista;
		
	}
	
	public Conta criarConta(Conta Conta) {
		Conta ContaNovo = repository.save(Conta);
		return ContaNovo;
		
	}

}
