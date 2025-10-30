package com.backend_taller_mecanica.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class NotificationDTO {
    private Integer idNotification;

    @NotBlank
    private String message;

    @NotNull
    private Integer customerId;

    @NotNull
    private LocalDateTime date;
}