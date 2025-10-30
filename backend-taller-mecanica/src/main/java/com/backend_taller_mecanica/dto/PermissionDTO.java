package com.backend_taller_mecanica.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class PermissionDTO {
    private Integer idPermission;

    @NotBlank
    private String name;

    private Integer roleId;
}