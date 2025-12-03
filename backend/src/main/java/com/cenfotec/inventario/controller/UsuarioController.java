package com.cenfotec.inventario.controller;

import com.cenfotec.inventario.dto.UsuarioRequest;
import com.cenfotec.inventario.model.Usuario;
import com.cenfotec.inventario.service.SeguridadService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/usuarios")
public class UsuarioController {

    private final SeguridadService seguridadService;

    public UsuarioController(SeguridadService seguridadService) {
        this.seguridadService = seguridadService;
    }

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public List<Usuario> listar() {
        return seguridadService.listar();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @PreAuthorize("hasRole('ADMIN')")
    public Usuario crear(@Valid @RequestBody UsuarioRequest request, Authentication auth) {
        return seguridadService.crear(request, auth.getName());
    }
}
