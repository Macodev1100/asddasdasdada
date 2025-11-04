package com.backend_taller_mecanica.service.implementation;


import com.backend_taller_mecanica.model.Sale;
import com.backend_taller_mecanica.repository.ISaleRepository;
import com.backend_taller_mecanica.repository.IGenericRepository;
import com.backend_taller_mecanica.service.ISaleService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class SaleService extends GenericService<Sale, Integer> implements ISaleService {

    private final ISaleRepository repo;

    @Override
    protected IGenericRepository<Sale, Integer> getRepo() {
        return repo;
    }
}