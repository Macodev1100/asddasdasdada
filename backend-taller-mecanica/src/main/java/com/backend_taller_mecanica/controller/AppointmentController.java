package com.backend_taller_mecanica.controller;


import com.backend_taller_mecanica.model.Appointment;
import com.backend_taller_mecanica.service.IAppointmentService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/appointments")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class AppointmentController {

    private final IAppointmentService service;

    @GetMapping
    public List<Appointment> findAll() throws Exception {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public Appointment findById(@PathVariable("id") Integer id) throws Exception {
        return service.findById(id);
    }

    @PostMapping
    public Appointment save(@RequestBody Appointment appointment) throws Exception {
        return service.save(appointment);
    }

    @PutMapping("/{id}")
    public Appointment update(@PathVariable("id") Integer id, @RequestBody Appointment appointment) throws Exception {
        return service.update(id, appointment);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable("id") Integer id) throws Exception {
        service.deleteById(id);
    }
}