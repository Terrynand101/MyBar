package br.com.MyBar_API.MyBar_Project.service;

import java.util.List;

import org.springframework.stereotype.Service;

import br.com.MyBar_API.MyBar_Project.model.TipoItem;
import br.com.MyBar_API.MyBar_Project.repository.ItemCardapioInterface;
import br.com.MyBar_API.MyBar_Project.repository.TipoItemInterface;

@Service
public class TipoItemService {

	private final TipoItemInterface repository;
	private final ItemCardapioInterface itemRepository;

	public TipoItemService(TipoItemInterface repository, ItemCardapioInterface itemRepository) {
		this.repository = repository;
		this.itemRepository = itemRepository;
	}

	public List<TipoItem> listar(String descricao) {
		if (descricao == null || descricao.isBlank()) {
			return repository.findByAtivoTrue();
		}
		return repository.findByAtivoTrueAndDescricaoContainingIgnoreCase(descricao);
	}

	public TipoItem buscarPorId(Integer id) {
		return repository.findById(id).orElse(null);
	}

	public TipoItem criar(TipoItem tipo) {
		if (repository.findByCodigo(tipo.getCodigo()).isPresent()) {
			return null;                          // controller devolve 409
		}
		tipo.setId(null);
		tipo.setAtivo(true);
		return repository.save(tipo);
	}

	public TipoItem editar(Integer id, TipoItem dados) {
		TipoItem existente = this.buscarPorId(id);
		if (existente == null) {
			return null;                          // 404
		}
		existente.setDescricao(dados.getDescricao());
		existente.setGorjeta(dados.getGorjeta());
		existente.setCozinha(dados.isCozinha());
		return repository.save(existente);        // o código não muda na edição
	}

	public boolean excluir(Integer id) {
		TipoItem tipo = this.buscarPorId(id);
		if (tipo == null) {
			return false;
		}
		if (itemRepository.existsByTipoItem(tipo)) {
			tipo.setAtivo(false);                 // tem itens vinculados: só desativa
			repository.save(tipo);
		} else {
			repository.delete(tipo);              // sem vínculo: exclui de vez
		}
		return true;
	}
}