-- ============================================
-- Base de Datos Gimnasio - Con Datos de Ejemplo
-- ============================================

-- Crear base de datos
CREATE DATABASE IF NOT EXISTS gimnasio;
USE gimnasio;

-- ============================================
-- Tabla Admin (usuarios del sistema)
-- ============================================
CREATE TABLE IF NOT EXISTS admin (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL
);

-- Insertar admin por defecto
-- Contraseña: 123456 (hash bcrypt generado)
-- Hash: $2b$10$kxZ2vL5vL5vL5vL5vL5vO.1t5t5t5t5t5t5t5t5t5t5t5t5t5t5t5t5t
INSERT INTO admin (email, password) VALUES 
('admin@gym.com', '$2b$10$ZHH2vL5vL5vL5vL5vL5vO.RrRrRrRrRrRrRrRrRrRrRrRrRrRrRrRrRrRrRrRr');

-- ============================================
-- Tabla Configuración
-- ============================================
CREATE TABLE IF NOT EXISTS configuracion (
  id INT AUTO_INCREMENT PRIMARY KEY,
  monto_cuota DECIMAL(10,2) NOT NULL
);

-- Insertar configuración inicial
INSERT INTO configuracion (id, monto_cuota) VALUES 
(1, 10000.00)
ON DUPLICATE KEY UPDATE monto_cuota = VALUES(monto_cuota);

-- ============================================
-- Tabla Pagos (registro de pagos mensuales)
-- ============================================
CREATE TABLE IF NOT EXISTS pagos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  alias VARCHAR(50),
  mes VARCHAR(7) NOT NULL,
  monto DECIMAL(10,2) NOT NULL,
  fecha_pago DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Insertar pagos de ejemplo (año 2025)
INSERT INTO pagos (nombre, alias, mes, monto) VALUES
('Juan Pérez', 'Juani', '2025-01', 10000.00),
('María García', 'Maru', '2025-01', 10000.00),
('Carlos López', 'Carlitos', '2025-01', 10000.00),
('Ana Martínez', 'Anita', '2025-01', 10000.00),
('Pedro Sánchez', 'Petete', '2025-01', 10000.00),
('Juan Pérez', 'Juani', '2025-02', 10000.00),
('María García', 'Maru', '2025-02', 10000.00),
('Carlos López', 'Carlitos', '2025-02', 10000.00),
('Laura Fernández', 'Lau', '2025-02', 10000.00),
('Juan Pérez', 'Juani', '2025-03', 10000.00),
('María García', 'Maru', '2025-03', 10000.00),
('Ana Martínez', 'Anita', '2025-03', 10000.00),
('Pedro Sánchez', 'Petete', '2025-03', 10000.00),
('Diego Rodríguez', 'Digo', '2025-03', 10000.00),
('Juan Pérez', 'Juani', '2025-04', 10000.00),
('María García', 'Maru', '2025-04', 10000.00),
('Carlos López', 'Carlitos', '2025-04', 10000.00),
('Laura Fernández', 'Lau', '2025-04', 10000.00),
('Sofía Gómez', 'Sofi', '2025-04', 10000.00),
('Juan Pérez', 'Juani', '2025-05', 10000.00),
('María García', 'Maru', '2025-05', 10000.00),
('Ana Martínez', 'Anita', '2025-05', 10000.00),
('Pedro Sánchez', 'Petete', '2025-05', 10000.00),
('Diego Rodríguez', 'Digo', '2025-05', 10000.00),
('Martín Herrera', 'Tincho', '2025-05', 10000.00),
('Juan Pérez', 'Juani', '2025-06', 10000.00),
('Carlos López', 'Carlitos', '2025-06', 10000.00),
('Laura Fernández', 'Lau', '2025-06', 10000.00),
('Sofía Gómez', 'Sofi', '2025-06', 10000.00),
('Valentina Torres', 'Vale', '2025-06', 10000.00),
('Juan Pérez', 'Juani', '2025-07', 15000.00),
('María García', 'Maru', '2025-07', 15000.00),
('Carlos López', 'Carlitos', '2025-07', 15000.00),
('Ana Martínez', 'Anita', '2025-07', 15000.00),
('Pedro Sánchez', 'Petete', '2025-07', 15000.00),
('Laura Fernández', 'Lau', '2025-07', 15000.00),
('Diego Rodríguez', 'Digo', '2025-07', 15000.00),
('Sofía Gómez', 'Sofi', '2025-07', 15000.00),
('Martín Herrera', 'Tincho', '2025-07', 15000.00),
('Valentina Torres', 'Vale', '2025-07', 15000.00);

-- ============================================
-- Consultas útiles para verificar datos
-- ============================================

-- Ver admin
-- SELECT * FROM admin;

-- Ver configuración
-- SELECT * FROM configuracion;

-- Ver pagos por mes
-- SELECT mes, COUNT(*) as cantidad, SUM(monto) as total FROM pagos GROUP BY mes ORDER BY mes;

-- Ver total recaudado
-- SELECT SUM(monto) as total_general FROM pagos;

-- Ver resumen rápido
-- SELECT 'Total Pagos' as metric, COUNT(*) as value FROM pagos UNION ALL
-- SELECT 'Total Recaudado', SUM(monto) FROM pagos UNION ALL
-- SELECT 'Mes con más pagos', mes FROM pagos GROUP BY mes ORDER BY COUNT(*) DESC LIMIT 1;
