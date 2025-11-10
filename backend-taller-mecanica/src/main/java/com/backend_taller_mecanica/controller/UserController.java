package com.backend_taller_mecanica.controller;

import com.backend_taller_mecanica.model.User;
import com.backend_taller_mecanica.service.IUserService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/users")
@RequiredArgsConstructor
public class UserController {

    private final IUserService service;

    @GetMapping
    public List<User> findAll() throws Exception {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public User findById(@PathVariable("id") Integer id) throws Exception {
        return service.findById(id);
    }

    @PostMapping
    public User save(@RequestBody User user) throws Exception {
        return service.save(user);
    }

    @PutMapping("/{id}")
    public User update(@PathVariable("id") Integer id, @RequestBody User user) throws Exception {
        return service.update(id, user);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable("id") Integer id) throws Exception {
        service.deleteById(id);
    }
}