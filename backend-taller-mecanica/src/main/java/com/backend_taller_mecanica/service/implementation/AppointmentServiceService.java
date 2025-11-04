package com.backend_taller_mecanica.service.implementation;

import com.backend_taller_mecanica.model.AppointmentService;
import com.backend_taller_mecanica.repository.IAppointmentServiceRepository;
import com.backend_taller_mecanica.repository.IGenericRepository;
import com.backend_taller_mecanica.service.IAppointmentServiceService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AppointmentServiceService extends GenericService<AppointmentService, Integer> implements IAppointmentServiceService {

    private final IAppointmentServiceRepository repo;

    @Override
    protected IGenericRepository<AppointmentService, Integer> getRepo() {
        return repo;
    }
}