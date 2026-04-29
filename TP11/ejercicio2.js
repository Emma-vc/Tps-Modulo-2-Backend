/*Ejercicio 2: Menú Interactivo con readline-sync
Crea un script de Node.js que muestre un menú de opciones usando readline-sync. El menú debe permitir al usuario elegir entre tres acciones:
ver un mensaje de bienvenida, generar un hash de un texto, o salir. */

    //importamos modulos readlinesync y cripto 
const readline = require('readline-sync');
const crypto = require('crypto');

let opciones=["ver un mensaje de bienvenida", "generar hash", "salir"]

let acciones = readline.keyInSelect(opciones, 'Elegí una opcion: ');
if(acciones===-1){
    console.log('No elegiste ninguna opcion')
}else if(acciones===0){ 
    console.log('Bienvenido a nuestra App 🤗')
}else if(acciones===1){
    let texto = readline.question('Escribí un texto: ');
    let hash = crypto.createHash('sha256').update(texto).digest('hex');
    console.log('🔐 Hash:', hash);
}else{
    console.log('Saliendo.....🫡 🫡')
}
