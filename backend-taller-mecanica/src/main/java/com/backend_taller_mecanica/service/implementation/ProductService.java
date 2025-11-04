package com.backend_taller_mecanica.service.implementation;


import com.backend_taller_mecanica.model.Product;
import com.backend_taller_mecanica.repository.IProductRepository;
import com.backend_taller_mecanica.repository.IGenericRepository;
import com.backend_taller_mecanica.service.IProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ProductService extends GenericService<Product, Integer> implements IProductService {

    private final IProductRepository repo;

    @Override
    protected IGenericRepository<Product, Integer> getRepo() {
        return repo;
    }
}
