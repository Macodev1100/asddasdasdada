package com.backend_taller_mecanica.dto;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SaleDTO {
    private Integer idSale;

    @NotNull
    private Integer customerId;

    @NotNull
    private BigDecimal total;

    @NotNull
    private LocalDateTime date;

    private List<SaleItemDTO> saleItems;
}