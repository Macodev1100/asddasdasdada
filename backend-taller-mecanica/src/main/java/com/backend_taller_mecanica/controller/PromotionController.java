package com.backend_taller_mecanica.controller;


import com.backend_taller_mecanica.model.Promotion;
import com.backend_taller_mecanica.service.IPromotionService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/promotions")
@RequiredArgsConstructor
public class PromotionController {

    private final IPromotionService service;

    @GetMapping
    public List<Promotion> findAll() throws Exception {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public Promotion findById(@PathVariable("id") Integer id) throws Exception {
        return service.findById(id);
    }

    @PostMapping
    public Promotion save(@RequestBody Promotion promotion) throws Exception {
        return service.save(promotion);
    }

    @PutMapping("/{id}")
    public Promotion update(@PathVariable("id") Integer id, @RequestBody Promotion promotion) throws Exception {
        return service.update(id, promotion);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable("id") Integer id) throws Exception {
        service.deleteById(id);
    }
}