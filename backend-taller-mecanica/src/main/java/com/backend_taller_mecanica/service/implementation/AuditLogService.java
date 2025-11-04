package com.backend_taller_mecanica.service.implementation;


import com.backend_taller_mecanica.model.AuditLog;
import com.backend_taller_mecanica.repository.IAuditLogRepository;
import com.backend_taller_mecanica.repository.IGenericRepository;
import com.backend_taller_mecanica.service.IAuditLogService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuditLogService extends GenericService<AuditLog, Integer> implements IAuditLogService {

    private final IAuditLogRepository repo;

    @Override
    protected IGenericRepository<AuditLog, Integer> getRepo() {
        return repo;
    }
}