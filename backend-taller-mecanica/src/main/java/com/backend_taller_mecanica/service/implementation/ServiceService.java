package com.backend_taller_mecanica.service.implementation;

import org.springframework.stereotype.Service;
import com.backend_taller_mecanica.repository.IServiceRepository;
import com.backend_taller_mecanica.repository.IGenericRepository;
import com.backend_taller_mecanica.service.IServiceService;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ServiceService extends GenericService<com.backend_taller_mecanica.model.Service, Integer>
        implements IServiceService {

    private final IServiceRepository repo;

    @Override
    protected IGenericRepository<com.backend_taller_mecanica.model.Service, Integer> getRepo() {
        return repo;
    }
}
