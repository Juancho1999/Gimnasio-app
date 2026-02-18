CREATE DATABASE IF NOT EXISTS gimnasio;
USE gimnasio;

-- Admin para login
CREATE TABLE admin (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(100) NOT NULL,
  password VARCHAR(255) NOT NULL
);

-- Configuración de la cuota fija
CREATE TABLE configuracion (
  id INT AUTO_INCREMENT PRIMARY KEY,
  monto_cuota DECIMAL(10,2) NOT NULL
);

-- Pagos mensuales
CREATE TABLE pagos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  alias VARCHAR(50),
  mes VARCHAR(7) NOT NULL
);

-- Insertar admin inicial (luego le damos hash a la contraseña en Node.js)
INSERT INTO admin (email, password) VALUES ('admin@gym.com', '123456');

-- Insertar cuota inicial
INSERT INTO configuracion (monto_cuota) VALUES (10000.00);
