package com.backend_taller_mecanica.controller;



import com.backend_taller_mecanica.model.ErrorLog;
import com.backend_taller_mecanica.service.IErrorLogService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/error-logs")
@RequiredArgsConstructor
public class ErrorLogController {

    private final IErrorLogService service;

    @GetMapping
    public List<ErrorLog> findAll() throws Exception {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public ErrorLog findById(@PathVariable("id") Integer id) throws Exception {
        return service.findById(id);
    }

    @PostMapping
    public ErrorLog save(@RequestBody ErrorLog errorLog) throws Exception {
        return service.save(errorLog);
    }

    @PutMapping("/{id}")
    public ErrorLog update(@PathVariable("id") Integer id, @RequestBody ErrorLog errorLog) throws Exception {
        return service.update(id, errorLog);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable("id") Integer id) throws Exception {
        service.deleteById(id);
    }
}
