package com.cenfotec.inventario.controller;

import com.cenfotec.inventario.dto.LoginRequest;
import com.cenfotec.inventario.dto.LoginResponse;
import com.cenfotec.inventario.service.SeguridadService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/auth")
public class AuthController {

    private final SeguridadService seguridadService;

    public AuthController(SeguridadService seguridadService) {
        this.seguridadService = seguridadService;
    }

    @PostMapping("/login")
    @ResponseStatus(HttpStatus.OK)
    public LoginResponse login(@Valid @RequestBody LoginRequest request) {
        return seguridadService.login(request);
    }
}
