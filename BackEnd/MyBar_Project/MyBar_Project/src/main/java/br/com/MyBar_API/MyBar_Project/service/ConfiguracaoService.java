package br.com.MyBar_API.MyBar_Project.service;


import java.time.LocalDateTime;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import br.com.MyBar_API.MyBar_Project.dto.IngressoConfig;
import br.com.MyBar_API.MyBar_Project.dto.MudancaModo;
import br.com.MyBar_API.MyBar_Project.model.Configuracao;
import br.com.MyBar_API.MyBar_Project.model.ModoOperacao;
import br.com.MyBar_API.MyBar_Project.repository.ConfiguracaoInterface;

@Service
public class ConfiguracaoService {

	private final ConfiguracaoInterface repository;

	public ConfiguracaoService(ConfiguracaoInterface repository) {
		this.repository = repository;
	}

	// devolve a única linha; se ainda não existe, cria com os valores padrão
	public Configuracao buscar() {
		List<Configuracao> lista = repository.findAll();

		return lista.get(0);
	}

	public Configuracao salvarIngressos(IngressoConfig dados) {
		
		Configuracao config = buscar();
		config.setValorIngressoMasculino(dados.getValorMasculino());
		config.setValorIngressoFeminino(dados.getValorFeminino());
		return repository.save(config);
	}

	// botão "Liberar Atendimentos": entra no modo Atendimento
	public Configuracao liberarAtendimento(MudancaModo dados) {
		Configuracao config = buscar();

		if (config.getModoOperacao() == ModoOperacao.ATENDIMENTO) {
			throw new ResponseStatusException(HttpStatus.CONFLICT, "O atendimento já está liberado");
		}

		config.setModoOperacao(ModoOperacao.ATENDIMENTO);
		config.setDataHora(montarDataHora(dados));
		return repository.save(config);
	}

	// botão "Fechar Atendimentos": entra no modo Gestão
	public Configuracao fecharAtendimento(MudancaModo dados) {
		Configuracao config = buscar();

		if (config.getModoOperacao() == ModoOperacao.GESTAO) {
			throw new ResponseStatusException(HttpStatus.CONFLICT, "O atendimento já está fechado");
		}

		config.setModoOperacao(ModoOperacao.GESTAO);
		config.setDataHora(montarDataHora(dados));
		return repository.save(config);
	}

	// usado pelos outros services para checar a precondição da tela
	public void exigirModo(ModoOperacao esperado) {
		if (buscar().getModoOperacao() != esperado) {
			throw new ResponseStatusException(HttpStatus.CONFLICT, "Operação disponível apenas no modo " + esperado.getDescricao());
		}
	}

	private LocalDateTime montarDataHora(MudancaModo dados) {
		if (dados == null || dados.getData() == null || dados.getHora() == null) {
			return LocalDateTime.now();       
		}
		return LocalDateTime.of(dados.getData(), dados.getHora());
	}
}
