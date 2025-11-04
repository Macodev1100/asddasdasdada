package com.backend_taller_mecanica.service.implementation;


import com.backend_taller_mecanica.model.Inventory;
import com.backend_taller_mecanica.repository.IInventoryRepository;
import com.backend_taller_mecanica.repository.IGenericRepository;
import com.backend_taller_mecanica.service.IInventoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class InventoryService extends GenericService<Inventory, Integer> implements IInventoryService {

    private final IInventoryRepository repo;

    @Override
    protected IGenericRepository<Inventory, Integer> getRepo() {
        return repo;
    }
}