package com.backend_taller_mecanica.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;
import java.time.LocalDate;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
@EqualsAndHashCode(onlyExplicitlyIncluded = true)
public class Receipt {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @EqualsAndHashCode.Include
    private Integer idReceipt;

    @ManyToOne
    @JoinColumn(name = "id_invoice", nullable = false, foreignKey = @ForeignKey(name = "FK_RECEIPT_INVOICE"))
    private Invoice invoice;

    @ManyToOne
    @JoinColumn(name = "id_payment", nullable = false, foreignKey = @ForeignKey(name = "FK_RECEIPT_PAYMENT"))
    private Payment payment;

    @Column(nullable = false)
    private LocalDate date;
}