package com.backend_taller_mecanica.service.implementation;

import com.backend_taller_mecanica.model.Notification;
import com.backend_taller_mecanica.repository.INotificationRepository;
import com.backend_taller_mecanica.repository.IGenericRepository;
import com.backend_taller_mecanica.service.INotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class NotificationService extends GenericService<Notification, Integer> implements INotificationService {

    private final INotificationRepository repo;

    @Override
    protected IGenericRepository<Notification, Integer> getRepo() {
        return repo;
    }
}
