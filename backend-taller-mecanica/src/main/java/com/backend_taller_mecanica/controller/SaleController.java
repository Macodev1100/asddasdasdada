package com.backend_taller_mecanica.controller;



import com.backend_taller_mecanica.model.Sale;
import com.backend_taller_mecanica.service.ISaleService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/sales")
@RequiredArgsConstructor
public class SaleController {

    private final ISaleService service;

    @GetMapping
    public List<Sale> findAll() throws Exception {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public Sale findById(@PathVariable("id") Integer id) throws Exception {
        return service.findById(id);
    }

    @PostMapping
    public Sale save(@RequestBody Sale sale) throws Exception {
        return service.save(sale);
    }

    @PutMapping("/{id}")
    public Sale update(@PathVariable("id") Integer id, @RequestBody Sale sale) throws Exception {
        return service.update(id, sale);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable("id") Integer id) throws Exception {
        service.deleteById(id);
    }
}