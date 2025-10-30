package com.backend_taller_mecanica.dto;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class InvoiceItemDTO {
    private Integer idInvoiceItem;

    private Integer productId;

    @NotNull
    private Integer quantity;

    @NotNull
    private BigDecimal price;
}