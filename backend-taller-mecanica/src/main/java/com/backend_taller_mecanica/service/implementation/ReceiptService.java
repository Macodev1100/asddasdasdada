package com.backend_taller_mecanica.service.implementation;

import com.backend_taller_mecanica.model.Receipt;
import com.backend_taller_mecanica.repository.IReceiptRepository;
import com.backend_taller_mecanica.repository.IGenericRepository;
import com.backend_taller_mecanica.service.IReceiptService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ReceiptService extends GenericService<Receipt, Integer> implements IReceiptService {

    private final IReceiptRepository repo;

    @Override
    protected IGenericRepository<Receipt, Integer> getRepo() {
        return repo;
    }
}
