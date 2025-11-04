package com.backend_taller_mecanica.service.implementation;

import com.backend_taller_mecanica.model.ServiceType;
import com.backend_taller_mecanica.repository.IServiceTypeRepository;
import com.backend_taller_mecanica.repository.IGenericRepository;
import com.backend_taller_mecanica.service.IServiceTypeService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ServiceTypeService extends GenericService<ServiceType, Integer> implements IServiceTypeService {

    private final IServiceTypeRepository repo;

    @Override
    protected IGenericRepository<ServiceType, Integer> getRepo() {
        return repo;
    }
}
