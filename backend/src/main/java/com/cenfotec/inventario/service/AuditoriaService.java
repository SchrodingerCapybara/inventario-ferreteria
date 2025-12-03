package com.cenfotec.inventario.service;

import com.cenfotec.inventario.model.Auditoria;
import com.cenfotec.inventario.repository.AuditoriaRepository;
import java.time.LocalDateTime;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class AuditoriaService {

    private final AuditoriaRepository auditoriaRepository;

    public AuditoriaService(AuditoriaRepository auditoriaRepository) {
        this.auditoriaRepository = auditoriaRepository;
    }

    public void registrar(String usuario, String accion, String entidad, Long entidadId, String resultado, String detalle) {
        Auditoria audit = new Auditoria();
        audit.setUsuario(usuario != null ? usuario : "sistema");
        audit.setAccion(accion);
        audit.setEntidad(entidad);
        audit.setEntidadId(entidadId);
        audit.setResultado(resultado);
        audit.setDetalle(detalle);
        audit.setFechaHora(LocalDateTime.now());
        auditoriaRepository.save(audit);
    }

    public List<Auditoria> listar(String usuario, LocalDateTime inicio, LocalDateTime fin) {
        if (usuario != null && inicio != null && fin != null) {
            return auditoriaRepository.findByUsuarioIgnoreCaseAndFechaHoraBetween(usuario, inicio, fin);
        }
        if (usuario != null) {
            return auditoriaRepository.findByUsuarioIgnoreCase(usuario);
        }
        if (inicio != null && fin != null) {
            return auditoriaRepository.findByFechaHoraBetween(inicio, fin);
        }
        return auditoriaRepository.findAll();
    }
}
