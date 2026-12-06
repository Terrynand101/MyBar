package br.com.MyBar_API.MyBar_Project.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import br.com.MyBar_API.MyBar_Project.model.Cliente;


public interface ClienteInterface extends JpaRepository<Cliente, Integer>{

    public Optional<Cliente> findByCpf(String cpf);

    

}
