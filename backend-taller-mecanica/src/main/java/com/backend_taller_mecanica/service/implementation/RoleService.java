package com.backend_taller_mecanica.service.implementation;

import com.backend_taller_mecanica.model.Role;
import com.backend_taller_mecanica.repository.IRoleRepository;
import com.backend_taller_mecanica.repository.IGenericRepository;
import com.backend_taller_mecanica.service.IRoleService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class RoleService extends GenericService<Role, Integer> implements IRoleService {

    private final IRoleRepository repo;

    @Override
    protected IGenericRepository<Role, Integer> getRepo() {
        return repo;
    }
}

