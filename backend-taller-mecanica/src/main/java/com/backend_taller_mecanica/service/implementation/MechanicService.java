package com.backend_taller_mecanica.service.implementation;


import com.backend_taller_mecanica.model.Mechanic;
import com.backend_taller_mecanica.repository.IMechanicRepository;
import com.backend_taller_mecanica.repository.IGenericRepository;
import com.backend_taller_mecanica.service.IMechanicService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class MechanicService extends GenericService<Mechanic, Integer> implements IMechanicService {

    private final IMechanicRepository repo;

    @Override
    protected IGenericRepository<Mechanic, Integer> getRepo() {
        return repo;
    }
}