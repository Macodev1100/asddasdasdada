package com.backend_taller_mecanica.service.implementation;

import com.backend_taller_mecanica.model.User;
import com.backend_taller_mecanica.repository.IUserRepository;
import com.backend_taller_mecanica.repository.IGenericRepository;
import com.backend_taller_mecanica.service.IUserService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserService extends GenericService<User, Integer> implements IUserService {

    private final IUserRepository repo;

    @Override
    protected IGenericRepository<User, Integer> getRepo() {
        return repo;
    }
}