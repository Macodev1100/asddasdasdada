package com.backend_taller_mecanica.service.implementation;

import com.backend_taller_mecanica.model.Coupon;
import com.backend_taller_mecanica.repository.ICouponRepository;
import com.backend_taller_mecanica.repository.IGenericRepository;
import com.backend_taller_mecanica.service.ICouponService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class CouponService extends GenericService<Coupon, Integer> implements ICouponService {

    private final ICouponRepository repo;

    @Override
    protected IGenericRepository<Coupon, Integer> getRepo() {
        return repo;
    }
}
