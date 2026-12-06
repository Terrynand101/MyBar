package br.com.MyBar_API.MyBar_Project.repository;


import org.springframework.data.jpa.repository.JpaRepository;

import br.com.MyBar_API.MyBar_Project.model.Conta;
import br.com.MyBar_API.MyBar_Project.model.StatusConta;

public interface ContaInterface extends JpaRepository<Conta, Integer>{

    public boolean existsByNumeroAndStatus(Integer numero, StatusConta status);
    public boolean existsByClienteCpfAndStatus(String cpf, StatusConta status);
}
