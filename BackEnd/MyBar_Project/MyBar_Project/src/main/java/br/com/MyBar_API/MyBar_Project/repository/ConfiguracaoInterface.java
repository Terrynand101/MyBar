package br.com.MyBar_API.MyBar_Project.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import br.com.MyBar_API.MyBar_Project.model.Configuracao;

public interface ConfiguracaoInterface extends JpaRepository<Configuracao, Integer> {
	
}