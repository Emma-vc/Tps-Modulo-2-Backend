const prompt = require('prompt-sync')();

/* 📝 ---- TP 1-----

Ejercicio 1: ¿Quién puede entrar al parque?
Tienes un parque de diversiones que permite la entrada a personas mayores de 12 años
 y menores de 60. 
 Escribe una función que reciba una lista de edades y devuelva cuántas personas
  pueden entrar al parque.
Consigna:
-Usa un bucle for y condicionales.
-Usa un array como entrada de la función.
-Devuelve el número de personas que cumplen con los requisitos.*/
// console.log("\n🔸🔸🔸 Ej1: ¿Quién puede entrar al parque? 🎢🔸🔸🔸")
// let edades = [10, 15, 25, 8, 60, 45, 12, 61, 30];

// function contarPersonas(edades) {
//   let contador = 0;
//   for (let i = 0; i < edades.length; i++) {
//     if (edades[i] > 12 && edades[i] < 60) {
//       contador++;
//     }
//   }
//   return contador;
// }
// console.log('Al parque pueden entrar ' + contarPersonas(edades) + ' personas'); // Debería devolver 4

/*Ejercicio 2: El menú del día 🍽️
Escribe una función que reciba un objeto con platos y precios, y devuelva los platos
 cuyo precio sea menor a $20.
Consigna:
•Usa un bucle for...in.
•Usa objetos y arrays. */
// console.log("\n😋 Ej2: Menu 'La Pirca'🍗🍴🍖🍕🍵🥐");
// let menu={
// "Milanesa bife de chorizo c/Fritas/Pure":23500,
// "Costillita de cerdo":22800,
// "Milanesa de ternera":19700,
// "Milanesa de berenjena/Vegano":19000,
// "Raviolones Patagonicos":23200,
// "Malffati de espinaca/Vegetariano":17200,
// "ñoquis soufflé espinaca/papa/calabaza":17000,
// "Sorrentinos de Salmon":24300,
// "Hamburguesa completa":16600,
// "Sandwiche Lomito":20100,
// "Tiramisu":8600,
// "Panqueque de Dulce de Leche":8200,
// "Lanin de chocolate con crema":8600,
// "Cafe con leche":4900,
// "Te /en jarra/variedad":3600,
// "Limonada /vaso":5000,
// "Licuado /agua":5500,
// "Submarino":6500
// }

// function menorPrecio(menu) {
// let platosBaratos=[];  
//     for (let plato in menu){
//         if (menu[plato] < 20000){ 
//             platosBaratos.push(plato)
//     }
// }
//     return platosBaratos
// }
// console.log('Platos con precio menor a 20 mil $')
// console.log(menorPrecio(menu)); 

/* Ejercicio 3: Ordenando números
Crea una función que reciba un array de números y devuelva un nuevo array con
los números ordenados de menor a mayor.
Consigna:
-Usa el método sort(). */

// function ordenarNumeros(array){  
//   return array.sort((a,b)=>a - b)
// }
// let numeros=[5,2,9,1,7];
// console.log(ordenarNumeros(numeros))

/* Ejercicio 4: Contando vocales 
Crea una función que reciba una cadena de texto y devuelva cuántas vocales contiene.
Consigna:
- Usa un bucle for y condicionales.
- Considera vocales mayúsculas y minúsculas (a, e, i, o, u).*/

// function contarVocales(cadena){
//   let contador=0
//   for(let i=0; i<cadena.length;i++){
//     let caracter=cadena[i]
//      if("aeiouAEIOU".includes(caracter)){
//       contador++
//      }
//   }
//   return contador
// }
// let cadena=prompt('Escriba una cadena de texto: ').trim()
// console.log(contarVocales(cadena))

/*Ejercicio 5: Generador de iniciales 
Escribe una función que reciba un nombre completo y devuelva las iniciales en 
mayúsculas.
Consigna:
- Usa el método split() para dividir el nombre.
- Usa un bucle for y métodos de string. */
// function generarIniciales(nombreYapellido){
// let NombresSeparados=nombreYapellido.split(' ')
// let resultado=[]
// for(let nombre of NombresSeparados){
//   let capitalizado=nombre[0].toUpperCase()+nombre.slice(1).toLowerCase()
//   resultado.push(capitalizado)
// }
//  return resultado.join(' ')
// }

// let nombreYapellido = prompt("Escriba su nombre: ").trim()
// if (/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(nombreYapellido)) {
//   console.log(generarIniciales(nombreYapellido))
// } else {
//   console.log("🚫  Entrada inválida, escriba solo letras y espacios")
// }

/*Ejercicio 6: Calculadora de promedio
Escribe una función que reciba un array de números y devuelva el promedio.
Consigna:
•Usa un bucle for para sumar los números.
•Divide la suma total entre la cantidad de elementos del array. */

// function calcularPromedio(calificaciones){
// let acumulador=0
// for(nota of calificaciones){
//   acumulador=acumulador+nota
// }
// return acumulador/calificaciones.length
// }
// let calificaciones=[2,5,3,8,9,4]
// console.log(calcularPromedio(calificaciones))


////FUNCION FLECHA
////  const calcularPromedio = (calificaciones) => 
////   calificaciones.reduce((acc, i) => acc + i, 0) / calificaciones.length

//// console.log(calcularPromedio(calificaciones))   

/*Ejercicio 7: Filtrar palabras largas
Escribe una función que reciba un array de palabras y un número, y devuelva las 
palabras que tienen más caracteres que el número dado.
Consigna:
•Usa el método filter().
•Usa una función flecha para simplificar el código. */

////funcion flecha
//const palabrasLargas=(array,n)=>array.filter(p=>p.length>n)

////datos
//let palabras=["Javascript", "Python","Html","CSS","NodeJs"];
//let num=4

////reutilizacion de la funcion
//let filtramos=palabrasLargas(palabras,num)
//console.log(filtramos)

/*Ejercicio 8: Contador de letras
Crea una función que reciba una cadena de texto y una letra, y devuelva cuántas 
veces aparece esa letra en la cadena.
Consigna:
•Usa un bucle for y condicionales.
•Haz que la búsqueda no distinga entre mayúsculas y minúsculas */
// let cadena="Programar es divertido"
// function contarLetras(cadena,letra){
// let texto=cadena.toLowerCase()
// let letraBuscada=letra.toLowerCase()
// let contador=0
// for(let caracter of texto){
//   if(caracter===letraBuscada){
//     contador++  
//   }
// }
// if (contador===0){
//     return `La letra "${letra}" no se encuentra en la cadena`;
// }else{
//     return `La letra "${letra}" se encuentra ${contador} veces en la cadena`;
// }
 
// }
// console.log(contarLetras(cadena,"i"))

/*Ejercicio 9: Números únicos
Escribe una función que reciba un array de números y devuelva un nuevo array
sin números repetidos.
Consigna:
•Usa el objeto Set para eliminar duplicados.
•Convierte el Set a un array usando el operador spread (...). */

function numerosUnicos(array){
let unicos=[...new Set(array)]
return unicos
}
let misNumeros=[2,5,4,3,2,5,8,2,9,5]
console.log(numerosUnicos(misNumeros))

// como funcion flecha reutilizable 
// Función flecha reutilizable
const numUnicos = (array) => {
  return [...new Set(array)];
};

// Ejemplos de uso
console.log(numUnicos([2, 5, 4, 3, 2, 5, 8, 2, 9, 5]));
// [2, 5, 4, 3, 8, 9]

/*Ejercicio 10: Invertir palabras
Crea una función que reciba una cadena de texto y devuelva otra cadena con las 
palabras en orden inverso.
Consigna:
•Usa el método split() para separar las palabras.
•Usa el método reverse() para invertir el array.
•Usa el método join() para unir las palabras en una nueva cadena. */
let cadena='Llévame a la luna Y déjame jugar entre las estrellas'

function palabrasInvertidas(cadena) {
  return cadena
    .trim()
    .split(/\s+/)
    .reverse()
    .join(' ');
}
console.log(palabrasInvertidas(cadena))

////como funcion flecha
let luna='Déjame ver cómo es la primavera'
const palabInvertidas = cadena =>
  cadena.trim().split(' ').reverse().join(' ');

console.log(palabInvertidas(luna))
