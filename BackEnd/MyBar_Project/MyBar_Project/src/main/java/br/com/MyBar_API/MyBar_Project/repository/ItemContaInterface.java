package br.com.MyBar_API.MyBar_Project.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import br.com.MyBar_API.MyBar_Project.model.ItemConta;

public interface ItemContaInterface extends JpaRepository<ItemConta, Integer>{

    public boolean existsByContaId(Integer id);
}
