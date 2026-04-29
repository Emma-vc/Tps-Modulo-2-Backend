/* Ejercicio 9: Filtra tus metas completas
Consigna: Supongamos que cada meta tiene un estado: “completa” o “pendiente”. 
Filtra las metas que ya completaste y muéstralas en la consola.
Pista: Modifica las metas para que sean objetos con un atributo estado.
Usa el método filter para obtener las completas. */

//modulo file system
const fs = require('node:fs');

// Ruta del archivo JSON
const rutaArchivo = './metas.json';

const leerArchivo=()=>{
    if(!fs.existsSync(rutaArchivo)){
        fs.writeFileSync(rutaArchivo, '[]', 'utf8'); // crea archivo vacio
            console.log('📁 Archivo "metas.json" se creo 💫 automaticamente');
            return []
    }
    //lo leo y guardo en una variable
    const lectura= fs.readFileSync(rutaArchivo,'utf8');
    //devuelvo el archivo parseado a js
    return JSON.parse(lectura)       
}

const migrar=()=>{
    const metas=leerArchivo()

    if(metas.length>0 && typeof metas[0]==='string'){
        //cambiamos el array de string por un array de objetos
        let arrayObj=metas.map(x=>({descripcion:x, estado:"pendiente"}))

        // convierte el archivo a json 
        const json=JSON.stringify(arrayObj,null,2)

        //guardo cambios
        fs.writeFileSync(rutaArchivo, json, 'utf8')
        return arrayObj
    }
    return metas
}

const filtrarMetas=()=>{
    const metas=migrar()
     // aplicamos metodo filter
    const metasCompletas=metas.filter(meta=> meta.estado=== 'completa')
    if(metasCompletas.length===0){
        console.log('🧩 Aun no hay metas completas')
        return
    }
     console.log('\n 🗒️  LISTA de METAS COMPLETAS ');
            metasCompletas.forEach((meta, i) => {
                console.log(`${i + 1}. ${meta.descripcion}`);
            });
           
    return metasCompletas
}

filtrarMetas()