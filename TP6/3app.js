/*Ejercicio 3: ¡Sumemos dos números!
Consigna: Tu tarea es escribir un programa interactivo que permita al usuario ingresar dos números y calcule su suma. Este ejercicio te ayudará a practicar el uso del módulo readline para leer entradas del usuario en la consola.
Requisitos del programa:
1.Usa el módulo readline para crear una interfaz interactiva.
2.Pide al usuario que ingrese dos números, uno a la vez.
3.Calcula y muestra la suma de los dos números.
4.Finaliza el programa con un mensaje de agradecimiento. 
Indicaciones:
1.Crea un archivo llamado app.js.
2.Usa readline.createInterface para manejar la entrada y salida del usuario.
3.Utiliza callbacks para procesar las respuestas del usuario.
4.Ejecuta el programa y prueba ingresando diferentes valores.*/

    //importamos el modulo readline
const readline = require('node:readline');

    //creamos la interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

    //usamos rl question para interactuar
rl.question("Ingresa el primer numero para la suma: ", (num1) => {
     //console.log(num1); 
    rl.question("Ingresa el 2do numero para la suma: ", (num2) => {
     //console.log(num2);   

     const suma=Number(num1) + Number(num2)
     
     // validacion por si no ingresan un numero
     if(isNaN(suma)){
        console.log('⚠️  Ingresa un numero valido!!')
      }else{ 
     console.log('La suma de los numeros ingresado da un total de: ',suma); 
     console.log('Gracias por usar nuestra app 🌷'); }
     rl.close(); // termina la interaccion
}); 
});

