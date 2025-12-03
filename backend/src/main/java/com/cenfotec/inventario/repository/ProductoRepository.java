package com.cenfotec.inventario.repository;

import com.cenfotec.inventario.model.Producto;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProductoRepository extends JpaRepository<Producto, Long> {
    boolean existsByNombreIgnoreCase(String nombre);

    boolean existsByNombreIgnoreCaseAndIdNot(String nombre, Long id);

    boolean existsBySkuIgnoreCase(String sku);

    boolean existsBySkuIgnoreCaseAndIdNot(String sku, Long id);

    List<Producto> findByNombreContainingIgnoreCaseOrSkuContainingIgnoreCaseOrCategoriaNombreContainingIgnoreCase(
            String nombre, String sku, String categoria
    );

    List<Producto> findByStockActualLessThanEqual(Integer limite);
}
