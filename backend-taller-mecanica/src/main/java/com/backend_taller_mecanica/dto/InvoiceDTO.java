package com.backend_taller_mecanica.dto;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class InvoiceDTO {
    private Integer idInvoice;

    private Integer saleId;

    @NotNull
    private BigDecimal total;

    @NotNull
    private LocalDate date;

    private List<InvoiceItemDTO> invoiceItems;
}