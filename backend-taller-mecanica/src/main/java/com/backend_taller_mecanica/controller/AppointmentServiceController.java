package com.backend_taller_mecanica.controller;



import com.backend_taller_mecanica.model.AppointmentService;
import com.backend_taller_mecanica.service.IAppointmentServiceService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/appointment-services")
@RequiredArgsConstructor
public class AppointmentServiceController {

    private final IAppointmentServiceService service;

    @GetMapping
    public List<AppointmentService> findAll() throws Exception {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public AppointmentService findById(@PathVariable("id") Integer id) throws Exception {
        return service.findById(id);
    }

    @PostMapping
    public AppointmentService save(@RequestBody AppointmentService appointmentService) throws Exception {
        return service.save(appointmentService);
    }

    @PutMapping("/{id}")
    public AppointmentService update(@PathVariable("id") Integer id, @RequestBody AppointmentService appointmentService) throws Exception {
        return service.update(id, appointmentService);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable("id") Integer id) throws Exception {
        service.deleteById(id);
    }
}