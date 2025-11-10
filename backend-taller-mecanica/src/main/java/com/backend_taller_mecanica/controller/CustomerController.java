package com.backend_taller_mecanica.controller;



import com.backend_taller_mecanica.model.Customer;
import com.backend_taller_mecanica.service.ICustomerService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/customers")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class CustomerController {

    private final ICustomerService service;

    @GetMapping
    public List<Customer> findAll() throws Exception {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public Customer findById(@PathVariable("id") Integer id) throws Exception {
        return service.findById(id);
    }

    @PostMapping
    public Customer save(@RequestBody Customer customer) throws Exception {
        return service.save(customer);
    }

    @PutMapping("/{id}")
    public Customer update(@PathVariable("id") Integer id, @RequestBody Customer customer) throws Exception {
        return service.update(id, customer);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable("id") Integer id) throws Exception {
        service.deleteById(id);
    }
}