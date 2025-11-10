package com.backend_taller_mecanica.controller;



import com.backend_taller_mecanica.model.Invoice;
import com.backend_taller_mecanica.service.IInvoiceService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/invoices")
@RequiredArgsConstructor
public class InvoiceController {

    private final IInvoiceService service;

    @GetMapping
    public List<Invoice> findAll() throws Exception {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public Invoice findById(@PathVariable("id") Integer id) throws Exception {
        return service.findById(id);
    }

    @PostMapping
    public Invoice save(@RequestBody Invoice invoice) throws Exception {
        return service.save(invoice);
    }

    @PutMapping("/{id}")
    public Invoice update(@PathVariable("id") Integer id, @RequestBody Invoice invoice) throws Exception {
        return service.update(id, invoice);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable("id") Integer id) throws Exception {
        service.deleteById(id);
    }
}