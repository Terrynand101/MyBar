package br.com.MyBar_API.MyBar_Project.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import br.com.MyBar_API.MyBar_Project.dto.AberturaConta;
import br.com.MyBar_API.MyBar_Project.dto.EdicaoConta;
import br.com.MyBar_API.MyBar_Project.model.Cliente;
import br.com.MyBar_API.MyBar_Project.model.Conta;
import br.com.MyBar_API.MyBar_Project.model.ModoOperacao;
import br.com.MyBar_API.MyBar_Project.model.StatusConta;
import br.com.MyBar_API.MyBar_Project.model.TipoUsuario;
import br.com.MyBar_API.MyBar_Project.model.Usuario;
import br.com.MyBar_API.MyBar_Project.repository.ClienteInterface;
import br.com.MyBar_API.MyBar_Project.repository.ContaInterface;
import br.com.MyBar_API.MyBar_Project.repository.ItemContaInterface;
import br.com.MyBar_API.MyBar_Project.repository.UsuarioInterface;

@Service
public class ContaService {

	private  ContaInterface repository;
	private  ClienteInterface clienteRepository;
	private  UsuarioInterface usuarioRepository;
	private  ItemContaInterface itemContaRepository;
	private ConfiguracaoService configuracaoService;

	public ContaService(ContaInterface repository, ClienteInterface clienteRepository,UsuarioInterface usuarioRepository, ItemContaInterface itemContaRepository, ConfiguracaoService configuracaoService) {
		this.repository = repository;
		this.clienteRepository = clienteRepository;
		this.usuarioRepository = usuarioRepository;
		this.itemContaRepository = itemContaRepository;
		this.configuracaoService=configuracaoService;
	}

	
	public List<Conta> listarConta(){
		List<Conta> lista=repository.findAll();
		return lista;
		
	}

	public Conta buscaPorIdConta(Integer id){
		return repository.findById(id).orElse(null);
	}

	public Conta abrirConta(AberturaConta dados) {
		configuracaoService.exigirModo(ModoOperacao.ATENDIMENTO);

		Usuario garcom = usuarioRepository.findByCodigo(dados.getCodigoGarcom()).orElse(null);

		if (garcom == null || garcom.getTipo() != TipoUsuario.GARCOM || !garcom.getSenha().equals(dados.getSenhaGarcom())) {
			throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Código ou senha do garçom inválidos");
		}

		if (repository.existsByClienteCpfAndStatus(dados.getCpf(), StatusConta.ABERTA)) {
			throw new ResponseStatusException(HttpStatus.CONFLICT, "Já existe uma conta aberta para esse CPF");
		}

		if (repository.existsByNumeroAndStatus(dados.getNumero(), StatusConta.ABERTA)) {
			throw new ResponseStatusException(HttpStatus.CONFLICT, "Esse número já está em uso em uma conta aberta");
		}

		
		Cliente cliente = clienteRepository.findByCpf(dados.getCpf()).orElse(new Cliente());
		cliente.setCpf(dados.getCpf());
		cliente.setNome(dados.getNome());
		cliente.setCelular(dados.getCelular());
		cliente.setSexo(dados.getSexo());
		cliente = clienteRepository.save(cliente);

		
		Conta novaConta = new Conta();
		novaConta.setNumero(dados.getNumero());
		novaConta.setDataAbertura(LocalDateTime.now());
		novaConta.setStatus(StatusConta.ABERTA);
		novaConta.setCliente(cliente);
		novaConta.setGarconAbertura(garcom);

		return repository.save(novaConta);
	}


	public Conta editarConta(Integer id, EdicaoConta dados) {
		configuracaoService.exigirModo(ModoOperacao.ATENDIMENTO);
		Conta conta = this.buscaPorIdConta(id);

		if (conta == null) {
			return null;                                    
		}

		if (conta.getStatus() != StatusConta.ABERTA) {
			throw new ResponseStatusException(HttpStatus.CONFLICT, "Não é possível alterar uma conta fechada");
		}

		if (itemContaRepository.existsByContaId(id)) {
			throw new ResponseStatusException(HttpStatus.CONFLICT, "Não é possível alterar uma conta que já tem itens lançados");
		}

		boolean mudouNumero = !conta.getNumero().equals(dados.getNumero());
		if (mudouNumero && repository.existsByNumeroAndStatus(dados.getNumero(), StatusConta.ABERTA)) {
			throw new ResponseStatusException(HttpStatus.CONFLICT, "Esse número já está em uso em uma conta aberta");
		}

		conta.setNumero(dados.getNumero());
		Cliente cliente = conta.getCliente();              
		cliente.setNome(dados.getNome());
		cliente.setCelular(dados.getCelular());
		cliente.setSexo(dados.getSexo());
		clienteRepository.save(cliente);

		return repository.save(conta);
}

	public boolean deletarPorId(Integer id) {
		configuracaoService.exigirModo(ModoOperacao.ATENDIMENTO);
		Conta conta = this.buscaPorIdConta(id);

		if (conta == null) {
			return false;                       
		}

		if (conta.getStatus() != StatusConta.ABERTA) {
			throw new ResponseStatusException(HttpStatus.CONFLICT, "Só é possível excluir uma conta aberta");
		}

		if (itemContaRepository.existsByContaId(id)) {
			throw new ResponseStatusException(HttpStatus.CONFLICT, "Não é possível excluir uma conta que já tem pedidos");
		}

		repository.delete(conta);
		return true;
}

	
}


