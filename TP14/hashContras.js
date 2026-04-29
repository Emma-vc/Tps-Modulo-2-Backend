/* Ejercicio 4: Hash de Contraseña con Sal
Crea un script en Node.js que permita al usuario ingresar una contraseña y un "sal" (un valor aleatorio que se usa para añadir seguridad). Luego,genera un hash de la contraseña combinada con el "sal" usando el algoritmo SHA-256. Muestra el hash generado. */

const crypto = require('node:crypto')
const readline = require('readline-sync')

const password = readline.question('Ingresa contraseña: ')
const salt = readline.question('Ingrese salt: ')

// combinar
const combinar = password + salt

// generar hash
const hash = crypto
  .createHash('sha256')
  .update(combinar)
  .digest('hex')

console.log('Hash generado:', hash)