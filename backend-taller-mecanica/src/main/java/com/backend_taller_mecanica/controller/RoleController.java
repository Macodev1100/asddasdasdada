package com.backend_taller_mecanica.controller;



import com.backend_taller_mecanica.model.Role;
import com.backend_taller_mecanica.service.IRoleService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/roles")
@RequiredArgsConstructor
public class RoleController {

    private final IRoleService service;

    @GetMapping
    public List<Role> findAll() throws Exception {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public Role findById(@PathVariable("id") Integer id) throws Exception {
        return service.findById(id);
    }

    @PostMapping
    public Role save(@RequestBody Role role) throws Exception {
        return service.save(role);
    }

    @PutMapping("/{id}")
    public Role update(@PathVariable("id") Integer id, @RequestBody Role role) throws Exception {
        return service.update(id, role);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable("id") Integer id) throws Exception {
        service.deleteById(id);
    }
}