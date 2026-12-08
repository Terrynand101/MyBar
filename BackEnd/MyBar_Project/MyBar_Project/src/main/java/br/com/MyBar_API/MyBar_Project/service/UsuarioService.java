package br.com.MyBar_API.MyBar_Project.service;

import java.util.List;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;

import br.com.MyBar_API.MyBar_Project.model.Usuario;
import br.com.MyBar_API.MyBar_Project.repository.UsuarioInterface;

@Service
public class UsuarioService {
	
	private UsuarioInterface repository;
	
	public UsuarioService(UsuarioInterface repository) {
		this.repository=repository;
		
	}
	public List<Usuario> listarUsuario(){
		List<Usuario> lista=repository.findAll();
		return lista;
		
	}

	public Usuario buscaPorIdUsuario(Integer id){
		return repository.findById(id).orElse(null);
	}

	public Usuario buscarPorCodigo(String codigo) {
	    return repository.findByCodigo(codigo).orElse(null);
	}
	
	public Usuario criarUsuario(Usuario usuario) {
		Usuario existente = this.buscarPorCodigo(usuario.getCodigo());

		if (existente != null) {
			return null;
		}

		usuario.setId(null);       
		usuario.setAtivo(true);

		return repository.save(usuario);
			
	}

	public Usuario editarUsuario(Integer id, Usuario dados) {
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
