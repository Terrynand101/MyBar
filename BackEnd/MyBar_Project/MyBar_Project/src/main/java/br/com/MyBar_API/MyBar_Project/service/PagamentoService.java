package br.com.MyBar_API.MyBar_Project.service;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import br.com.MyBar_API.MyBar_Project.dto.FecharConta;
import br.com.MyBar_API.MyBar_Project.dto.PagamentoInformado;
import br.com.MyBar_API.MyBar_Project.model.Conta;
import br.com.MyBar_API.MyBar_Project.model.Pagamento;
import br.com.MyBar_API.MyBar_Project.model.StatusConta;
import br.com.MyBar_API.MyBar_Project.model.TipoUsuario;
import br.com.MyBar_API.MyBar_Project.model.Usuario;
import br.com.MyBar_API.MyBar_Project.repository.ContaInterface;
import br.com.MyBar_API.MyBar_Project.repository.ItemContaInterface;
import br.com.MyBar_API.MyBar_Project.repository.PagamentoInterface;
import br.com.MyBar_API.MyBar_Project.repository.UsuarioInterface;

@Service
public class PagamentoService {

	private final UsuarioInterface usuarioRepository;
	private final ContaInterface contaRepository;
	private final ItemContaInterface itemContaRepository;
	private final PagamentoInterface pagamentoRepository;

	public PagamentoService(UsuarioInterface usuarioRepository, ContaInterface contaRepository, ItemContaInterface itemContaRepository, PagamentoInterface pagamentoRepository) {
		this.usuarioRepository = usuarioRepository;
		this.contaRepository = contaRepository;
		this.itemContaRepository = itemContaRepository;
		this.pagamentoRepository = pagamentoRepository;
	}

	public List<Pagamento> fecharConta(FecharConta fechar) {

		
		Usuario garcom = usuarioRepository.findByCodigo(fechar.getCodigoGarcom()).orElse(null);

		if (garcom == null || garcom.getTipo() != TipoUsuario.GARCOM || !garcom.getSenha().equals(fechar.getSenhaGarcom())) {
			throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Código ou senha do garçom inválidos");
		}

		
		Conta conta = contaRepository.findById(fechar.getContaId()).orElse(null);

		if (conta == null) {
			throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Conta não encontrada");
		}
		if (conta.getStatus() != StatusConta.ABERTA) {
			throw new ResponseStatusException(HttpStatus.CONFLICT, "A conta já está fechada");
		}
        
		List<PagamentoInformado> informados = fechar.getFormasDePagamento();

		if (informados == null || informados.isEmpty()) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Informe ao menos um pagamento");
		}


		BigDecimal totalPago = BigDecimal.ZERO;
        for (PagamentoInformado p : informados) {
            totalPago = totalPago.add(p.getValor());
        }

        if (totalPago.compareTo(fechar.getValorTotal()) != 0) {
            throw new ResponseStatusException(HttpStatus.CONFLICT,
                    "A soma dos pagamentos não confere com o total da conta");
        }

		List<Pagamento> salvos = new ArrayList<>();

		for (PagamentoInformado p : informados) {
			Pagamento pagamento = new Pagamento();
			pagamento.setConta(conta);
			pagamento.setForma(p.getForma());
			pagamento.setValor(p.getValor());
			pagamento.setQuemLancou(garcom);
			salvos.add(pagamentoRepository.save(pagamento));
		}

		conta.setStatus(StatusConta.FECHADA);
		contaRepository.save(conta);

		return salvos;
	}

}
