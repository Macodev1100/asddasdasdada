package com.backend_taller_mecanica.controller;



import com.backend_taller_mecanica.model.Vehicle;
import com.backend_taller_mecanica.service.IVehicleService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/vehicles")
@RequiredArgsConstructor
public class VehicleController {

    private final IVehicleService service;

    @GetMapping
    public List<Vehicle> findAll() throws Exception {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public Vehicle findById(@PathVariable("id") Integer id) throws Exception {
        return service.findById(id);
    }

    @PostMapping
    public Vehicle save(@RequestBody Vehicle vehicle) throws Exception {
        return service.save(vehicle);
    }

    @PutMapping("/{id}")
    public Vehicle update(@PathVariable("id") Integer id, @RequestBody Vehicle vehicle) throws Exception {
        return service.update(id, vehicle);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable("id") Integer id) throws Exception {
        service.deleteById(id);
    }
}