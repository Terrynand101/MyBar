package br.com.MyBar_API.MyBar_Project.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import br.com.MyBar_API.MyBar_Project.dto.EntregaBalcao;
import br.com.MyBar_API.MyBar_Project.model.ItemConta;
import br.com.MyBar_API.MyBar_Project.model.ModoOperacao;
import br.com.MyBar_API.MyBar_Project.model.StatusPedido;
import br.com.MyBar_API.MyBar_Project.model.TipoUsuario;
import br.com.MyBar_API.MyBar_Project.model.Usuario;
import br.com.MyBar_API.MyBar_Project.repository.ItemContaInterface;
import br.com.MyBar_API.MyBar_Project.repository.UsuarioInterface;


@Service
public class BalcaoService {

    private final ItemContaInterface itemContaRepository;
	private final UsuarioInterface usuarioRepository;
    private ConfiguracaoService configuracaoService;

	public BalcaoService(ItemContaInterface itemContaRepository, UsuarioInterface usuarioRepository, ConfiguracaoService configuracaoService) {
		this.itemContaRepository = itemContaRepository;
		this.usuarioRepository = usuarioRepository;
        this.configuracaoService=configuracaoService;
	}

    public List<ItemConta> listarPedidos(){
        return itemContaRepository.findAll();
    }

    // botão "Receber": só item que NÃO passa pela cozinha
    public ItemConta receber(Integer id) {
        configuracaoService.exigirModo(ModoOperacao.ATENDIMENTO);
        ItemConta item = buscarPedido(id);

        if (item == null) return null;                                  // 404

        if (item.getItemCardapio().getTipoItem().isCozinha()) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Pedidos da cozinha são recebidos pela própria cozinha");
        }

        if (item.getStatus() != StatusPedido.SOLICITADO) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Só é possível receber um pedido solicitado");
        }

        item.setStatus(StatusPedido.EM_PREPARACAO);
        item.setDataRecebimentoBar(LocalDateTime.now());
        return itemContaRepository.save(item);
    }

    // botão "Registrar Entrega": entrega ao garçom (qualquer tipo de item)
    public ItemConta entregar(Integer id, EntregaBalcao dados) {
        configuracaoService.exigirModo(ModoOperacao.ATENDIMENTO);
        ItemConta item = buscarPedido(id);

        if (item == null) return null;                                  // 404

        Usuario atendente = usuarioRepository.findByCodigo(dados.getCodigoAtendente()).orElse(null);

        if (atendente == null || !atendente.isAtivo() || atendente.getTipo() != TipoUsuario.ATENDENTE || !atendente.getSenha().equals(dados.getSenhaAtendente())) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Código ou senha do atendente inválidos");
        }

        Usuario garcom = usuarioRepository.findByCodigo(dados.getCodigoGarcom()).orElse(null);

        if (garcom == null || !garcom.isAtivo() || garcom.getTipo() != TipoUsuario.GARCOM) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Garçom inválido");
        }

        boolean daCozinha = item.getItemCardapio().getTipoItem().isCozinha();

        if (daCozinha && item.getStatus() != StatusPedido.ENTREGUE) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "A cozinha ainda não liberou este pedido");
        }
        if (!daCozinha && item.getStatus() != StatusPedido.EM_PREPARACAO) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Só é possível entregar um pedido em preparação");
        }

        item.setStatus(StatusPedido.ENTREGUE);
        item.setDataEntregaBar(LocalDateTime.now());
        item.setGarcomEntrega(garcom);
        item.setAtendenteEntrega(atendente);
        return itemContaRepository.save(item);
    }

    // item existe e está ativo (qualquer tipo)
    private ItemConta buscarPedido(Integer id) {
        ItemConta item = itemContaRepository.findById(id).orElse(null);

        if (item == null || !item.isAtivo()) return null;

        return item;
    }

    
    
}
