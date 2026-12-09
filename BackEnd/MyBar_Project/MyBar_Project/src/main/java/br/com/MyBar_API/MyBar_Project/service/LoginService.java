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

		// o teste de null precisa vir PRIMEIRO; senão um código inexistente dá NullPointerException (erro 500)
		if (usuario == null
				|| login.getSenha() == null || !usuario.getSenha().equals(login.getSenha())
				|| login.getEmail() == null || usuario.getEmail() == null
				|| !usuario.getEmail().trim().equalsIgnoreCase(login.getEmail().trim())) {
			throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Código, e-mail ou senha inválidos");
		}

		if (!usuario.isAtivo()) {
			throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Usuário inativo");
		}

		return usuario;
	}

}