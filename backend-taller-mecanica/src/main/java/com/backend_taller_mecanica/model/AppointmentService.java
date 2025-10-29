package com.backend_taller_mecanica.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
@EqualsAndHashCode(onlyExplicitlyIncluded = true)
public class AppointmentService {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @EqualsAndHashCode.Include
    private Integer idAppointmentService;

    @ManyToOne
    @JoinColumn(name = "id_appointment", nullable = false, foreignKey = @ForeignKey(name = "FK_APPOINTMENTSERVICE_APPOINTMENT"))
    private Appointment appointment;

    @ManyToOne
    @JoinColumn(name = "id_service", nullable = false, foreignKey = @ForeignKey(name = "FK_APPOINTMENTSERVICE_SERVICE"))
    private Service service;
}
