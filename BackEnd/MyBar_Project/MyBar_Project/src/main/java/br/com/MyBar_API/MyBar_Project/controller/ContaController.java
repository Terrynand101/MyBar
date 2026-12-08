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
import org.springframework.web.bind.annotation.RestController;

import br.com.MyBar_API.MyBar_Project.service.ContaService;
import br.com.MyBar_API.MyBar_Project.dto.AberturaConta;
import br.com.MyBar_API.MyBar_Project.dto.EdicaoConta;
import br.com.MyBar_API.MyBar_Project.model.Conta;



@RestController
@CrossOrigin("*")
@RequestMapping("/contas")
public class ContaController {

    private ContaService contaService;

    ContaController(ContaService contaService){
        this.contaService=contaService;
    }

    @GetMapping
    public ResponseEntity<List<Conta>> listaContas(){
		return ResponseEntity.status(200).body(contaService.listarConta());
	}
	

    @GetMapping("/{id}")
    public ResponseEntity <Conta> buscarPorId(@PathVariable Integer id){
        Conta conta=contaService.buscaPorIdConta(id);

        if(conta==null){
            return ResponseEntity.status(404).build();
        }

        return 	ResponseEntity.status(200).body(conta);

    }

    @PostMapping
	public ResponseEntity<Conta> abrirConta(@RequestBody AberturaConta dados) {
		Conta criada = contaService.abrirConta(dados);
		return ResponseEntity.status(201).body(criada);
	}

    @PutMapping("/{id}")
	public ResponseEntity<Conta> editarConta(@PathVariable Integer id, @RequestBody EdicaoConta dados) {

		Conta atualizada = contaService.editarConta(id, dados);

		if (atualizada == null) {
			return ResponseEntity.status(404).build();
		}

		return ResponseEntity.status(200).body(atualizada);
	}


    @DeleteMapping("/{id}")
	public ResponseEntity<?> excluirConta(@PathVariable Integer id) {

		boolean existe=contaService.deletarPorId(id);

		if(!existe){
			return ResponseEntity.status(404).build();
		}
		
		return ResponseEntity.status(204).build();
		
		
	}
	

}
