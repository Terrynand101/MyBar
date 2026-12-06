package br.com.MyBar_API.MyBar_Project.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import br.com.MyBar_API.MyBar_Project.model.ItemCardapio;
import br.com.MyBar_API.MyBar_Project.model.TipoItem;

public interface ItemCardapioInterface extends JpaRepository<ItemCardapio, Integer>{
	public Optional<ItemCardapio> findByCodigo(String codigo);
	public boolean existsByTipoItem(TipoItem tipoItem);
	public List<ItemCardapio> findByAtivoTrueOrderByDescricaoAsc();

}
