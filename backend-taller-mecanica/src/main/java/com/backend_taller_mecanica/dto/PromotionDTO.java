package com.backend_taller_mecanica.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class PromotionDTO {
    private Integer idPromotion;

    @NotBlank
    private String name;

    @NotNull
    private BigDecimal discount;

    @NotNull
    private LocalDate startDate;

    @NotNull
    private LocalDate endDate;
}