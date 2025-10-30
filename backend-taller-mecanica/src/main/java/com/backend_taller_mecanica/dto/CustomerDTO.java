package com.backend_taller_mecanica.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class CustomerDTO {
    private Integer idCustomer;

    @NotBlank
    private String name;

    private String email;

    private String phone;

    private String address;

    private List<Integer> vehicleIds;
}