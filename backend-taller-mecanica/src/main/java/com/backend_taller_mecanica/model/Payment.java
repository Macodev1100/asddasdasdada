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
public class Payment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @EqualsAndHashCode.Include
    private Integer idPayment;

    @ManyToOne
    @JoinColumn(name = "id_sale", nullable = false, foreignKey = @ForeignKey(name = "FK_PAYMENT_SALE"))
    private Sale sale;

    @Column(length = 50, nullable = false)
    private String method; // Efectivo, Tarjeta, Transferencia

    @Column(length = 20, nullable = false)
    private String status; // Pagado, Pendiente
}