package com.backend_taller_mecanica.controller;



import com.backend_taller_mecanica.model.SaleItem;
import com.backend_taller_mecanica.service.ISaleItemService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/sale-items")
@RequiredArgsConstructor
public class SaleItemController {

    private final ISaleItemService service;

    @GetMapping
    public List<SaleItem> findAll() throws Exception {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public SaleItem findById(@PathVariable("id") Integer id) throws Exception {
        return service.findById(id);
    }

    @PostMapping
    public SaleItem save(@RequestBody SaleItem saleItem) throws Exception {
        return service.save(saleItem);
    }

    @PutMapping("/{id}")
    public SaleItem update(@PathVariable("id") Integer id, @RequestBody SaleItem saleItem) throws Exception {
        return service.update(id, saleItem);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable("id") Integer id) throws Exception {
        service.deleteById(id);
    }
}