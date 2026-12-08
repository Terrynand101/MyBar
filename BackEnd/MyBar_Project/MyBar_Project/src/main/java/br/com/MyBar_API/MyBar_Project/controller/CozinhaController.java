package br.com.MyBar_API.MyBar_Project.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import br.com.MyBar_API.MyBar_Project.model.ItemConta;
import br.com.MyBar_API.MyBar_Project.service.CozinhaService;

@RestController
@CrossOrigin("*")
@RequestMapping("/cozinha")
public class CozinhaController {

    private CozinhaService cozinhaService;

    public CozinhaController(CozinhaService cozinhaService){
        this.cozinhaService=cozinhaService;
    }

    @GetMapping
    public ResponseEntity<List<ItemConta>> itensSolicitados(){
        return ResponseEntity.status(200).body(cozinhaService.listarPedidos());

    }
    
}
