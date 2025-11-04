package com.backend_taller_mecanica.service.implementation;


import com.backend_taller_mecanica.model.VehicleType;
import com.backend_taller_mecanica.repository.IVehicleTypeRepository;
import com.backend_taller_mecanica.repository.IGenericRepository;
import com.backend_taller_mecanica.service.IVehicleTypeService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class VehicleTypeService extends GenericService<VehicleType, Integer> implements IVehicleTypeService {

    private final IVehicleTypeRepository repo;

    @Override
    protected IGenericRepository<VehicleType, Integer> getRepo() {
        return repo;
    }
}