/*Ejercicio 3: 
Cifrado y Descifrado Básico con crypto crea un script en Node.js que permita al usuario ingresar un texto, luego lo cifre usando el algoritmo AES-256-CBC y lo descifre para mostrar el resultado original. Usa el módulo crypto para el cifrado y descifrado. */

// importamos el modulo nativo de node crypto y readlinesync
const crypto = require('node:crypto')
const readline = require('readline-sync')

const key = crypto.randomBytes(32)
const iv = crypto.randomBytes(16)

// datos a hashear
const texto = readline.question('Ingresa un texto: ')

//cifrado
const cipher = crypto.createCipheriv('aes-256-cbc', key, iv)

let encriptado = cipher.update(texto, 'utf8', 'hex')
encriptado += cipher.final('hex')

console.log('Texto cifrado:', encriptado)

//descifrado
const decipher = crypto.createDecipheriv('aes-256-cbc', key, iv)

let descifrado = decipher.update(encriptado, 'hex', 'utf8')
descifrado += decipher.final('utf8')

console.log('Texto descifrado:', descifrado)
