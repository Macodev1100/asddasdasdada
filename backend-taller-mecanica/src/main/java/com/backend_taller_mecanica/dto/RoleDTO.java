package com.backend_taller_mecanica.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class RoleDTO {
    private Integer idRole;

    @NotBlank
    private String name;

    private List<Integer> permissionIds;
}