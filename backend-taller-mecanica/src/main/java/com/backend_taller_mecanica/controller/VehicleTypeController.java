package com.backend_taller_mecanica.controller;


import com.backend_taller_mecanica.model.VehicleType;
import com.backend_taller_mecanica.service.IVehicleTypeService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/vehicle-types")
@RequiredArgsConstructor
public class VehicleTypeController {

    private final IVehicleTypeService service;

    @GetMapping
    public List<VehicleType> findAll() throws Exception {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public VehicleType findById(@PathVariable("id") Integer id) throws Exception {
        return service.findById(id);
    }

    @PostMapping
    public VehicleType save(@RequestBody VehicleType vehicleType) throws Exception {
        return service.save(vehicleType);
    }

    @PutMapping("/{id}")
    public VehicleType update(@PathVariable("id") Integer id, @RequestBody VehicleType vehicleType) throws Exception {
        return service.update(id, vehicleType);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable("id") Integer id) throws Exception {
        service.deleteById(id);
    }
}