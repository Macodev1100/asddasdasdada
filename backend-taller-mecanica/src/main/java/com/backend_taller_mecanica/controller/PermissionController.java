package com.backend_taller_mecanica.controller;



import com.backend_taller_mecanica.model.Permission;
import com.backend_taller_mecanica.service.IPermissionService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/permissions")
@RequiredArgsConstructor
public class PermissionController {

    private final IPermissionService service;

    @GetMapping
    public List<Permission> findAll() throws Exception {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public Permission findById(@PathVariable("id") Integer id) throws Exception {
        return service.findById(id);
    }

    @PostMapping
    public Permission save(@RequestBody Permission permission) throws Exception {
        return service.save(permission);
    }

    @PutMapping("/{id}")
    public Permission update(@PathVariable("id") Integer id, @RequestBody Permission permission) throws Exception {
        return service.update(id, permission);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable("id") Integer id) throws Exception {
        service.deleteById(id);
    }
}
