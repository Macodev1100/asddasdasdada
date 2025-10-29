package com.backend_taller_mecanica.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
@EqualsAndHashCode(onlyExplicitlyIncluded = true)
public class InvoiceItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @EqualsAndHashCode.Include
    private Integer idInvoiceItem;

    @ManyToOne
    @JoinColumn(name = "id_invoice", nullable = false, foreignKey = @ForeignKey(name = "FK_INVOICEITEM_INVOICE"))
    private Invoice invoice;

    @ManyToOne
    @JoinColumn(name = "id_product", foreignKey = @ForeignKey(name = "FK_INVOICEITEM_PRODUCT"))
    private Product product;

    @Column(nullable = false)
    private Integer quantity;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal price;
}
