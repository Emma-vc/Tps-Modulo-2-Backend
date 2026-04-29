/* ----- TPS CLASE 14 ----
Ejercicio 1: Cálculo de Hash Simple
Escribe un script en Node.js que use el módulo crypto para generar un hash SHA-256 de un texto ingresado por el usuario. Muestra el hash en la consola.*/

// importamos el modulo nativo de node crypto y readlinesync
const crypto = require('node:crypto')
const readline = require('readline-sync')

// datos a hashear
const texto = readline.question('Ingrese un texto: ')

// creamos el objeto hash usando el algoritmo sha256
const hash = crypto
             .createHash('sha256')
             .update(texto)//da el hash
             .digest('hex') // convierte el hash en formato hexadecimal legible
console.log('Hash de sha256', hash)// salida x consola