package br.com.MyBar_API.MyBar_Project.service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import br.com.MyBar_API.MyBar_Project.dto.ItemPedido;
import br.com.MyBar_API.MyBar_Project.dto.LancamentoItem;
import br.com.MyBar_API.MyBar_Project.model.Conta;
import br.com.MyBar_API.MyBar_Project.model.ItemCardapio;
import br.com.MyBar_API.MyBar_Project.model.ItemConta;
import br.com.MyBar_API.MyBar_Project.model.ModoOperacao;
import br.com.MyBar_API.MyBar_Project.model.StatusConta;
import br.com.MyBar_API.MyBar_Project.model.TipoUsuario;
import br.com.MyBar_API.MyBar_Project.model.Usuario;
import br.com.MyBar_API.MyBar_Project.repository.ContaInterface;
import br.com.MyBar_API.MyBar_Project.repository.ItemCardapioInterface;
import br.com.MyBar_API.MyBar_Project.repository.ItemContaInterface;
import br.com.MyBar_API.MyBar_Project.repository.UsuarioInterface;

@Service 
public class ItemContaService {

    private ItemContaInterface itemContaRepository;
    private ContaInterface contaRepository;
    private UsuarioInterface usuarioRepository;
    private ItemCardapioInterface itemCardapioRepository;
    private ConfiguracaoService configuracaoService;

    public ItemContaService(ItemContaInterface itemContaRepository, ContaInterface contaRepository, UsuarioInterface usuarioRepository, ItemCardapioInterface itemCardapioRepository, ConfiguracaoService configuracaoService){
        this.itemContaRepository=itemContaRepository;
        this.contaRepository=contaRepository;
        this.usuarioRepository=usuarioRepository;
        this.itemCardapioRepository=itemCardapioRepository;
        this.configuracaoService=configuracaoService;
    }

    public List<ItemConta> listarItensNaConta(Integer contaId){
        if (!contaRepository.existsById(contaId)) return null;
        return itemContaRepository.findByContaIdAndAtivoTrue(contaId);
    }

    public List<ItemConta> lancarItem(LancamentoItem itemLancado){
        configuracaoService.exigirModo(ModoOperacao.ATENDIMENTO);

        Usuario garcom = usuarioRepository.findByCodigo(itemLancado.getCodigoGarcom()).orElse(null);

        if (garcom == null || garcom.getTipo() != TipoUsuario.GARCOM || !garcom.getSenha().equals(itemLancado.getSenhaGarcom())) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Código ou senha do garçom inválidos");
        }

        
        Conta conta = contaRepository.findById(itemLancado.getContaId()).orElse(null);

        if (conta.getStatus() != StatusConta.ABERTA) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Não é possível lançar itens em uma conta fechada");
        }

        List<ItemConta> salvos = new ArrayList<>();

        for (ItemPedido pedido : itemLancado.getItens()) {
            

            ItemCardapio itemCardapio = itemCardapioRepository.findByCodigo(pedido.getCodigoItem()).filter(ItemCardapio::isAtivo).orElse(null);

            ItemConta itemConta = new ItemConta();
            itemConta.setConta(conta);
            itemConta.setItemCardapio(itemCardapio);
            itemConta.setQuantidade(pedido.getQuantidade());
            itemConta.setValorUnitario(itemCardapio.getValor());     
            itemConta.setQuemLancou(garcom);
            itemConta.setDataSolicitacao(LocalDateTime.now());

            salvos.add(itemContaRepository.save(itemConta));
        }

        conta.setItens(salvos);

        return salvos;

        

    }


    
}
