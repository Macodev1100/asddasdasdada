package com.backend_taller_mecanica.controller;


import com.backend_taller_mecanica.model.AuditLog;
import com.backend_taller_mecanica.service.IAuditLogService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/audit-logs")
@RequiredArgsConstructor
public class AuditLogController {

    private final IAuditLogService service;

    @GetMapping
    public List<AuditLog> findAll() throws Exception {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public AuditLog findById(@PathVariable("id") Integer id) throws Exception {
        return service.findById(id);
    }

    @PostMapping
    public AuditLog save(@RequestBody AuditLog auditLog) throws Exception {
        return service.save(auditLog);
    }

    @PutMapping("/{id}")
    public AuditLog update(@PathVariable("id") Integer id, @RequestBody AuditLog auditLog) throws Exception {
        return service.update(id, auditLog);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable("id") Integer id) throws Exception {
        service.deleteById(id);
    }
}
