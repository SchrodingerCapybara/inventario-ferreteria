package com.cenfotec.inventario.repository;

import com.cenfotec.inventario.model.Auditoria;
import java.time.LocalDateTime;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AuditoriaRepository extends JpaRepository<Auditoria, Long> {
    List<Auditoria> findByUsuarioIgnoreCase(String usuario);

    List<Auditoria> findByFechaHoraBetween(LocalDateTime inicio, LocalDateTime fin);

    List<Auditoria> findByUsuarioIgnoreCaseAndFechaHoraBetween(String usuario, LocalDateTime inicio, LocalDateTime fin);
}
