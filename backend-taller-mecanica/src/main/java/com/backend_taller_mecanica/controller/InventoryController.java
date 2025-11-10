package com.backend_taller_mecanica.controller;



import com.backend_taller_mecanica.model.Inventory;
import com.backend_taller_mecanica.service.IInventoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/inventory")
@RequiredArgsConstructor
public class InventoryController {

    private final IInventoryService service;

    @GetMapping
    public List<Inventory> findAll() throws Exception {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public Inventory findById(@PathVariable("id") Integer id) throws Exception {
        return service.findById(id);
    }

    @PostMapping
    public Inventory save(@RequestBody Inventory inventory) throws Exception {
        return service.save(inventory);
    }

    @PutMapping("/{id}")
    public Inventory update(@PathVariable("id") Integer id, @RequestBody Inventory inventory) throws Exception {
        return service.update(id, inventory);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable("id") Integer id) throws Exception {
        service.deleteById(id);
    }
}