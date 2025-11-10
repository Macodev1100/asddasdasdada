package com.backend_taller_mecanica.controller;



import com.backend_taller_mecanica.model.Notification;
import com.backend_taller_mecanica.service.INotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/notifications")
@RequiredArgsConstructor
public class NotificationController {

    private final INotificationService service;

    @GetMapping
    public List<Notification> findAll() throws Exception {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public Notification findById(@PathVariable("id") Integer id) throws Exception {
        return service.findById(id);
    }

    @PostMapping
    public Notification save(@RequestBody Notification notification) throws Exception {
        return service.save(notification);
    }

    @PutMapping("/{id}")
    public Notification update(@PathVariable("id") Integer id, @RequestBody Notification notification) throws Exception {
        return service.update(id, notification);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable("id") Integer id) throws Exception {
        service.deleteById(id);
    }
}
