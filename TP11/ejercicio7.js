/*Ejercicio 7: Conversor de Monedas
Crea un script que convierta una cantidad de dinero de dólares a euros.
Usa readline-sync para solicitar la cantidad en dólares y muestra el
resultado en euros (1 dólar = 0.85 euros). */

const readline = require('readline-sync');
 
console.log("=================================")
console.log('    CONVERSOR DE MONEDAS  $ a €')
console.log("=================================")

const tasaCambio=0.85

const dolares=readline.questionFloat('\n ➡️  Ingresa la cantidad de dolares que quieres cambiar: ');
const total=dolares*tasaCambio
console.log(`\n\t☑️  ${dolares} USD son ${total.toFixed(2)} € euros`)
