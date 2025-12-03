package com.cenfotec.inventario.controller;

import com.cenfotec.inventario.dto.MovimientoRequest;
import com.cenfotec.inventario.dto.MovimientoResponse;
import com.cenfotec.inventario.service.StockService;
import jakarta.validation.Valid;
import java.time.LocalDateTime;
import java.util.List;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/stock")
public class StockController {

    private final StockService stockService;

    public StockController(StockService stockService) {
        this.stockService = stockService;
    }

    @PostMapping("/movimientos")
    @PreAuthorize("hasAnyRole('ADMIN','OPERADOR')")
    public MovimientoResponse registrar(@Valid @RequestBody MovimientoRequest request, Authentication auth) {
        return stockService.registrarMovimiento(request, auth.getName());
    }

    @GetMapping("/movimientos")
    @PreAuthorize("hasAnyRole('ADMIN','OPERADOR')")
    public List<MovimientoResponse> listar(
            @RequestParam(name = "productoId", required = false) Long productoId,
            @RequestParam(name = "inicio", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime inicio,
            @RequestParam(name = "fin", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime fin
    ) {
        return stockService.listar(productoId, inicio, fin);
    }
}
