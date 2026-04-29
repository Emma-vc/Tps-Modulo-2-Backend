/*Ejercicio 3: Calculadora Simple
Crea un script en Node.js que utilice readline-sync para solicitar al usuario dos números y una operación (suma, resta, multiplicación o división). 
Luego, muestra el resultado de la operación seleccionada. */

const readline = require('readline-sync');

const operaciones=['suma','resta', 'division','multiplicacion']

let numero1 = readline.questionInt('Ingresa un número entero: ');
let numero2 = readline.questionInt('Ingresa un otro número entero: ');
let operacion= readline.keyInSelect(operaciones,'Que operacion deseas realizar? ')
let resultado;//declaramos la variable para usarla despues
if (operacion === -1) {
  console.log('Operación cancelada');
}else if(operacion===0){
    resultado=numero1+numero2
    console.log('🧮  El resultado de la suma es de ',resultado)
}else if(operacion===1){
    resultado=numero1-numero2
    console.log('El resultado de la resta es de ',resultado)
}else if(operacion===2){
    if (numero2 === 0) {
    console.log('❌ No se puede dividir por 0');
   }else{ 
    resultado=numero1/numero2
    console.log('➗ El resultado de la division es de ',resultado)
   }
}else if(operacion===3){
    resultado=numero1*numero2
    console.log('✖️  El resultado de la multiplicacion es de ',resultado)
}
