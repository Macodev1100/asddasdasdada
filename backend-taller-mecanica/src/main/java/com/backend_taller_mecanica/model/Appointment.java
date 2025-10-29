package com.backend_taller_mecanica.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
@EqualsAndHashCode(onlyExplicitlyIncluded = true)
public class Appointment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @EqualsAndHashCode.Include
    private Integer idAppointment;

    @ManyToOne
    @JoinColumn(name = "id_customer", nullable = false, foreignKey = @ForeignKey(name = "FK_APPOINTMENT_CUSTOMER"))
    private Customer customer;

    @ManyToOne
    @JoinColumn(name = "id_vehicle", nullable = false, foreignKey = @ForeignKey(name = "FK_APPOINTMENT_VEHICLE"))
    private Vehicle vehicle;

    @Column(nullable = false)
    private LocalDate date;

    @Column(nullable = false)
    private LocalTime time;

    @Column(length = 20, nullable = false)
    private String status; // Pendiente, Confirmada, En Proceso, Finalizada

    @ManyToOne
    @JoinColumn(name = "id_mechanic", foreignKey = @ForeignKey(name = "FK_APPOINTMENT_MECHANIC"))
    private Mechanic mechanic;

    @OneToMany(mappedBy = "appointment", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<AppointmentService> services;
}