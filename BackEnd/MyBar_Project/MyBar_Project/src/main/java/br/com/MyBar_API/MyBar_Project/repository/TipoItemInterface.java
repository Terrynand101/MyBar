package br.com.MyBar_API.MyBar_Project.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import br.com.MyBar_API.MyBar_Project.model.TipoItem;


public interface TipoItemInterface extends JpaRepository<TipoItem, Integer> {
	public Optional<TipoItem> findByCodigo(String codigo);
	public List<TipoItem> findByAtivoTrue();
	public List<TipoItem> findByAtivoTrueAndDescricaoContainingIgnoreCase(String descricao);
}


