package com.backend_taller_mecanica.service.implementation;


import com.backend_taller_mecanica.model.ErrorLog;
import com.backend_taller_mecanica.repository.IErrorLogRepository;
import com.backend_taller_mecanica.repository.IGenericRepository;
import com.backend_taller_mecanica.service.IErrorLogService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ErrorLogService extends GenericService<ErrorLog, Integer> implements IErrorLogService {

    private final IErrorLogRepository repo;

    @Override
    protected IGenericRepository<ErrorLog, Integer> getRepo() {
        return repo;
    }
}
