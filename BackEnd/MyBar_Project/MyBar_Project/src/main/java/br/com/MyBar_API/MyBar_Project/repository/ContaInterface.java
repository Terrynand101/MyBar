package br.com.MyBar_API.MyBar_Project.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import br.com.MyBar_API.MyBar_Project.model.Conta;

public interface ContaInterface extends JpaRepository<Conta, Integer>{

}
