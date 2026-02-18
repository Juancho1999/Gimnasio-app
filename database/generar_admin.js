// Script para generar hash de contraseña bcrypt
// Ejecutar: node generar_admin.js

import bcrypt from 'bcrypt';

const password = '123456';
const saltRounds = 10;

bcrypt.hash(password, saltRounds).then(hash => {
  console.log('Hash de la contraseña:', hash);
  console.log('\nCopia este hash y actualiza el archivo init_con_datos.sql:');
  console.log(`INSERT INTO admin (email, password) VALUES ('admin@gym.com', '${hash}');`);
});
