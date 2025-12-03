-- Categorias
INSERT INTO categorias (nombre, descripcion, activa)
VALUES ('Herramientas Manuales', 'Productos basicos para uso diario', true)
ON DUPLICATE KEY UPDATE nombre = VALUES(nombre), descripcion = VALUES(descripcion), activa = VALUES(activa);

INSERT INTO categorias (nombre, descripcion, activa)
VALUES ('Electricidad', 'Componentes y accesorios electricos', true)
ON DUPLICATE KEY UPDATE nombre = VALUES(nombre), descripcion = VALUES(descripcion), activa = VALUES(activa);

INSERT INTO categorias (nombre, descripcion, activa)
VALUES ('Construccion', 'Materiales para obra gruesa', true)
ON DUPLICATE KEY UPDATE nombre = VALUES(nombre), descripcion = VALUES(descripcion), activa = VALUES(activa);

-- Productos
INSERT INTO productos (sku, nombre, descripcion, precio, stock_actual, stock_minimo, categoria_id, activo)
SELECT 'HERR-001', 'Martillo de acero', 'Martillo de carpintero 16oz', 7200.00, 25, 5, c.id, true
FROM categorias c WHERE c.nombre = 'Herramientas Manuales'
ON DUPLICATE KEY UPDATE sku = VALUES(sku), nombre = VALUES(nombre), descripcion = VALUES(descripcion),
    precio = VALUES(precio), stock_actual = VALUES(stock_actual), stock_minimo = VALUES(stock_minimo),
    categoria_id = VALUES(categoria_id), activo = VALUES(activo);

INSERT INTO productos (sku, nombre, descripcion, precio, stock_actual, stock_minimo, categoria_id, activo)
SELECT 'ELEC-001', 'Taladro electrico', 'Taladro 1/2\" 750W', 45900.00, 10, 2, c.id, true
FROM categorias c WHERE c.nombre = 'Electricidad'
ON DUPLICATE KEY UPDATE sku = VALUES(sku), nombre = VALUES(nombre), descripcion = VALUES(descripcion),
    precio = VALUES(precio), stock_actual = VALUES(stock_actual), stock_minimo = VALUES(stock_minimo),
    categoria_id = VALUES(categoria_id), activo = VALUES(activo);

INSERT INTO productos (sku, nombre, descripcion, precio, stock_actual, stock_minimo, categoria_id, activo)
SELECT 'CONS-001', 'Bolsa de cemento', 'Saco 50kg tipo UG', 8700.00, 40, 15, c.id, true
FROM categorias c WHERE c.nombre = 'Construccion'
ON DUPLICATE KEY UPDATE sku = VALUES(sku), nombre = VALUES(nombre), descripcion = VALUES(descripcion),
    precio = VALUES(precio), stock_actual = VALUES(stock_actual), stock_minimo = VALUES(stock_minimo),
    categoria_id = VALUES(categoria_id), activo = VALUES(activo);

-- Usuarios (passwords bcrypt de 'admin123' y 'oper123')
INSERT INTO usuarios (username, password_hash, rol, activo)
VALUES ('admin', '$2a$10$0xLkuHn5RNRXSbSsnGkgQOKi5uoD1Oa7aqI9m/IbSWZut8oDvxmY6', 'ADMIN', true)
ON DUPLICATE KEY UPDATE password_hash = VALUES(password_hash), rol = VALUES(rol), activo = VALUES(activo);

INSERT INTO usuarios (username, password_hash, rol, activo)
VALUES ('operador', '$2a$10$hEAYyjlvKZt2Spnpt95GcOyxPB5r07Sg4S.O9otF6CJk9BI2z4TT2', 'OPERADOR', true)
ON DUPLICATE KEY UPDATE password_hash = VALUES(password_hash), rol = VALUES(rol), activo = VALUES(activo);
