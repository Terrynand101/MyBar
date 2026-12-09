package br.com.MyBar_API.MyBar_Project.controller;

import java.time.LocalDate;

import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import br.com.MyBar_API.MyBar_Project.dto.RelatorioContas;
import br.com.MyBar_API.MyBar_Project.service.RelatorioService;

@RestController
@CrossOrigin("*")
@RequestMapping("/relatorio")
public class RelatorioController {

	private final RelatorioService relatorioService;

	public RelatorioController(RelatorioService relatorioService) {
		this.relatorioService = relatorioService;
	}

	// GET /relatorio/contas?inicio=2026-12-01&fim=2026-12-08
	@GetMapping("/contas")
	public ResponseEntity<RelatorioContas> contas(@RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate inicio, @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fim) {
		return ResponseEntity.status(200).body(relatorioService.gerar(inicio, fim));
	}
}
