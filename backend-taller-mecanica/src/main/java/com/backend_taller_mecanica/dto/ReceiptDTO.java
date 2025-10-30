package com.backend_taller_mecanica.dto;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ReceiptDTO {
    private Integer idReceipt;

    @NotNull
    private Integer invoiceId;

    @NotNull
    private Integer paymentId;

    @NotNull
    private LocalDate date;
}