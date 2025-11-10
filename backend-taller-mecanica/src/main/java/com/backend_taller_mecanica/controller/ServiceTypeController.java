package com.backend_taller_mecanica.controller;


import com.backend_taller_mecanica.model.ServiceType;
import com.backend_taller_mecanica.service.IServiceTypeService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/service-types")
@RequiredArgsConstructor
public class ServiceTypeController {

    private final IServiceTypeService service;

    @GetMapping
    public List<ServiceType> findAll() throws Exception {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public ServiceType findById(@PathVariable("id") Integer id) throws Exception {
        return service.findById(id);
    }

    @PostMapping
    public ServiceType save(@RequestBody ServiceType serviceType) throws Exception {
        return service.save(serviceType);
    }

    @PutMapping("/{id}")
    public ServiceType update(@PathVariable("id") Integer id, @RequestBody ServiceType serviceType) throws Exception {
        return service.update(id, serviceType);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable("id") Integer id) throws Exception {
        service.deleteById(id);
    }
}