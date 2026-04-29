/* Ejercicio 2: Ordenar una Lista de Números
Crea un script en Node.js que permita al usuario ingresar una lista de números separados por comas. Ordena los números de menor a mayor y muestra la lista ordenada. */

//importamos el modulo readlinesync
const readline = require('readline-sync')

const input = readline.question('Ingresa numeros separados por coma: ')

// convierte a array de numeros
const numeros = input
  .split(',')//pasa a un array con los valores separados x coma
  .map(n => Number(n.trim()))// a cada valor lo pasa a numero

// ordena de menor a mayor
numeros.sort((a, b) => a - b)

console.log('Lista ordenada:', numeros)

