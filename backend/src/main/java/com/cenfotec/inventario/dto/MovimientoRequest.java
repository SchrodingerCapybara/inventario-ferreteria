package com.cenfotec.inventario.dto;

import com.cenfotec.inventario.model.MovimientoStock;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

public class MovimientoRequest {

    @NotNull
    private Long productoId;

    @NotNull
    private MovimientoStock.TipoMovimiento tipo;

    @NotNull
    @Min(1)
    private Integer cantidad;

    public Long getProductoId() {
        return productoId;
    }

    public void setProductoId(Long productoId) {
        this.productoId = productoId;
    }

    public MovimientoStock.TipoMovimiento getTipo() {
        return tipo;
    }

    public void setTipo(MovimientoStock.TipoMovimiento tipo) {
        this.tipo = tipo;
    }

    public Integer getCantidad() {
        return cantidad;
    }

    public void setCantidad(Integer cantidad) {
        this.cantidad = cantidad;
    }
}
