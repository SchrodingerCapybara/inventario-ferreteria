package com.cenfotec.inventario.service;

import com.cenfotec.inventario.dto.LoginRequest;
import com.cenfotec.inventario.dto.LoginResponse;
import com.cenfotec.inventario.dto.UsuarioRequest;
import com.cenfotec.inventario.exception.BusinessException;
import com.cenfotec.inventario.model.Usuario;
import com.cenfotec.inventario.repository.UsuarioRepository;
import com.cenfotec.inventario.security.JwtUtil;
import java.util.List;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class SeguridadService {

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    private final AuditoriaService auditoriaService;

    public SeguridadService(UsuarioRepository usuarioRepository,
                            PasswordEncoder passwordEncoder,
                            JwtUtil jwtUtil,
                            AuditoriaService auditoriaService) {
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
        this.auditoriaService = auditoriaService;
    }

    public LoginResponse login(LoginRequest request) {
        Usuario usuario = usuarioRepository.findByUsername(request.getUsername())
                .orElseThrow(() -> new BadCredentialsException("Credenciales invalidas"));
        if (!usuario.isActivo() || !passwordEncoder.matches(request.getPassword(), usuario.getPasswordHash())) {
            auditoriaService.registrar(request.getUsername(), "LOGIN", "Usuario", usuario.getId(), "ERROR", "Credenciales");
            throw new BadCredentialsException("Credenciales invalidas");
        }
        String token = jwtUtil.generarToken(usuario.getUsername(), usuario.getRol().name());
        auditoriaService.registrar(usuario.getUsername(), "LOGIN", "Usuario", usuario.getId(), "OK", "Inicio de sesion");
        return new LoginResponse(token, usuario.getUsername(), usuario.getRol().name());
    }

    public List<Usuario> listar() {
        return usuarioRepository.findAll();
    }

    public Usuario crear(UsuarioRequest request, String usuarioActual) {
        if (usuarioRepository.existsByUsernameIgnoreCase(request.getUsername())) {
            throw new BusinessException("Ya existe un usuario con ese username");
        }
        Usuario usuario = new Usuario();
        usuario.setUsername(request.getUsername());
        usuario.setPasswordHash(passwordEncoder.encode(request.getPassword()));
        usuario.setRol(request.getRol());
        usuario.setActivo(request.isActivo());
        Usuario guardado = usuarioRepository.save(usuario);
        auditoriaService.registrar(usuarioActual, "CREAR", "Usuario", guardado.getId(), "OK", "Usuario creado");
        return guardado;
    }
}
