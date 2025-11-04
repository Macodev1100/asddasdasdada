package com.backend_taller_mecanica.service.implementation;

import com.backend_taller_mecanica.repository.IGenericRepository;
import com.backend_taller_mecanica.service.IGenericService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public abstract class GenericService<T, ID> implements IGenericService<T, ID> {

    protected abstract IGenericRepository<T, ID> getRepo();

    @Override
    public T save(T entity) {
        return getRepo().save(entity);
    }

    @Override
    public T update(ID id, T entity) {
        if (!getRepo().existsById(id)) {
            throw new RuntimeException("Entity with id " + id + " not found");
        }
        return getRepo().save(entity);
    }

    @Override
    public T findById(ID id) {
        return getRepo().findById(id)
                .orElseThrow(() -> new RuntimeException("Entity with id " + id + " not found"));
    }

    @Override
    public List<T> findAll() {
        return getRepo().findAll();
    }

    @Override
    public void deleteById(ID id) {
        if (!getRepo().existsById(id)) {
            throw new RuntimeException("Entity with id " + id + " not found");
        }
        getRepo().deleteById(id);
    }
}