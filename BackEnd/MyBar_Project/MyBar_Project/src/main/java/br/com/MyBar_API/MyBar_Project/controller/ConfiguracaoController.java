package br.com.MyBar_API.MyBar_Project.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import br.com.MyBar_API.MyBar_Project.dto.IngressoConfig;
import br.com.MyBar_API.MyBar_Project.dto.MudancaModo;
import br.com.MyBar_API.MyBar_Project.model.Configuracao;
import br.com.MyBar_API.MyBar_Project.service.ConfiguracaoService;

@RestController
@CrossOrigin("*")
@RequestMapping("/configuracao")
public class ConfiguracaoController {

	private final ConfiguracaoService configuracaoService;

	public ConfiguracaoController(ConfiguracaoService configuracaoService) {
		this.configuracaoService = configuracaoService;
	}

	
	@GetMapping
	public ResponseEntity<Configuracao> buscar() {
		return ResponseEntity.status(200).body(configuracaoService.buscar());
	}

	
	@PutMapping("/ingresso")
	public ResponseEntity<Configuracao> salvarIngressos(@RequestBody IngressoConfig dados) {
		return ResponseEntity.status(201).body(configuracaoService.salvarIngressos(dados));
	}

	
	@PostMapping("/liberar")
	public ResponseEntity<Configuracao> liberar(@RequestBody MudancaModo dados) {
		return ResponseEntity.status(201).body(configuracaoService.liberarAtendimento(dados));
	}

	
	@PostMapping("/fechar")
	public ResponseEntity<Configuracao> fechar(@RequestBody MudancaModo dados) {
		return ResponseEntity.status(201).body(configuracaoService.fecharAtendimento(dados));
	}
}
