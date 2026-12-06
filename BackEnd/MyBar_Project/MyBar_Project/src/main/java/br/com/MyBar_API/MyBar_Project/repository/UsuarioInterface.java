package br.com.MyBar_API.MyBar_Project.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import br.com.MyBar_API.MyBar_Project.model.Usuario;

public interface UsuarioInterface extends JpaRepository<Usuario, Integer> {

    public Optional<Usuario> findByCodigo(String codigo);

}
