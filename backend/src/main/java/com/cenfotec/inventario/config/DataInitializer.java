package com.cenfotec.inventario.config;

import com.cenfotec.inventario.model.Usuario;
import com.cenfotec.inventario.repository.UsuarioRepository;
import org.springframework.boot.ApplicationRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataInitializer {

    @Bean
    public ApplicationRunner initUsers(UsuarioRepository usuarioRepository, PasswordEncoder encoder) {
        return args -> {
            crearOActualizar(usuarioRepository, encoder, "admin", "admin123", Usuario.Rol.ADMIN);
            crearOActualizar(usuarioRepository, encoder, "operador", "oper123", Usuario.Rol.OPERADOR);
        };
    }

    private void crearOActualizar(UsuarioRepository repo, PasswordEncoder encoder, String username, String rawPassword, Usuario.Rol rol) {
        repo.findByUsername(username).ifPresentOrElse(user -> {
            user.setPasswordHash(encoder.encode(rawPassword));
            user.setRol(rol);
            user.setActivo(true);
            repo.save(user);
        }, () -> {
            Usuario user = new Usuario();
            user.setUsername(username);
            user.setPasswordHash(encoder.encode(rawPassword));
            user.setRol(rol);
            user.setActivo(true);
            repo.save(user);
        });
    }
}
