-- Agregar campos de perfil a la tabla admin
ALTER TABLE admin
ADD COLUMN nombre VARCHAR(100) AFTER email,
ADD COLUMN telefono VARCHAR(20) AFTER nombre,
ADD COLUMN imagen_perfil VARCHAR(255) AFTER telefono;

-- Actualizar el admin existente con un nombre
UPDATE admin SET nombre = 'Administrador' WHERE id = 1;
