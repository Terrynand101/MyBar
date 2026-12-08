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

import br.com.MyBar_API.MyBar_Project.dto.AdicionarItemNoCardapio;
import br.com.MyBar_API.MyBar_Project.model.ItemCardapio;
import br.com.MyBar_API.MyBar_Project.service.ItemCardapioService;

@RestController
@CrossOrigin("*")
@RequestMapping("/item-cardapio")
public class ItemCardapioController {

    private ItemCardapioService itemCardapioService;

    public ItemCardapioController(ItemCardapioService itemCardapioService){
        this.itemCardapioService=itemCardapioService;
    }

    @GetMapping 
    public ResponseEntity<List<ItemCardapio>> cardapio(){
        return ResponseEntity.status(200).body(itemCardapioService.listarItens());
    }

    @GetMapping("/{id}")

    public ResponseEntity<ItemCardapio> buscar(@PathVariable Integer id){
        ItemCardapio item=itemCardapioService.buscarPorIdItemCardapio(id);

        if(item==null) return ResponseEntity.status(404).build();

        return ResponseEntity.status(200).body(item);
        
    }

    @PostMapping 
    public ResponseEntity<ItemCardapio> adiconarItemNoCardapio(@RequestBody AdicionarItemNoCardapio novo){
        ItemCardapio novoItem=itemCardapioService.adicionarItem(novo);

        if(novoItem==null) return ResponseEntity.status(409).build();

        return ResponseEntity.status(201).body(novoItem);

    }

    @PutMapping("/{id}")
    public ResponseEntity<ItemCardapio> editar(@PathVariable Integer id, @RequestBody AdicionarItemNoCardapio dados) {
        ItemCardapio atualizado = itemCardapioService.editarItem(id, dados);

        if (atualizado == null) return ResponseEntity.status(404).build();

        return ResponseEntity.status(200).body(atualizado);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> excluir(@PathVariable Integer id) {
        if (!itemCardapioService.excluirItem(id)) return ResponseEntity.status(404).build();

        return ResponseEntity.status(204).build();
    }






    
}
