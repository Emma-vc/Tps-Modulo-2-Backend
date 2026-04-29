/* Ejercicio 9: Calculadora de IMC
Crea un script que calcule el Índice de Masa Corporal (IMC) del usuario.
Solicita su peso (en kg) y altura (en metros) usando readline-sync, y
luego muestra el resultado. */

const readline = require('readline-sync');

console.log("⁜⁜⁜⁜⁜⁜⁜⁜⁜⁜⁜⁜⁜⁜⁜⁜⁜⁜⁜⁜⁜⁜⁜⁜⁜⁜⁜⁜⁜⁜⁜⁜⁜")
console.log(' 🔸  INDICE DE MASA CORPORAL 🔸')
console.log("⁜⁜⁜⁜⁜⁜⁜⁜⁜⁜⁜⁜⁜⁜⁜⁜⁜⁜⁜⁜⁜⁜⁜⁜⁜⁜⁜⁜⁜⁜⁜⁜⁜")
while(true){ 
    const peso=readline.questionFloat('\n ⚖️  Cuanto pesas?(kgs): ');
    if (peso <= 0 || peso > 400){
        console.log('No es valido!!')
        break
    }
    const altura=readline.questionFloat('\n 📏  Cual es tu altura? (mts): ');
    if(altura<=0 || altura>=2.2){
        console.log('No es valido!!')
        break
    }
    let imc=peso/(altura**2)
    console.log(`\n\t 🧮  Tu IMC es de ${imc.toFixed(2)}`)

    const salir = readline.keyInYN('\n¿Querés calcular otro IMC?');
    if (!salir) break;
}