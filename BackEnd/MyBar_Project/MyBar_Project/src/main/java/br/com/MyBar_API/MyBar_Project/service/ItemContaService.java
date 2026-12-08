package br.com.MyBar_API.MyBar_Project.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import br.com.MyBar_API.MyBar_Project.dto.ItemPedido;
import br.com.MyBar_API.MyBar_Project.dto.LancamentoItem;
import br.com.MyBar_API.MyBar_Project.model.Conta;
import br.com.MyBar_API.MyBar_Project.model.ItemConta;
import br.com.MyBar_API.MyBar_Project.model.TipoUsuario;
import br.com.MyBar_API.MyBar_Project.model.Usuario;
import br.com.MyBar_API.MyBar_Project.repository.ContaInterface;
import br.com.MyBar_API.MyBar_Project.repository.ItemContaInterface;
import br.com.MyBar_API.MyBar_Project.repository.UsuarioInterface;

@Service 
public class ItemContaService {

    private ItemContaInterface itemContaRepository;
    private ContaInterface contaRepository;
    private UsuarioInterface usuarioRepository;

    public ItemContaService(ItemContaInterface itemContaRepository, ContaInterface contaRepository, UsuarioInterface usuarioRepository){
        this.itemContaRepository=itemContaRepository;
        this.contaRepository=contaRepository;
        this.usuarioRepository=usuarioRepository;
    }

    public List<ItemConta> listarItensNaConta(Integer contaId){
        if (!contaRepository.existsById(contaId)) return null;
        return itemContaRepository.findByContaIdAndAtivoTrue(contaId);
    }

    public ItemConta lancarItem(LancamentoItem itemLancado){
        Usuario garcom = usuarioRepository.findByCodigo(itemLancado.getCodigoGarcom()).orElse(null);

		if (garcom == null || garcom.getTipo() != TipoUsuario.GARCOM || !garcom.getSenha().equals(itemLancado.getSenhaGarcom())) {
			throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Código ou senha do garçom inválidos");
		}

        Conta conta=contaRepository.findById(itemLancado.getContaId()).orElse(null);

        List<ItemConta> itens=new ArrayList<>();

        for (ItemPedido item : itemLancado.getItens()){
            ItemConta itemConta = new ItemConta();
            itemConta.setId(itemLancado.getContaId());
            itemConta.setConta(conta);
            
            itens.add(item);
        }

        conta.setItens(itens);
        contaRepository.save(conta);

        


        



    }

    
}
