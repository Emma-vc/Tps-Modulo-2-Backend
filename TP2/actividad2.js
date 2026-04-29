/*🩷 Ejercicio 2: Conversión de Objetos JavaScript a JSON
1.En la misma carpeta clase2, crea un nuevo archivo llamado actividad2.js.
2.Crea un objeto en JavaScript que represente a un estudiante con las siguientes 
propiedades: nombre, edad, curso, notas (un array de números).
Instrucciones:
• Convierte este objeto a una cadena JSON usando JSON.stringify().
• Muestra la cadena JSON en la consola.
• Luego, convierte la cadena JSON de nuevo a un objeto utilizando JSON.parse() 
y muestra el objeto en la consola. */

//Creacion del objeto estudiante
let estudiante={
    nombre:'Mauro',
    edad:17,
    curso:'5to',
    notas:[5,6,2,9,4]
}

//Conversion del objeto a json
let estudianteObj=JSON.stringify(estudiante,null,2)

//Salida x consola
console.log(estudianteObj);

//nuevamente se convierte el json a objeto
console.log(JSON.parse(estudianteObj));