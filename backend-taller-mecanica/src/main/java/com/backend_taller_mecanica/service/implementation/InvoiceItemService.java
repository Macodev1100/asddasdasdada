package com.backend_taller_mecanica.service.implementation;

import com.backend_taller_mecanica.model.InvoiceItem;
import com.backend_taller_mecanica.repository.IInvoiceItemRepository;
import com.backend_taller_mecanica.repository.IGenericRepository;
import com.backend_taller_mecanica.service.IInvoiceItemService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class InvoiceItemService extends GenericService<InvoiceItem, Integer> implements IInvoiceItemService {

    private final IInvoiceItemRepository repo;

    @Override
    protected IGenericRepository<InvoiceItem, Integer> getRepo() {
        return repo;
    }
}