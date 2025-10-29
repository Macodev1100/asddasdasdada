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
public class Vehicle {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @EqualsAndHashCode.Include
    private Integer idVehicle;

    @Column(length = 20, nullable = false, unique = true)
    private String licensePlate;

    @Column(length = 50, nullable = false)
    private String brand;

    @Column(length = 50, nullable = false)
    private String model;

    @Column(nullable = false)
    private Integer year;

    @ManyToOne
    @JoinColumn(name = "id_vehicle_type", nullable = false, foreignKey = @ForeignKey(name = "FK_VEHICLE_TYPE"))
    private VehicleType type;

    @ManyToOne
    @JoinColumn(name = "id_customer", nullable = false, foreignKey = @ForeignKey(name = "FK_VEHICLE_CUSTOMER"))
    private Customer customer;
}