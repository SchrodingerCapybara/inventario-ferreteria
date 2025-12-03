package com.cenfotec.inventario.dto;

import com.cenfotec.inventario.model.MovimientoStock;
import java.time.LocalDateTime;

public class MovimientoResponse {
    private Long id;
    private Long productoId;
    private String productoNombre;
    private MovimientoStock.TipoMovimiento tipo;
    private Integer cantidad;
    private LocalDateTime fechaHora;
    private String usuario;

    public MovimientoResponse(Long id, Long productoId, String productoNombre,
                              MovimientoStock.TipoMovimiento tipo, Integer cantidad,
                              LocalDateTime fechaHora, String usuario) {
        this.id = id;
        this.productoId = productoId;
        this.productoNombre = productoNombre;
        this.tipo = tipo;
        this.cantidad = cantidad;
        this.fechaHora = fechaHora;
        this.usuario = usuario;
    }

    public Long getId() {
        return id;
    }

    public Long getProductoId() {
        return productoId;
    }

    public String getProductoNombre() {
        return productoNombre;
    }

    public MovimientoStock.TipoMovimiento getTipo() {
        return tipo;
    }

    public Integer getCantidad() {
        return cantidad;
    }

    public LocalDateTime getFechaHora() {
        return fechaHora;
    }

    public String getUsuario() {
        return usuario;
    }
}
