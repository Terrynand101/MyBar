package br.com.MyBar_API.MyBar_Project.service;

import java.util.List;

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
		List<Usuario> lista= repository.findAll();
		return lista;
		
	}
	
	public Usuario criarUsuario(Usuario usuario) {
		Usuario usuarioNovo = repository.save(usuario);
		return usuarioNovo;
		
	}

}
