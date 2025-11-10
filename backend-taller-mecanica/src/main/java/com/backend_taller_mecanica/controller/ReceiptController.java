package com.backend_taller_mecanica.controller;


import com.backend_taller_mecanica.model.Receipt;
import com.backend_taller_mecanica.service.IReceiptService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/receipts")
@RequiredArgsConstructor
public class ReceiptController {

    private final IReceiptService service;

    @GetMapping
    public List<Receipt> findAll() throws Exception {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public Receipt findById(@PathVariable("id") Integer id) throws Exception {
        return service.findById(id);
    }

    @PostMapping
    public Receipt save(@RequestBody Receipt receipt) throws Exception {
        return service.save(receipt);
    }

    @PutMapping("/{id}")
    public Receipt update(@PathVariable("id") Integer id, @RequestBody Receipt receipt) throws Exception {
        return service.update(id, receipt);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable("id") Integer id) throws Exception {
        service.deleteById(id);
    }
}