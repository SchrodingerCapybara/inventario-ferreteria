package com.cenfotec.inventario.service;

import com.cenfotec.inventario.exception.BusinessException;
import com.cenfotec.inventario.exception.ResourceNotFoundException;
import com.cenfotec.inventario.model.Categoria;
import com.cenfotec.inventario.repository.CategoriaRepository;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class CategoriaService {

    private final CategoriaRepository categoriaRepository;
    private final AuditoriaService auditoriaService;

    public CategoriaService(CategoriaRepository categoriaRepository, AuditoriaService auditoriaService) {
        this.categoriaRepository = categoriaRepository;
        this.auditoriaService = auditoriaService;
    }

    public List<Categoria> listar() {
        return categoriaRepository.findAll();
    }

    public Categoria obtenerPorId(Long id) {
        return categoriaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Categoria no encontrada"));
    }

    public Categoria crear(Categoria categoria, String usuario) {
        if (categoriaRepository.existsByNombreIgnoreCase(categoria.getNombre())) {
            throw new BusinessException("Ya existe una categoria con ese nombre");
        }
        Categoria guardada = categoriaRepository.save(categoria);
        auditoriaService.registrar(usuario, "CREAR", "Categoria", guardada.getId(), "OK", "Categoria creada");
        return guardada;
    }

    public Categoria actualizar(Long id, Categoria datos, String usuario) {
        Categoria existente = obtenerPorId(id);
        if (!existente.getNombre().equalsIgnoreCase(datos.getNombre())
                && categoriaRepository.existsByNombreIgnoreCase(datos.getNombre())) {
            throw new BusinessException("Ya existe una categoria con ese nombre");
        }
        existente.setNombre(datos.getNombre());
        existente.setDescripcion(datos.getDescripcion());
        existente.setActiva(datos.isActiva());
        Categoria guardada = categoriaRepository.save(existente);
        auditoriaService.registrar(usuario, "ACTUALIZAR", "Categoria", guardada.getId(), "OK", "Categoria actualizada");
        return guardada;
    }

    public void eliminar(Long id, String usuario) {
        Categoria categoria = obtenerPorId(id);
        categoriaRepository.delete(categoria);
        auditoriaService.registrar(usuario, "ELIMINAR", "Categoria", id, "OK", "Categoria eliminada");
    }
}
