package br.com.MyBar_API.MyBar_Project.service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.Map;
import java.util.TreeMap;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import br.com.MyBar_API.MyBar_Project.dto.RelatorioContas;
import br.com.MyBar_API.MyBar_Project.model.Configuracao;
import br.com.MyBar_API.MyBar_Project.model.Conta;
import br.com.MyBar_API.MyBar_Project.model.ItemConta;
import br.com.MyBar_API.MyBar_Project.model.Pagamento;
import br.com.MyBar_API.MyBar_Project.model.Sexo;
import br.com.MyBar_API.MyBar_Project.model.StatusConta;
import br.com.MyBar_API.MyBar_Project.model.TipoItem;
import br.com.MyBar_API.MyBar_Project.repository.ContaInterface;
import br.com.MyBar_API.MyBar_Project.repository.ItemContaInterface;
import br.com.MyBar_API.MyBar_Project.repository.PagamentoInterface;

@Service
public class RelatorioService {

	private ContaInterface contaRepository;
	private ItemContaInterface itemContaRepository;
	private PagamentoInterface pagamentoRepository;
	private ConfiguracaoService configuracaoService;

	public RelatorioService(ContaInterface contaRepository, ItemContaInterface itemContaRepository,
			PagamentoInterface pagamentoRepository, ConfiguracaoService configuracaoService) {
		this.contaRepository = contaRepository;
		this.itemContaRepository = itemContaRepository;
		this.pagamentoRepository = pagamentoRepository;
		this.configuracaoService=configuracaoService;
	}

	public RelatorioContas gerar(LocalDate inicio, LocalDate fim) {

		if (inicio == null || fim == null || inicio.isAfter(fim)) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Período inválido");
		}

		LocalDateTime de = inicio.atStartOfDay();
		LocalDateTime ate = fim.atTime(LocalTime.MAX);

		// 1. contar as contas fechadas no período
		int totalContas = 0;
		for (Conta conta : contaRepository.findAll()) {
			if (noPeriodo(conta, de, ate)) {
				totalContas++;
			}
		}

		// 2. itens: valor por tipo, soma dos itens e gorjetas
		Map<String, BigDecimal> porTipo = new TreeMap<>();
		BigDecimal somaItens = BigDecimal.ZERO;
		BigDecimal gorjetas = BigDecimal.ZERO;

		for (ItemConta item : itemContaRepository.findAll()) {
			if (!item.isAtivo() || !noPeriodo(item.getConta(), de, ate)) {
				continue;
			}

			TipoItem tipo = item.getItemCardapio().getTipoItem();
			BigDecimal subtotal = item.getValorUnitario().multiply(BigDecimal.valueOf(item.getQuantidade()));

			BigDecimal atual = porTipo.get(tipo.getDescricao());
			if (atual == null) atual = BigDecimal.ZERO;
			porTipo.put(tipo.getDescricao(), atual.add(subtotal));

			somaItens = somaItens.add(subtotal);
			gorjetas = gorjetas.add(subtotal.multiply(tipo.getGorjeta()));
		}
		gorjetas = gorjetas.setScale(2, RoundingMode.HALF_UP);

		// 3. pagamentos: valor por forma e faturamento total
		Map<String, BigDecimal> porForma = new TreeMap<>();
		BigDecimal faturamento = BigDecimal.ZERO;

		for (Pagamento pagamento : pagamentoRepository.findAll()) {
			if (!pagamento.isAtivo() || !noPeriodo(pagamento.getConta(), de, ate)) {
				continue;
			}

			String forma = pagamento.getForma().name();
			BigDecimal atual = porForma.get(forma);
			if (atual == null) atual = BigDecimal.ZERO;
			porForma.put(forma, atual.add(pagamento.getValor()));


			faturamento = faturamento.add(pagamento.getValor());
		}

		Configuracao config = configuracaoService.buscar();

		BigDecimal ingressos = BigDecimal.ZERO;

		//4. calcula o valor do ingresso
		for (Conta conta : contaRepository.findAll()) {
			if (!noPeriodo(conta, de, ate)) {
				continue;
			}

			if (conta.getCliente().getSexo() == Sexo.MASCULINO) {
				ingressos = ingressos.add(config.getValorIngressoMasculino());
			} else {
				ingressos = ingressos.add(config.getValorIngressoFeminino());
			}
		}

		faturamento=faturamento.add(ingressos);

		// 5. montar a resposta
		RelatorioContas relatorio = new RelatorioContas();
		relatorio.setInicio(inicio);
		relatorio.setFim(fim);
		relatorio.setTotalContas(totalContas);
		relatorio.setFaturamentoTotal(faturamento);
		relatorio.setIngressos(ingressos);
		relatorio.setGorjetas(gorjetas);
		relatorio.setPorTipo(porTipo);
		relatorio.setPorFormaPagamento(porForma);

		if (totalContas > 0) {
			relatorio.setTicketMedio(faturamento.divide(BigDecimal.valueOf(totalContas), 2, RoundingMode.HALF_UP));
		}

		return relatorio;
	}

	// conta fechada e aberta dentro do período
	private boolean noPeriodo(Conta conta, LocalDateTime de, LocalDateTime ate) {
		if (conta.getStatus() != StatusConta.FECHADA) return false;

		LocalDateTime data = conta.getDataAbertura();
		return !data.isBefore(de) && !data.isAfter(ate);
	}
}
