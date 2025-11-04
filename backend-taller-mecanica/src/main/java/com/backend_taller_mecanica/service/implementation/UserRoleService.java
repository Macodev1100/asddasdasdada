package com.backend_taller_mecanica.service.implementation;


import com.backend_taller_mecanica.model.UserRole;
import com.backend_taller_mecanica.repository.IUserRoleRepository;
import com.backend_taller_mecanica.repository.IGenericRepository;
import com.backend_taller_mecanica.service.IUserRoleService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserRoleService extends GenericService<UserRole, Integer> implements IUserRoleService {

    private final IUserRoleRepository repo;

    @Override
    protected IGenericRepository<UserRole, Integer> getRepo() {
        return repo;
    }
}
