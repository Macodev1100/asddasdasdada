-- Script de inicialización para la base de datos del Taller Mecánico
-- Ejecutar en MySQL antes de levantar la aplicación

-- Crear la base de datos si no existe
CREATE DATABASE IF NOT EXISTS Backend_Taller;

-- Usar la base de datos
USE Backend_Taller;

-- Datos de ejemplo para ServiceType
INSERT IGNORE INTO service_type (id_service_type, name) VALUES
(1, 'Mantenimiento Preventivo'),
(2, 'Reparación de Motor'),
(3, 'Sistema de Frenos'),
(4, 'Sistema Eléctrico'),
(5, 'Transmisión'),
(6, 'Suspensión'),
(7, 'Aires Acondicionado'),
(8, 'Diagnóstico Computarizado');

-- Datos de ejemplo para VehicleType
INSERT IGNORE INTO vehicle_type (id_vehicle_type, name) VALUES
(1, 'Sedán'),
(2, 'Hatchback'),
(3, 'SUV'),
(4, 'Pickup'),
(5, 'Motocicleta'),
(6, 'Camión'),
(7, 'Convertible'),
(8, 'Station Wagon');

-- Datos de ejemplo para Category (para productos)
INSERT IGNORE INTO category (id_category, name) VALUES
(1, 'Aceites y Lubricantes'),
(2, 'Filtros'),
(3, 'Frenos'),
(4, 'Motor'),
(5, 'Transmisión'),
(6, 'Eléctrico'),
(7, 'Carrocería'),
(8, 'Herramientas');

-- Datos de ejemplo para Mechanic
INSERT IGNORE INTO mechanic (id_mechanic, name, email, phone) VALUES
(1, 'Carlos Rodríguez', 'carlos.rodriguez@taller.com', '+593-99-123-4567'),
(2, 'María García', 'maria.garcia@taller.com', '+593-99-234-5678'),
(3, 'Luis Fernández', 'luis.fernandez@taller.com', '+593-99-345-6789'),
(4, 'Ana Martínez', 'ana.martinez@taller.com', '+593-99-456-7890');

-- Datos de ejemplo para Supplier
INSERT IGNORE INTO supplier (id_supplier, name, email, phone, address) VALUES
(1, 'AutoPartes Ecuador', 'ventas@autopartes.ec', '+593-2-234-5678', 'Av. 6 de Diciembre N23-45'),
(2, 'Repuestos Andinos', 'info@repuestosandinos.com', '+593-4-345-6789', 'Malecón 2000, Local 15'),
(3, 'Distribuidora Motor', 'contacto@distrimotor.ec', '+593-7-456-7890', 'Av. de las Américas 123');

COMMIT;