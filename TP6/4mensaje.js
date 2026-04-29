/*Ejercicio 4: Mensaje de despedida personalizado
Consigna: Crea un programa interactivo que pregunte al usuario su nombre y lo use en un mensaje de despedida. Usa variables de entorno para personalizar el saludo inicial.
Requisitos del programa:
1.Usa una variable de entorno llamada START_MESSAGE para configurar el saludo inicial.
2.Usa readline para preguntar el nombre del usuario.
3.Despídete del usuario con un mensaje personalizado. */

    //importamos el modulo readline y el dotenv
const readline = require('node:readline');

const dotenv = require('dotenv').config();

const mensaje=process.env.START_MESSAGE || "Buenos dias"

    //creamos la interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

    //usamos rl question para preguntar el nombre
rl.question('¿Cual es tu nombre? ', (nombre) => {
    // Imprimir la respuesta del usuario
    console.log(`${mensaje} ${nombre}!!! volve pronto a visitar nuestra app 💕 `);
    // Cierra la interfaz readline
    rl.close();
});