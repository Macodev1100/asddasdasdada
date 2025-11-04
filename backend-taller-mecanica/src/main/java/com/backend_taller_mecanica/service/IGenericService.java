package com.backend_taller_mecanica.service;

import java.util.List;

public interface IGenericService<T, ID> {
    T save(T entity);
    T update(ID id, T entity);
    T findById(ID id);
    List<T> findAll();
    void deleteById(ID id);
}