/*Ejercicio 2: Leer y Modificar un Archivo JSON
Objetivo: Leer datos de un archivo JSON, modificarlos y guardarlos nuevamente.
Instrucciones:
1-Crea un archivo llamado data.json 
2-Crea un archivo llamado exercise2.js.
3-Lee el archivo data.json, modifica el campo age a un nuevo valor, y guarda el
   archivo modificado.
 */
const fs = require('node:fs');//modulo file sistem

const rutaArchivo = './data.json';// Ruta del archivo json
//argumentos de la terminal
const args = process.argv.slice(2);
const comando = args[0]; // funcion modificar
const descripcion = args.slice(1).join(' ');

const leerArchivo=()=>{
    if (!fs.existsSync(rutaArchivo)) {
    fs.writeFileSync(rutaArchivo, '[]', 'utf8'); // crea archivo vacio
    console.log('📂 El archivo se creo automaticamente');
    return [];
    }
    
    const lectura = fs.readFileSync(rutaArchivo, 'utf8');//lo lee
    return JSON.parse(lectura);//se parsea a js
}

const actualizarEdad=()=>{
    const personas=leerArchivo()//lee el archivo
    
    const partes = descripcion.split('-');
    //separamos los argumentos por una coma Asi actualizar,cantidad temporadas

    if (partes.length < 2) {
    console.error('⚠️  Ingresa comando Actualizar: nombre y edad deben estar separados por "_" guion medio');
    return;
    }

    let name = partes[0].trim();
    let age = parseInt(partes[1].trim());
    
    //validamos nuevamente nombre y edad
    name = name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
    if (isNaN(age) || age <= 0) {
    console.log('❌ Edad incorrecta');
    return;
    }
    /*buscamos que coincida la persona en el json con la edad ingresada si no coincide da mensaje*/
    const persona = personas.find(p => p.name === name);
    if (!persona) {
    console.error(`🚩 La persona "${name}" no está registrada`);
    return;
    }

    //si encuentra a la persona, actualiza la edad 
    persona.age= age;
    const json=JSON.stringify(personas,null,2);//paso a formato json
    fs.writeFileSync(rutaArchivo, json,'utf8');//guarda cambios
    console.log('\n✅ ACTUALIZACION DE EDADES:\n')
    console.log(`➡️ Edad actualizada correctamente: "${name}": ${age} años`);
}


actualizarEdad()
