package com.backend_taller_mecanica.controller;


import com.backend_taller_mecanica.model.UserRole;
import com.backend_taller_mecanica.service.IUserRoleService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/user-roles")
@RequiredArgsConstructor
public class UserRoleController {

    private final IUserRoleService service;

    @GetMapping
    public List<UserRole> findAll() throws Exception {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public UserRole findById(@PathVariable("id") Integer id) throws Exception {
        return service.findById(id);
    }

    @PostMapping
    public UserRole save(@RequestBody UserRole userRole) throws Exception {
        return service.save(userRole);
    }

    @PutMapping("/{id}")
    public UserRole update(@PathVariable("id") Integer id, @RequestBody UserRole userRole) throws Exception {
        return service.update(id, userRole);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable("id") Integer id) throws Exception {
        service.deleteById(id);
    }
}