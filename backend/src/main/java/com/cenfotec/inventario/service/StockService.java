package com.cenfotec.inventario.service;

import com.cenfotec.inventario.dto.MovimientoRequest;
import com.cenfotec.inventario.dto.MovimientoResponse;
import com.cenfotec.inventario.exception.BusinessException;
import com.cenfotec.inventario.exception.ResourceNotFoundException;
import com.cenfotec.inventario.model.MovimientoStock;
import com.cenfotec.inventario.model.Producto;
import com.cenfotec.inventario.repository.MovimientoStockRepository;
import com.cenfotec.inventario.repository.ProductoRepository;
import java.time.LocalDateTime;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class StockService {

    private final MovimientoStockRepository movimientoStockRepository;
    private final ProductoRepository productoRepository;
    private final AuditoriaService auditoriaService;

    public StockService(MovimientoStockRepository movimientoStockRepository,
                        ProductoRepository productoRepository,
                        AuditoriaService auditoriaService) {
        this.movimientoStockRepository = movimientoStockRepository;
        this.productoRepository = productoRepository;
        this.auditoriaService = auditoriaService;
    }

    public MovimientoResponse registrarMovimiento(MovimientoRequest request, String usuario) {
        Producto producto = productoRepository.findById(request.getProductoId())
                .orElseThrow(() -> new ResourceNotFoundException("Producto no encontrado"));

        int nuevoStock = request.getTipo() == MovimientoStock.TipoMovimiento.ENTRADA
                ? producto.getStockActual() + request.getCantidad()
                : producto.getStockActual() - request.getCantidad();

        if (nuevoStock < 0) {
            throw new BusinessException("El stock no puede quedar en negativo");
        }

        producto.setStockActual(nuevoStock);
        productoRepository.save(producto);

        MovimientoStock mov = new MovimientoStock();
        mov.setProducto(producto);
        mov.setTipo(request.getTipo());
        mov.setCantidad(request.getCantidad());
        mov.setFechaHora(LocalDateTime.now());
        mov.setUsuario(usuario);
        MovimientoStock guardado = movimientoStockRepository.save(mov);

        auditoriaService.registrar(usuario, "MOVIMIENTO_STOCK", "Producto", producto.getId(), "OK",
                "Movimiento " + request.getTipo() + " cantidad " + request.getCantidad());

        return mapearMovimiento(guardado);
    }

    public List<MovimientoResponse> listar(Long productoId, LocalDateTime inicio, LocalDateTime fin) {
        List<MovimientoStock> movimientos;
        if (productoId != null && inicio != null && fin != null) {
            movimientos = movimientoStockRepository.findByProductoIdAndFechaHoraBetween(productoId, inicio, fin);
        } else if (productoId != null) {
            movimientos = movimientoStockRepository.findByProductoId(productoId);
        } else if (inicio != null && fin != null) {
            movimientos = movimientoStockRepository.findByFechaHoraBetween(inicio, fin);
        } else {
            movimientos = movimientoStockRepository.findAll();
        }
        return movimientos.stream().map(this::mapearMovimiento).toList();
    }

    private MovimientoResponse mapearMovimiento(MovimientoStock mov) {
        return new MovimientoResponse(
                mov.getId(),
                mov.getProducto().getId(),
                mov.getProducto().getNombre(),
                mov.getTipo(),
                mov.getCantidad(),
                mov.getFechaHora(),
                mov.getUsuario()
        );
    }
}
