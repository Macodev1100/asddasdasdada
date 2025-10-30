package com.backend_taller_mecanica.dto;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AppointmentServiceDTO {
    private Integer idAppointmentService;

    @NotNull
    private Integer appointmentId;

    @NotNull
    private Integer serviceId;
}