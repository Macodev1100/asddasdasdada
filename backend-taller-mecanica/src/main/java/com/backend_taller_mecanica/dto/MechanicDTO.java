package com.backend_taller_mecanica.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class MechanicDTO {
    private Integer idMechanic;

    @NotBlank
    private String name;

    private String email;

    private String phone;
}