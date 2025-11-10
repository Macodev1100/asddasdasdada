package com.backend_taller_mecanica.controller;



import com.backend_taller_mecanica.model.Coupon;
import com.backend_taller_mecanica.service.ICouponService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/coupons")
@RequiredArgsConstructor
public class CouponController {

    private final ICouponService service;

    @GetMapping
    public List<Coupon> findAll() throws Exception {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public Coupon findById(@PathVariable("id") Integer id) throws Exception {
        return service.findById(id);
    }

    @PostMapping
    public Coupon save(@RequestBody Coupon coupon) throws Exception {
        return service.save(coupon);
    }

    @PutMapping("/{id}")
    public Coupon update(@PathVariable("id") Integer id, @RequestBody Coupon coupon) throws Exception {
        return service.update(id, coupon);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable("id") Integer id) throws Exception {
        service.deleteById(id);
    }
}