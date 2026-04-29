/*Ejercicio 1: ¡Crea tu perfil digital!
Consigna: Imagina que acabas de unirte a una red social donde puedes crear tu perfil digital básico. Tu misión es:
1.Crear un archivo llamado perfil.json.
2.Dentro de este archivo, guarda información sobre ti: nombre, edad y tu ciudad favorita.
3.Usa el módulo fs para escribir este archivo desde Node.js.
Pista: Utiliza JSON.stringify para convertir tu información en un formato que pueda guardarse en el archivo. */

//importar modulo nativo fs
const fs = require('node:fs');

//ruta relativa del json
const rutaArchivo='./1perfil.json'

//creacion objeto perfil
const crearPerfil={
    nombre:'emma',
    edad:25,
    ciudad:'La Plata'
}

//el objeto lo guardo en la variable como un json, previo paso a formato json
const json=JSON.stringify(crearPerfil,null,2);

//crear y guardar el archivo
fs.writeFile(rutaArchivo,json,'utf8',(err)=>{
    if(err){
        console.error('🚫 Error al crear el archivo 📁',err)
    }else{
        console.log(`\n✅ El perfil 🎭 se ha creado correctamente\n`); 
    }
})





