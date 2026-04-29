/*Ejercicio 5: Convierte temperaturas como un profesional
Consigna: Crea un programa interactivo que permita convertir temperaturas de grados Celsius a Fahrenheit. Este ejercicio te ayudará a practicar el uso del módulo readline para manejar entradas del usuario y aplicar cálculos básicos. Además, incluye un mensaje personalizado de bienvenida configurado a través de variables de entorno.
Requisitos del programa:
1.Usa una variable de entorno llamada WELCOME_MESSAGE para mostrar un mensaje inicial. Si no se define, usa "¡Bienvenido al conversor de temperaturas!" por defecto.
2.Usa el módulo readline para solicitar al usuario una temperatura en grados Celsius.
3.Calcula la conversión a Fahrenheit usando la fórmula:
4.Muestra el resultado en la consola.
5.Despídete del usuario al final.
Indicaciones:
1.Crea un archivo llamado app.js para el código.
2.Usa dotenv para cargar el mensaje de bienvenida desde el archivo .env.
3.Configura la interfaz con readline y calcula la conversión.
4.Ejecuta el programa y prueba ingresando diferentes valores de temperatura. */

    //importamos el modulo readline y dotenv
const readline = require('node:readline');
const dotenv = require('dotenv').config();
console.log()
const msInicial=process.env.WELCOME_MESSAGE || "¡Bienvenido al conversor de temperaturas!"

console.log(msInicial);
    //creamos la interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

//funcion para preguntar t
const preguntarTemperatura = () => {
    //usamos rl question para preguntar la T ℉ ℃
rl.question('\nIngresa la T° en grados centigrados: ', (celsius) => {
    const numero=Number(celsius)

    //validacion si el usuario no ingresa numeros
    if(isNaN(numero)){
        console.log('🚫 Solo se pueden ingresar valores numericos!!')
    //si ingresa mal los datos vuelve a preguntar
    return preguntarTemperatura();
    } 
    
    //formula para conversion
    const fahrenheit = (numero * 9/5) + 32; 
    //respuesta
    console.log(`La temperatura en grados Fahrenheit es: ${fahrenheit} ℉`);

      // mensaje de despedida
    console.log('\n➡️  Gracias por usar nuestro conversor de temperatura 🌍 ⛅ 🌦️ ⛈️ 🌨️');
     // Cierra la interfaz readline
    rl.close();
});
}
//llama a la funcion 
preguntarTemperatura();