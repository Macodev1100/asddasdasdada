package com.backend_taller_mecanica.dto;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class InventoryDTO {
    private Integer idInventory;

    @NotNull
    private Integer productId;

    @NotNull
    private Integer quantity;
}