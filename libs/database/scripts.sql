CREATE DATABASE IF NOT EXISTS shopping_db;
USE shopping_db;

CREATE TABLE IF NOT EXISTS productos (
    id_producto INT AUTO_INCREMENT PRIMARY KEY,
    nombre_producto VARCHAR(150) NOT NULL,
    nro_lote VARCHAR(50) NOT NULL,
    fec_registro DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    costo DECIMAL(10,2) NOT NULL,
    precio_venta DECIMAL(10,2) NOT NULL
);

CREATE TABLE IF NOT EXISTS compra_cab (
    id_compra_cab INT AUTO_INCREMENT PRIMARY KEY,
    fec_registro DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    subtotal DECIMAL(10,2) NOT NULL,
    igv DECIMAL(10,2) NOT NULL,
    total DECIMAL(10,2) NOT NULL
);

CREATE TABLE IF NOT EXISTS compra_det (
    id_compra_det INT AUTO_INCREMENT PRIMARY KEY,
    id_compra_cab INT NOT NULL,
    id_producto INT NOT NULL,
    cantidad INT NOT NULL,
    precio DECIMAL(10,2) NOT NULL,
    subtotal DECIMAL(10,2) NOT NULL,
    igv DECIMAL(10,2) NOT NULL,
    total DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (id_compra_cab) REFERENCES compra_cab(id_compra_cab),
    FOREIGN KEY (id_producto) REFERENCES productos(id_producto)
);

CREATE TABLE IF NOT EXISTS venta_cab (
    id_venta_cab INT AUTO_INCREMENT PRIMARY KEY,
    fec_registro DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    subtotal DECIMAL(10,2) NOT NULL,
    igv DECIMAL(10,2) NOT NULL,
    total DECIMAL(10,2) NOT NULL
);

CREATE TABLE IF NOT EXISTS venta_det (
    id_venta_det INT AUTO_INCREMENT PRIMARY KEY,
    id_venta_cab INT NOT NULL,
    id_producto INT NOT NULL,
    cantidad INT NOT NULL,
    precio DECIMAL(10,2) NOT NULL,
    subtotal DECIMAL(10,2) NOT NULL,
    igv DECIMAL(10,2) NOT NULL,
    total DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (id_venta_cab) REFERENCES venta_cab(id_venta_cab),
    FOREIGN KEY (id_producto) REFERENCES productos(id_producto)
);

CREATE TABLE IF NOT EXISTS movimiento_cab (
    id_movimiento_cab INT AUTO_INCREMENT PRIMARY KEY,
    fec_registro DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    id_tipo_movimiento INT NOT NULL,
    id_documento_origen INT NOT NULL
);

CREATE TABLE IF NOT EXISTS movimiento_det (
    id_movimiento_det INT AUTO_INCREMENT PRIMARY KEY,
    id_movimiento_cab INT NOT NULL,
    id_producto INT NOT NULL,
    cantidad INT NOT NULL,
    FOREIGN KEY (id_movimiento_cab) REFERENCES movimiento_cab(id_movimiento_cab),
    FOREIGN KEY (id_producto) REFERENCES productos(id_producto)
);

-- INSERTAR PRODUCTO
INSERT INTO productos(nombre_producto, nro_lote, costo, precio_venta)
VALUES ('Laptop Lenovo', 'LT-001', 1800.00, 2500.00);

-- LISTAR PRODUCTOS
SELECT * FROM productos;

-- ACTUALIZAR PRODUCTO
UPDATE productos
SET nombre_producto = 'Laptop Lenovo Ideapad',
    costo = 1900.00,
    precio_venta = 2700.00
WHERE id_producto = 1;

-- ELIMINAR PRODUCTO
DELETE FROM productos WHERE id_producto = 1;

-- LISTAR COMPRAS
SELECT 
    c.id_compra_cab,
    c.fec_registro,
    c.subtotal,
    c.igv,
    c.total,
    d.id_compra_det,
    d.id_producto,
    d.cantidad,
    d.precio
FROM compra_cab c
INNER JOIN compra_det d ON c.id_compra_cab = d.id_compra_cab;

-- LISTAR VENTAS
SELECT 
    v.id_venta_cab,
    v.fec_registro,
    v.subtotal,
    v.igv,
    v.total,
    d.id_venta_det,
    d.id_producto,
    d.cantidad,
    d.precio
FROM venta_cab v
INNER JOIN venta_det d ON v.id_venta_cab = d.id_venta_cab;

-- LISTAR KARDEX
SELECT 
    p.id_producto,
    p.nombre_producto,
    mc.fec_registro,
    CASE 
        WHEN mc.id_tipo_movimiento = 1 THEN 'ENTRADA'
        WHEN mc.id_tipo_movimiento = 2 THEN 'SALIDA'
    END AS tipo_movimiento,
    md.cantidad,
    mc.id_documento_origen
FROM movimiento_cab mc
INNER JOIN movimiento_det md ON mc.id_movimiento_cab = md.id_movimiento_cab
INNER JOIN productos p ON md.id_producto = p.id_producto
ORDER BY mc.fec_registro DESC;