package com.backend_taller_mecanica.service.implementation;


import com.backend_taller_mecanica.model.Permission;
import com.backend_taller_mecanica.repository.IPermissionRepository;
import com.backend_taller_mecanica.repository.IGenericRepository;
import com.backend_taller_mecanica.service.IPermissionService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class PermissionService extends GenericService<Permission, Integer> implements IPermissionService {

    private final IPermissionRepository repo;

    @Override
    protected IGenericRepository<Permission, Integer> getRepo() {
        return repo;
    }
}
