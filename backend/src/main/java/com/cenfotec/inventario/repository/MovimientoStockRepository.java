package com.cenfotec.inventario.repository;

import com.cenfotec.inventario.model.MovimientoStock;
import java.time.LocalDateTime;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MovimientoStockRepository extends JpaRepository<MovimientoStock, Long> {
    List<MovimientoStock> findByProductoId(Long productoId);

    List<MovimientoStock> findByFechaHoraBetween(LocalDateTime inicio, LocalDateTime fin);

    List<MovimientoStock> findByProductoIdAndFechaHoraBetween(Long productoId, LocalDateTime inicio, LocalDateTime fin);
}
