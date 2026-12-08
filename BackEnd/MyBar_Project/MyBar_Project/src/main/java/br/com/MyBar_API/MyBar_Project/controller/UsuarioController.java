package br.com.MyBar_API.MyBar_Project.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import br.com.MyBar_API.MyBar_Project.dto.ADM;
import br.com.MyBar_API.MyBar_Project.model.Usuario;
import br.com.MyBar_API.MyBar_Project.service.UsuarioService;



@RestController
@CrossOrigin("*")
@RequestMapping("/usuarios")
public class UsuarioController {
	
	
	private UsuarioService usuarioService;
	
	public UsuarioController(UsuarioService usuarioService) {
		this.usuarioService=usuarioService;
	}
	
	@GetMapping
	public ResponseEntity<List<Usuario>> listaUsuarios(){
		return ResponseEntity.status(200).body(usuarioService.listarUsuario());
	}

	@GetMapping("/verificar-admin")
	public ResponseEntity<Usuario> verificarADM(@RequestBody ADM adm){
		return ResponseEntity.status(200).body(usuarioService.verificarAdm(adm.getCodigoAdmin(), adm.getSenhaAdmin()));

	}

	@GetMapping("/{id}")
	public ResponseEntity <Usuario> buscarPorId(@PathVariable Integer id){
		Usuario usuario=usuarioService.buscaPorIdUsuario(id);

		if(usuario==null){
			return ResponseEntity.status(404).build();
		}
		
		return 	ResponseEntity.status(200).body(usuario);
		
	}
	
	@PostMapping
	public ResponseEntity<Usuario> criarUsuario(@RequestBody Usuario usuario) { 
		Usuario criado = usuarioService.criarUsuario(usuario);

		if (criado == null) {
			return ResponseEntity.status(409).build();
		}

		return ResponseEntity.status(201).body(criado);
		
	}
	
	@PutMapping("/{id}")
	public ResponseEntity<Usuario> editarUsuario(@PathVariable Integer id, @RequestBody Usuario usuarioEditado) {
		Usuario usuarioNovo=usuarioService.editarUsuario(id, usuarioEditado);

		if(usuarioNovo==null){
			return ResponseEntity.status(404).build();

		}

		return ResponseEntity.status(200).body(usuarioNovo);
	}
	
	@DeleteMapping("/{id}")
	public ResponseEntity<?> excluirUsuario(@PathVariable Integer id) {

		boolean existe=usuarioService.deletarPorId(id);

		if(!existe){
			return ResponseEntity.status(404).build();
		}
		
		return ResponseEntity.status(204).build();
		
		
	}
	
	

}
