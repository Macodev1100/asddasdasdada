package com.backend_taller_mecanica.controller;



import com.backend_taller_mecanica.model.Service;
import com.backend_taller_mecanica.service.IServiceService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/services")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class ServiceController {

    private final IServiceService service;

    @GetMapping
    public List<Service> findAll() throws Exception {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public Service findById(@PathVariable("id") Integer id) throws Exception {
        return service.findById(id);
    }

    @PostMapping
    public Service save(@RequestBody Service serviceObj) throws Exception {
        return service.save(serviceObj);
    }

    @PutMapping("/{id}")
    public Service update(@PathVariable("id") Integer id, @RequestBody Service serviceObj) throws Exception {
        return service.update(id, serviceObj);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable("id") Integer id) throws Exception {
        service.deleteById(id);
    }
}
