package com.backend_taller_mecanica.controller;


import com.backend_taller_mecanica.model.Payment;
import com.backend_taller_mecanica.service.IPaymentService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/payments")
@RequiredArgsConstructor
public class PaymentController {

    private final IPaymentService service;

    @GetMapping
    public List<Payment> findAll() throws Exception {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public Payment findById(@PathVariable("id") Integer id) throws Exception {
        return service.findById(id);
    }

    @PostMapping
    public Payment save(@RequestBody Payment payment) throws Exception {
        return service.save(payment);
    }

    @PutMapping("/{id}")
    public Payment update(@PathVariable("id") Integer id, @RequestBody Payment payment) throws Exception {
        return service.update(id, payment);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable("id") Integer id) throws Exception {
        service.deleteById(id);
    }
}