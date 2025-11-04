package com.backend_taller_mecanica.service.implementation;

import com.backend_taller_mecanica.model.Invoice;
import com.backend_taller_mecanica.repository.IInvoiceRepository;
import com.backend_taller_mecanica.repository.IGenericRepository;
import com.backend_taller_mecanica.service.IInvoiceService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class InvoiceService extends GenericService<Invoice, Integer> implements IInvoiceService {

    private final IInvoiceRepository repo;

    @Override
    protected IGenericRepository<Invoice, Integer> getRepo() {
        return repo;
    }
}