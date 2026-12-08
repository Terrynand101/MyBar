package br.com.MyBar_API.MyBar_Project.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import br.com.MyBar_API.MyBar_Project.dto.EntregaBalcao;
import br.com.MyBar_API.MyBar_Project.model.ItemConta;
import br.com.MyBar_API.MyBar_Project.service.BalcaoService;

@RestController
@CrossOrigin("*")
@RequestMapping("/balcao")
public class BalcaoController {

	private final BalcaoService balcaoService;

	public BalcaoController(BalcaoService balcaoService) {
		this.balcaoService = balcaoService;
	}

	// GET /balcao/pedidos?numeroConta=120
	@GetMapping("/pedidos")
	public ResponseEntity<List<ItemConta>> listar() {
		return ResponseEntity.status(200).body(balcaoService.listarPedidos());
	}

	// PUT /balcao/pedidos/5/receber
	@PutMapping("/pedidos/{id}/receber")
	public ResponseEntity<ItemConta> receber(@PathVariable Integer id) {
		ItemConta item = balcaoService.receber(id);
		if (item == null) return ResponseEntity.status(404).build();
		return ResponseEntity.status(201).body(item);
	}

	// PUT /balcao/pedidos/5/entregar
	@PutMapping("/pedidos/{id}/entregar")
	public ResponseEntity<ItemConta> entregar(@PathVariable Integer id, @RequestBody EntregaBalcao dados) {
		ItemConta item = balcaoService.entregar(id, dados);
		if (item == null) return ResponseEntity.status(404).build();
		return ResponseEntity.status(201).body(item);
	}
}
