package com.backend_taller_mecanica.service.implementation;

import com.backend_taller_mecanica.model.SaleItem;
import com.backend_taller_mecanica.repository.ISaleItemRepository;
import com.backend_taller_mecanica.repository.IGenericRepository;
import com.backend_taller_mecanica.service.ISaleItemService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class SaleItemService extends GenericService<SaleItem, Integer> implements ISaleItemService {

    private final ISaleItemRepository repo;

    @Override
    protected IGenericRepository<SaleItem, Integer> getRepo() {
        return repo;
    }
}
