package br.com.MyBar_API.MyBar_Project.service;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import br.com.MyBar_API.MyBar_Project.dto.FecharConta;
import br.com.MyBar_API.MyBar_Project.model.Conta;
import br.com.MyBar_API.MyBar_Project.model.Pagamento;
import br.com.MyBar_API.MyBar_Project.model.StatusConta;
import br.com.MyBar_API.MyBar_Project.model.TipoUsuario;
import br.com.MyBar_API.MyBar_Project.model.Usuario;
import br.com.MyBar_API.MyBar_Project.repository.ContaInterface;
import br.com.MyBar_API.MyBar_Project.repository.PagamentoInterface;
import br.com.MyBar_API.MyBar_Project.repository.UsuarioInterface;

@Service
public class PagamentoService {

    private PagamentoInterface pagamentoRepository;
    private UsuarioInterface usuarioRepository;
    private ContaInterface contaRepository;


    public PagamentoService(PagamentoInterface pagamentoRepository, UsuarioInterface usuarioRepository, ContaInterface contaRepository){
        this.pagamentoRepository=pagamentoRepository;
        this.usuarioRepository=usuarioRepository;
        this.contaRepository=contaRepository;
    }

    public List<Pagamento> fecharConta(FecharConta fechar){

        
         Usuario garcom = usuarioRepository.findByCodigo(fechar.getCodigoGarcom()).orElse(null);

        if (garcom == null || garcom.getTipo() != TipoUsuario.GARCOM || !garcom.getSenha().equals(fechar.getSenhaGarcom())) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Código ou senha do garçom inválidos");
        }

        if(fechar.getValorTotal().compareTo(fechar.getValorPago()) > 0){
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Valor pago abaixo do valor total!");
        }

        Conta conta=contaRepository.findById(fechar.getContaId()).orElse(null);

        if(conta.getStatus()!=StatusConta.ABERTA){
            throw new ResponseStatusException(HttpStatus.CONFLICT, "A conta já está fechada");
        }

        for(Pagamento pagamento : fechar.getFormasDePagamento()){
            pagamento.setQuemLancou(garcom);
        }

        conta.setStatus(StatusConta.FECHADA);
        conta.setPagamentos(fechar.getFormasDePagamento());
        

        contaRepository.save(conta);

        return fechar.getFormasDePagamento();


    }


    
}
