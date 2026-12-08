package br.com.MyBar_API.MyBar_Project.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;

import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import br.com.MyBar_API.MyBar_Project.dto.LancamentoItem;
import br.com.MyBar_API.MyBar_Project.dto.RemocaoItem;
import br.com.MyBar_API.MyBar_Project.model.ItemConta;
import br.com.MyBar_API.MyBar_Project.service.ItemContaService;

@RestController
@CrossOrigin("*")
@RequestMapping("/item-conta")
public class ItemContaController {

    ItemContaService itemContaService;

    public ItemContaController(ItemContaService itemContaService){
        this.itemContaService=itemContaService;
    }

    @GetMapping("/conta/{contaId}")
    public ResponseEntity<List<ItemConta>> listarItensConta(@PathVariable Integer contaId){
        List<ItemConta> itensNaConta=itemContaService.listarItensNaConta(contaId);

        if(itensNaConta==null){
            return ResponseEntity.status(404).build();
        }

        return ResponseEntity.status(200).body(itensNaConta);

    }

    @PostMapping
    public ResponseEntity<List<ItemConta>> lancar(@RequestBody LancamentoItem dados) {
        return ResponseEntity.status(201).body(itemContaService.lancarItem(dados));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> remover(@PathVariable Integer id, @RequestBody RemocaoItem dados) {
        if (!itemContaService.removerItem(id, dados)) return ResponseEntity.status(404).build();

        return ResponseEntity.status(204).build();
    }




    
}
