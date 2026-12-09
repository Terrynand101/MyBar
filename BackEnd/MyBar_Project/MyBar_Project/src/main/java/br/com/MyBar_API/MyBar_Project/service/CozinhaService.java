package br.com.MyBar_API.MyBar_Project.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import br.com.MyBar_API.MyBar_Project.model.ItemConta;
import br.com.MyBar_API.MyBar_Project.model.ModoOperacao;
import br.com.MyBar_API.MyBar_Project.model.StatusPedido;
import br.com.MyBar_API.MyBar_Project.repository.ItemContaInterface;

@Service
public class CozinhaService {

    private ItemContaInterface itemContaRepository;
    private ConfiguracaoService configuracaoService;

    public CozinhaService(ItemContaInterface itemContaRepository, ConfiguracaoService configuracaoService){
        this.itemContaRepository=itemContaRepository;
        this.configuracaoService=configuracaoService;
    }

    public List<ItemConta> listarPedidos(){
        return itemContaRepository.findAll();
    }

    // Botão "Receber": SOLICITADO -> RECEBIDO
	public ItemConta receber(Integer id) {
        configuracaoService.exigirModo(ModoOperacao.ATENDIMENTO);
		ItemConta item = buscarPedidoDaCozinha(id);

		if (item == null) return null;                           // 404

		if (item.getStatus() != StatusPedido.SOLICITADO) {
			throw new ResponseStatusException(HttpStatus.CONFLICT,"Só é possível receber um pedido solicitado");
		}

		item.setStatus(StatusPedido.RECEBIDO);
		item.setDataRecebimentoCozinha(LocalDateTime.now());
		return itemContaRepository.save(item);
	}

	// Botão "Entregar": RECEBIDO -> ENTREGUE
	public ItemConta entregar(Integer id) {
        configuracaoService.exigirModo(ModoOperacao.ATENDIMENTO);
		ItemConta item = buscarPedidoDaCozinha(id);

		if (item == null) return null;                           // 404

		if (item.getStatus() != StatusPedido.RECEBIDO) {
			throw new ResponseStatusException(HttpStatus.CONFLICT, "Só é possível entregar um pedido que já foi recebido");
		}

		item.setStatus(StatusPedido.ENTREGUE);
		item.setDataEntregaCozinha(LocalDateTime.now());
		return itemContaRepository.save(item);
	}

	private ItemConta buscarPedidoDaCozinha(Integer id) {
		ItemConta item = itemContaRepository.findById(id).orElse(null);

        if (item == null) {
            return null;                                   
        }

        if (!item.isAtivo()) {
            return null;                                  
        }

        if (!item.getItemCardapio().getTipoItem().isCozinha()) {
            return null;                                  
        }

        return item;
	}
    
}
