package br.com.MyBar_API.MyBar_Project.service;

import java.util.List;

import org.springframework.stereotype.Service;

import br.com.MyBar_API.MyBar_Project.model.ItemConta;
import br.com.MyBar_API.MyBar_Project.repository.ItemContaInterface;

@Service
public class CozinhaService {

    private ItemContaInterface itemContaRepository;

    public CozinhaService(ItemContaInterface itemContaRepository){
        this.itemContaRepository=itemContaRepository;
    }

    public List<ItemConta> listarPedidos(){
        return itemContaRepository.findAll();
    }
    
}
