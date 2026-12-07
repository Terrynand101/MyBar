package br.com.MyBar_API.MyBar_Project.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import br.com.MyBar_API.MyBar_Project.model.TipoItem;
import br.com.MyBar_API.MyBar_Project.service.TipoItemService;

@RestController
@CrossOrigin("*")
@RequestMapping("/tipos-item")
public class TipoItemController {

	private final TipoItemService service;

	public TipoItemController(TipoItemService service) {
		this.service = service;
	}

	@GetMapping
	public ResponseEntity<List<TipoItem>> listar(@RequestParam(required = false) String descricao) {
		return ResponseEntity.status(200).body(service.listar(descricao));
	}

	@GetMapping("/{id}")
	public ResponseEntity<TipoItem> buscarPorId(@PathVariable Integer id) {
		TipoItem tipo = service.buscarPorId(id);
		if (tipo == null) return ResponseEntity.status(404).build();
		return ResponseEntity.status(200).body(tipo);
	}

	@PostMapping
	public ResponseEntity<TipoItem> criar(@RequestBody TipoItem tipo) {
		TipoItem criado = service.criar(tipo);
		if (criado == null) return ResponseEntity.status(409).build();
		return ResponseEntity.status(201).body(criado);
	}

	@PutMapping("/{id}")
	public ResponseEntity<TipoItem> editar(@PathVariable Integer id, @RequestBody TipoItem dados) {
		TipoItem atualizado = service.editar(id, dados);
		if (atualizado == null) return ResponseEntity.status(404).build();
		return ResponseEntity.ok(atualizado);
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<Void> excluir(@PathVariable Integer id) {
		if (!service.excluir(id)) return ResponseEntity.status(404).build();
		return ResponseEntity.status(204).build();
	}
}