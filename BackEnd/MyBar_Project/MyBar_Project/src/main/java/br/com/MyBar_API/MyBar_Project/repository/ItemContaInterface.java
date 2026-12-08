package br.com.MyBar_API.MyBar_Project.repository;


import java.util.List;


import org.springframework.data.jpa.repository.JpaRepository;

import br.com.MyBar_API.MyBar_Project.model.ItemCardapio;
import br.com.MyBar_API.MyBar_Project.model.ItemConta;

public interface ItemContaInterface extends JpaRepository<ItemConta, Integer>{

    public boolean existsByContaId(Integer id);
    public List<ItemConta> findByContaIdAndAtivoTrue(Integer contaId);
    public boolean existsByItemCardapio(ItemCardapio itemCardapio);

}
