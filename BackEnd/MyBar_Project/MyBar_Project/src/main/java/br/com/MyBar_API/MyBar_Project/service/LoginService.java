package br.com.MyBar_API.MyBar_Project.service;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import br.com.MyBar_API.MyBar_Project.dto.Login;
import br.com.MyBar_API.MyBar_Project.model.Usuario;
import br.com.MyBar_API.MyBar_Project.repository.UsuarioInterface;

@Service
public class LoginService {
	
	private UsuarioInterface usuarioRepository;
	
	public LoginService(UsuarioInterface usuarioRepository) {
		this.usuarioRepository=usuarioRepository;
	}
	
	public Usuario validarUsuario(Login login) {
		Usuario usuario=usuarioRepository.findByCodigo(login.getCodigo()).orElse(null);


		if(!usuario.getSenha().equals(login.getSenha()) || !usuario.getEmail().equals(login.getEmail()) || usuario==null) {
			throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Código ou senha do garçom inválidos");
		}

		
		return usuario;
		
	}

}
