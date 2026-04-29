/* Ejercicio 5: Adivina el Número
Crea un juego en el que el usuario deba adivinar un número aleatorio entre 1 y 10. 
Usa readline-sync para recibir el intento del usuario y proporciona pistas (mayor o menor) hasta que adivine. */

    //importamos el modulo 
const readline = require('readline-sync');
console.log('🧩 Adivina un número aleatorio entre 1 y 10')

    //genera un numero aleatorio y con ceil redondea hacia arriba o sea incluye el 10
let numSecret=Math.ceil(Math.random()*10)

console.log('\t✓ El numero es',numSecret)

while(true){ 
    let intento=readline.questionInt('\nIngresa el numero: ')
    if (intento < 1 || intento > 10) {
    console.log('⚠️  El numero ingresado debe ser entre 1 y 10');
    }else if(intento>numSecret){
    console.log('El numero a adivinar es menor')
    }else if (intento<numSecret){
        console.log('El numero a adivinar es mayor')
    }else if(intento===numSecret){
        console.log(`\n🎉 ACERTASTE el numero es ${numSecret}`)
        break
    }
}