/*🩷 Ejercicio 4: Gestión de Estudiantes
Instrucciones
1.Dentro de la carpeta clase2/ejercicio4, crea dos archivos:
estudiantes.js
gestionEstudiantes.js
2.En estudiantes.js:
-Crea un array de objetos que represente una lista de estudiantes.
-Cada estudiante debe tener las propiedades: nombre, edad, curso y notas 
(un array de números).
-Exporta este array usando module.exports.
3. En gestionEstudiantes.js:
-Importa el array desde estudiantes.js.
-Muestra en la consola los nombres de todos los estudiantes.
-Calcula y muestra el promedio de notas de un estudiante específico.
-Agrega un nuevo estudiante al array y muestra el array actualizado en formato JSON */

// Creacion del array de objetos con sus respectivas propiedades
let estudiantes=[
    {nombre:'Juan Cruz',
     edad:14,
     curso:'Matematicas',
     notas:[2,6,4,6,9] },
    {nombre:'Maia',
     edad:15,
     curso:'Biologia',
     notas:[6,8,9,7,4] },
    {nombre:'Brenda',
     edad:14,
     curso:'Educacion Fisica',
     notas:[10,8,7,9,7] },
    {nombre:'Gaston',
     edad:16,
     curso:'Literatura',
     notas:[4,3,5,4,6] },
    {nombre:'Lautaro',
     edad:15,
     curso:'Informatica',
     notas:[7,6,9,8,10] },
    
]

// exportamos el array
module.exports=estudiantes