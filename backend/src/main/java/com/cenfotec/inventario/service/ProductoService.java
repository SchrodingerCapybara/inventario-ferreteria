package com.cenfotec.inventario.service;

import com.cenfotec.inventario.dto.ProductoRequest;
import com.cenfotec.inventario.dto.ProductoResponse;
import com.cenfotec.inventario.exception.BusinessException;
import com.cenfotec.inventario.exception.ResourceNotFoundException;
import com.cenfotec.inventario.model.Categoria;
import com.cenfotec.inventario.model.Producto;
import com.cenfotec.inventario.repository.CategoriaRepository;
import com.cenfotec.inventario.repository.ProductoRepository;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

@Service
public class ProductoService {

    private final ProductoRepository productoRepository;
    private final CategoriaRepository categoriaRepository;
    private final AuditoriaService auditoriaService;

    public ProductoService(ProductoRepository productoRepository,
                           CategoriaRepository categoriaRepository,
                           AuditoriaService auditoriaService) {
        this.productoRepository = productoRepository;
        this.categoriaRepository = categoriaRepository;
        this.auditoriaService = auditoriaService;
    }

    public List<ProductoResponse> listar(String filtro) {
        List<Producto> productos = StringUtils.hasText(filtro)
                ? productoRepository.findByNombreContainingIgnoreCaseOrSkuContainingIgnoreCaseOrCategoriaNombreContainingIgnoreCase(
                        filtro, filtro, filtro)
                : productoRepository.findAll();

        return productos.stream().map(this::mapearProducto).toList();
    }

    public ProductoResponse obtenerPorId(Long id) {
        Producto producto = productoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Producto no encontrado"));
        return mapearProducto(producto);
    }

    public ProductoResponse crear(ProductoRequest request, String usuario) {
        validarDuplicados(request.getNombre(), request.getSku(), null);
        Producto producto = new Producto();
        asignarDatos(producto, request);
        Producto guardado = productoRepository.save(producto);
        auditoriaService.registrar(usuario, "CREAR", "Producto", guardado.getId(), "OK", "Producto creado");
        return mapearProducto(guardado);
    }

    public ProductoResponse actualizar(Long id, ProductoRequest request, String usuario) {
        Producto producto = productoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Producto no encontrado"));
        validarDuplicados(request.getNombre(), request.getSku(), id);
        asignarDatos(producto, request);
        Producto guardado = productoRepository.save(producto);
        auditoriaService.registrar(usuario, "ACTUALIZAR", "Producto", guardado.getId(), "OK", "Producto actualizado");
        return mapearProducto(guardado);
    }

    public void eliminar(Long id, String usuario) {
        Producto producto = productoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Producto no encontrado"));
        productoRepository.delete(producto);
        auditoriaService.registrar(usuario, "ELIMINAR", "Producto", id, "OK", "Producto eliminado");
    }

    private void validarDuplicados(String nombre, String sku, Long id) {
        if (id == null && productoRepository.existsByNombreIgnoreCase(nombre)) {
            throw new BusinessException("Ya existe un producto con ese nombre");
        }
        if (id == null && productoRepository.existsBySkuIgnoreCase(sku)) {
            throw new BusinessException("Ya existe un producto con ese SKU");
        }
        if (id != null && productoRepository.existsByNombreIgnoreCaseAndIdNot(nombre, id)) {
            throw new BusinessException("Ya existe un producto con ese nombre");
        }
        if (id != null && productoRepository.existsBySkuIgnoreCaseAndIdNot(sku, id)) {
            throw new BusinessException("Ya existe un producto con ese SKU");
        }
    }

    private void asignarDatos(Producto producto, ProductoRequest request) {
        Categoria categoria = categoriaRepository.findById(request.getCategoriaId())
                .orElseThrow(() -> new ResourceNotFoundException("Categoria no encontrada"));
        if (!categoria.isActiva()) {
            throw new BusinessException("La categoria debe estar activa");
        }
        producto.setSku(request.getSku());
        producto.setNombre(request.getNombre());
        producto.setDescripcion(request.getDescripcion());
        producto.setPrecio(request.getPrecio());
        producto.setStockActual(request.getStockActual());
        producto.setStockMinimo(request.getStockMinimo());
        producto.setCategoria(categoria);
        producto.setActivo(request.isActivo());
    }

    private ProductoResponse mapearProducto(Producto producto) {
        return new ProductoResponse(
                producto.getId(),
                producto.getSku(),
                producto.getNombre(),
                producto.getDescripcion(),
                producto.getPrecio(),
                producto.getStockActual(),
                producto.getStockMinimo(),
                producto.getCategoria().getId(),
                producto.getCategoria().getNombre(),
                producto.isActivo()
        );
    }
}
