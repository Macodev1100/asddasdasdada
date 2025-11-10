package com.backend_taller_mecanica.controller;



import com.backend_taller_mecanica.model.InvoiceItem;
import com.backend_taller_mecanica.service.IInvoiceItemService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/invoice-items")
@RequiredArgsConstructor
public class InvoiceItemController {

    private final IInvoiceItemService service;

    @GetMapping
    public List<InvoiceItem> findAll() throws Exception {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public InvoiceItem findById(@PathVariable("id") Integer id) throws Exception {
        return service.findById(id);
    }

    @PostMapping
    public InvoiceItem save(@RequestBody InvoiceItem invoiceItem) throws Exception {
        return service.save(invoiceItem);
    }

    @PutMapping("/{id}")
    public InvoiceItem update(@PathVariable("id") Integer id, @RequestBody InvoiceItem invoiceItem) throws Exception {
        return service.update(id, invoiceItem);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable("id") Integer id) throws Exception {
        service.deleteById(id);
    }
}