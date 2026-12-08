package br.com.MyBar_API.MyBar_Project.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import br.com.MyBar_API.MyBar_Project.dto.FecharConta;
import br.com.MyBar_API.MyBar_Project.model.Pagamento;
import br.com.MyBar_API.MyBar_Project.service.PagamentoService;

@RestController
@CrossOrigin("*")
@RequestMapping("/pagamentos")
public class PagamentoController {

    private PagamentoService pagamentoService;

    public PagamentoController(PagamentoService pagamentoService){
        this.pagamentoService=pagamentoService;
    }

    @PostMapping
	public ResponseEntity<List<Pagamento>> fecharConta(@RequestBody FecharConta dados) {
		return ResponseEntity.status(201).body(pagamentoService.fecharConta(dados));
	}

}
