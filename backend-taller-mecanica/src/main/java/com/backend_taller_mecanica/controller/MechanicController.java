package com.backend_taller_mecanica.controller;


import com.backend_taller_mecanica.model.Mechanic;
import com.backend_taller_mecanica.service.IMechanicService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/mechanics")
@RequiredArgsConstructor
public class MechanicController {

    private final IMechanicService service;

    @GetMapping
    public List<Mechanic> findAll() throws Exception {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public Mechanic findById(@PathVariable("id") Integer id) throws Exception {
        return service.findById(id);
    }

    @PostMapping
    public Mechanic save(@RequestBody Mechanic mechanic) throws Exception {
        return service.save(mechanic);
    }

    @PutMapping("/{id}")
    public Mechanic update(@PathVariable("id") Integer id, @RequestBody Mechanic mechanic) throws Exception {
        return service.update(id, mechanic);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable("id") Integer id) throws Exception {
        service.deleteById(id);
    }
}