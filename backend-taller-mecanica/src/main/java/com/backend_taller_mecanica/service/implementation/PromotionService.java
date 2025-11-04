package com.backend_taller_mecanica.service.implementation;


import com.backend_taller_mecanica.model.Promotion;
import com.backend_taller_mecanica.repository.IPromotionRepository;
import com.backend_taller_mecanica.repository.IGenericRepository;
import com.backend_taller_mecanica.service.IPromotionService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class PromotionService extends GenericService<Promotion, Integer> implements IPromotionService {

    private final IPromotionRepository repo;

    @Override
    protected IGenericRepository<Promotion, Integer> getRepo() {
        return repo;
    }
}
