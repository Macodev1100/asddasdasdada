package com.backend_taller_mecanica.service.implementation;

import com.backend_taller_mecanica.model.Appointment;
import com.backend_taller_mecanica.repository.IAppointmentRepository;
import com.backend_taller_mecanica.repository.IGenericRepository;
import com.backend_taller_mecanica.service.IAppointmentService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AppointmentService extends GenericService<Appointment, Integer> implements IAppointmentService {

    private final IAppointmentRepository repo;

    @Override
    protected IGenericRepository<Appointment, Integer> getRepo() {
        return repo;
    }
}
