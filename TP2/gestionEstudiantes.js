//importamos el array de objetos del archivo estudiantes.js
const estudiantes=require('./estudiantes.js');

//nombres de todos los estudiantes
estudiantes.forEach((curso,i) => {console.log(`${i+1}- ${curso.nombre}`)});

//Promedio de notas de un estudiante especifico
let promedio=estudiantes[2].notas.reduce((Acc,nota)=>Acc+nota,0)/estudiantes[2].notas.length
console.log(`El promedio de ${estudiantes[2].nombre} es de ${promedio}`);

//agregamos un nuevo estudiante al array
estudiantes.push({nombre:'Marcos',
     edad:16,
     curso:'Ingles',
     notas:[4,6,5,3,6] })

//pasamos el objeto a json y vemos el array actualizado
console.log(`Lista de estudiantes: ${JSON.stringify(estudiantes,null,2)}`)