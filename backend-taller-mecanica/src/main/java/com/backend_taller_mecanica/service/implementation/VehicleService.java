package com.backend_taller_mecanica.service.implementation;


import com.backend_taller_mecanica.model.Vehicle;
import com.backend_taller_mecanica.repository.IVehicleRepository;
import com.backend_taller_mecanica.repository.IGenericRepository;
import com.backend_taller_mecanica.service.IVehicleService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class VehicleService extends GenericService<Vehicle, Integer> implements IVehicleService {

    private final IVehicleRepository repo;

    @Override
    protected IGenericRepository<Vehicle, Integer> getRepo() {
        return repo;
    }
}