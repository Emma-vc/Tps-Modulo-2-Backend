/*Ejercicio 1: Uso Básico de readline-sync
Crea un script en Node.js que utilice el módulo readline-sync para solicitar al usuario que ingrese su nombre y edad. Luego, muestra un mensaje de saludo personalizado que incluya el nombre y la edad del usuario. */
    //importamos el modulo readlinesync
const readline= require('readline-sync')
 
const nombre=readline.question('Ingresa tu nombre: ')
const edad=readline.questionInt('Ingresa tu edad: ')
console.log(`Te llamas ${nombre} y tenes ${edad} años`)