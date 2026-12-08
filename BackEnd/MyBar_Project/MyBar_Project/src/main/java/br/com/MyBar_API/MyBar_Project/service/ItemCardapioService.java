package br.com.MyBar_API.MyBar_Project.service;

import java.util.List;

import org.springframework.stereotype.Service;



import br.com.MyBar_API.MyBar_Project.dto.AdicionarItemNoCardapio;
import br.com.MyBar_API.MyBar_Project.model.ItemCardapio;
import br.com.MyBar_API.MyBar_Project.model.ModoOperacao;
import br.com.MyBar_API.MyBar_Project.model.TipoItem;
import br.com.MyBar_API.MyBar_Project.repository.ItemCardapioInterface;
import br.com.MyBar_API.MyBar_Project.repository.ItemContaInterface;
import br.com.MyBar_API.MyBar_Project.repository.TipoItemInterface;

@Service 
public class ItemCardapioService {

    private ItemCardapioInterface itemCardapioRepository;
    private TipoItemInterface tipoItemRepository;
    private ItemContaInterface itemContaRepository;
    private ConfiguracaoService configuracaoService;

    public ItemCardapioService(ItemCardapioInterface itemCardapioRepository, TipoItemInterface tipoItemRepository, ItemContaInterface itemContaRepository, ConfiguracaoService configuracaoService) {
		this.itemCardapioRepository=itemCardapioRepository;
        this.tipoItemRepository=tipoItemRepository;
        this.itemContaRepository=itemContaRepository;
        this.configuracaoService=configuracaoService;
		
	}

    public List<ItemCardapio> listarItens(){
        List<ItemCardapio> cardapio = itemCardapioRepository.findAll();
        return cardapio;
    }

    public ItemCardapio buscarPorIdItemCardapio(Integer id) {
		return itemCardapioRepository.findById(id).orElse(null);
	}

    public ItemCardapio adicionarItem(AdicionarItemNoCardapio novoItem){
        configuracaoService.exigirModo(ModoOperacao.GESTAO);
        ItemCardapio itemProcurado=itemCardapioRepository.findByCodigo(novoItem.getCodigo()).orElse(null);

        if(itemProcurado!=null) return null;

        ItemCardapio item=new ItemCardapio();
        TipoItem tipoItem=tipoItemRepository.findById(novoItem.getTipoId()).filter(TipoItem::isAtivo).orElse(null);
        item.setId(null);
        item.setCodigo(novoItem.getCodigo());
        item.setDescricao(novoItem.getDescricao());
        item.setValor(novoItem.getValor_unitario());
        item.setTipoItem(tipoItem);

        return itemCardapioRepository.save(item);
        
    }

    public ItemCardapio editarItem(Integer id, AdicionarItemNoCardapio dados) {
        configuracaoService.exigirModo(ModoOperacao.GESTAO);
        ItemCardapio existente = this.buscarPorIdItemCardapio(id);

        if (existente == null) return null;                    // 404

        TipoItem tipo = tipoItemRepository.findById(dados.getTipoId()).filter(TipoItem::isAtivo).orElse(null);
            
        existente.setDescricao(dados.getDescricao());
        existente.setValor(dados.getValor_unitario());
        existente.setTipoItem(tipo);    
                              
        return itemCardapioRepository.save(existente);
}

public boolean excluirItem(Integer id) {
    configuracaoService.exigirModo(ModoOperacao.GESTAO);
    ItemCardapio item = this.buscarPorIdItemCardapio(id);

    if (item == null) return false;

    if (itemContaRepository.existsByItemCardapio(item)) {
        item.setAtivo(false);                              // já foi lançado em conta: só desativa
        itemCardapioRepository.save(item);
    } else {
        itemCardapioRepository.delete(item);               // nunca usado: exclui de vez
    }
    return true;
}

    


    
}
