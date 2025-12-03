package com.cenfotec.inventario.controller;

import com.cenfotec.inventario.dto.ProductoResponse;
import com.cenfotec.inventario.service.ReportesService;
import java.util.List;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/reportes")
public class ReportesController {

    private final ReportesService reportesService;

    public ReportesController(ReportesService reportesService) {
        this.reportesService = reportesService;
    }

    @GetMapping("/inventario")
    @PreAuthorize("hasAnyRole('ADMIN','OPERADOR')")
    public List<ProductoResponse> inventario() {
        return reportesService.inventarioActual();
    }

    @GetMapping("/bajo-stock")
    @PreAuthorize("hasAnyRole('ADMIN','OPERADOR')")
    public List<ProductoResponse> bajoStock() {
        return reportesService.bajoStock();
    }

    @GetMapping(value = "/inventario.csv", produces = "text/csv")
    @PreAuthorize("hasAnyRole('ADMIN','OPERADOR')")
    public ResponseEntity<String> inventarioCsv() {
        String csv = reportesService.inventarioCsv();
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=inventario.csv")
                .contentType(MediaType.parseMediaType("text/csv"))
                .body(csv);
    }
}
