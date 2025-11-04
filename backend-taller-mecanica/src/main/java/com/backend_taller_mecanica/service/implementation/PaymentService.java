package com.backend_taller_mecanica.service.implementation;


import com.backend_taller_mecanica.model.Payment;
import com.backend_taller_mecanica.repository.IPaymentRepository;
import com.backend_taller_mecanica.repository.IGenericRepository;
import com.backend_taller_mecanica.service.IPaymentService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class PaymentService extends GenericService<Payment, Integer> implements IPaymentService {

    private final IPaymentRepository repo;

    @Override
    protected IGenericRepository<Payment, Integer> getRepo() {
        return repo;
    }
}
