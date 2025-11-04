package com.backend_taller_mecanica.service.implementation;


import com.backend_taller_mecanica.model.Supplier;
import com.backend_taller_mecanica.repository.ISupplierRepository;
import com.backend_taller_mecanica.repository.IGenericRepository;
import com.backend_taller_mecanica.service.ISupplierService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class SupplierService extends GenericService<Supplier, Integer> implements ISupplierService {

    private final ISupplierRepository repo;

    @Override
    protected IGenericRepository<Supplier, Integer> getRepo() {
        return repo;
    }
}

