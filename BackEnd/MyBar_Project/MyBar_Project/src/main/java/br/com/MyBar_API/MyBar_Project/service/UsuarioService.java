package br.com.MyBar_API.MyBar_Project.service;

import java.util.List;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import br.com.MyBar_API.MyBar_Project.model.ModoOperacao;
import br.com.MyBar_API.MyBar_Project.model.TipoUsuario;
import br.com.MyBar_API.MyBar_Project.model.Usuario;
import br.com.MyBar_API.MyBar_Project.repository.UsuarioInterface;

@Service
public class UsuarioService {
	
	private UsuarioInterface repository;
	private ConfiguracaoService configuracaoService;
	
	public UsuarioService(UsuarioInterface repository, ConfiguracaoService configuracaoService) {
		this.repository=repository;
		this.configuracaoService=configuracaoService;
		
	}
	public List<Usuario> listarUsuario(){
		List<Usuario> lista=repository.findAll();
		return lista;
		
	}

	public Usuario verificarAdm(String codigo, String senha) {
        Usuario admin = repository.findByCodigo(codigo).orElse(null);

        if (admin == null || !admin.isAtivo() || admin.getTipo() != TipoUsuario.ADMINISTRADOR || !admin.getSenha().equals(senha)) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Código ou senha do administrador inválidos");
        }
		
        return admin;
    }


	public Usuario buscaPorIdUsuario(Integer id){
		return repository.findById(id).orElse(null);
	}

	public Usuario buscarPorCodigo(String codigo) {
	    return repository.findByCodigo(codigo).orElse(null);
	}
	
	public Usuario criarUsuario(Usuario usuario) {
		configuracaoService.exigirModo(ModoOperacao.GESTAO);
		Usuario existente = this.buscarPorCodigo(usuario.getCodigo());

		if (existente != null) {
			throw new ResponseStatusException(HttpStatus.CONFLICT, "Já existe um usuário com esse código");
		}

		usuario.setId(null);       
		usuario.setAtivo(true);

		return repository.save(usuario);
			
	}

	public Usuario editarUsuario(Integer id, Usuario dados) {
		configuracaoService.exigirModo(ModoOperacao.GESTAO);
		Usuario existente = this.buscaPorIdUsuario(id);

		if (existente == null) {
			return null;
		}

		existente.setNome(dados.getNome());
		existente.setEmail(dados.getEmail());
		existente.setTipo(dados.getTipo());

		if (dados.getSenha() != null && !dados.getSenha().isBlank()) {
			existente.setSenha(dados.getSenha());
		}

	return repository.save(existente);
}

	public boolean deletarPorId(Integer id) {
		configuracaoService.exigirModo(ModoOperacao.GESTAO);
		Usuario usuario = this.buscaPorIdUsuario(id);

		if (usuario == null) {
			return false;
		}

		try {
			repository.delete(usuario);              
		} catch (DataIntegrityViolationException e) {
			usuario.setAtivo(false);                
			repository.save(usuario);
		}

		return true;
}
		


}
