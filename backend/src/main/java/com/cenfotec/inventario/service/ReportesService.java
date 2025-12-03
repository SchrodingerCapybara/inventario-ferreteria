package com.cenfotec.inventario.service;

import com.cenfotec.inventario.dto.ProductoResponse;
import com.cenfotec.inventario.model.Producto;
import com.cenfotec.inventario.repository.ProductoRepository;
import java.util.List;
import java.util.stream.Collectors;
import org.springframework.stereotype.Service;

@Service
public class ReportesService {

    private final ProductoRepository productoRepository;

    public ReportesService(ProductoRepository productoRepository) {
        this.productoRepository = productoRepository;
    }

    public List<ProductoResponse> inventarioActual() {
        return productoRepository.findAll().stream().map(this::mapear).toList();
    }

    public List<ProductoResponse> bajoStock() {
        return productoRepository.findAll().stream()
                .filter(p -> p.getStockActual() <= p.getStockMinimo())
                .map(this::mapear)
                .toList();
    }

    public String inventarioCsv() {
        List<Producto> productos = productoRepository.findAll();
        String header = "id,sku,nombre,precio,stockActual,stockMinimo,categoria,activo";
        String rows = productos.stream()
                .map(p -> String.join(",",
                        String.valueOf(p.getId()),
                        p.getSku(),
                        p.getNombre().replace(",", " "),
                        p.getPrecio().toPlainString(),
                        String.valueOf(p.getStockActual()),
                        String.valueOf(p.getStockMinimo()),
                        p.getCategoria().getNombre().replace(",", " "),
                        String.valueOf(p.isActivo())))
                .collect(Collectors.joining("\n"));
        return header + "\n" + rows;
    }

    private ProductoResponse mapear(Producto p) {
        return new ProductoResponse(
                p.getId(),
                p.getSku(),
                p.getNombre(),
                p.getDescripcion(),
                p.getPrecio(),
                p.getStockActual(),
                p.getStockMinimo(),
                p.getCategoria().getId(),
                p.getCategoria().getNombre(),
                p.isActivo()
        );
    }
}
