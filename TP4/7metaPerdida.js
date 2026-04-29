/* Ejercicio 7: Encuentra tu meta perdida
Consigna: Revisa tu lista de metas en el archivo metas.json. 
Busca si una meta específica, como “Viajar a Japón”, ya está incluida. 
Si no, agrégala.
Pista: Usa fs.readFile para leer el archivo y un método como find para buscar
 en la lista. */

//modulo file system
const fs = require('node:fs');
// Ruta del archivo JSON
const rutaArchivo = './metas.json';

//corta el node y la ruta y deja los demas argumentos como array
const args = process.argv.slice(2);

const comando = args[0]; // hace referencia al comando/ funcion: agregar en este caso

//toma la descripcion que esta en el array y la pasa a string
const descripcion = args.slice(1).join(' ');

const leerArchivo=()=>{
    if(!fs.existsSync(rutaArchivo)){
        fs.writeFileSync(rutaArchivo, '[]', 'utf8'); // crea archivo vacio
            console.log('📁 Archivo "metas.json" se creo 💫 automaticamente');
            // este mensaje sale una sola vez en listar
            return [];
    }
    //lo leo y guardo en una variable
    const lectura= fs.readFileSync(rutaArchivo,'utf8');
    //devulvo el archivo parseado a js
    return JSON.parse(lectura)
}

const buscarMeta=(descripcion)=>{
    if(!descripcion){
        console.log('🖋️ Tenes q agregar la descripcion')
        return
    }
    //se lee el archivo
    let metas=leerArchivo();
   
    let metaBuscada=descripcion.toLowerCase().trim()
    let metaEncontrada=metas.find(x=>x.toLowerCase()===metaBuscada)
    if(metaEncontrada){
        console.log('📑 Esa meta ya figura en la lista')
        // esto solo lo agrego para saber como quedo
        console.log('\n📝 Metas:\n',metas)
        return
    }
    let nuevaMeta=descripcion.trim()
    metas.push(nuevaMeta)
    // pasa al formato json
    const json=JSON.stringify(metas,null,2);
    //y guarda los cambios
    fs.writeFileSync(rutaArchivo,json,'utf8')
    console.log('✅ Meta guardada \n'); 

    // esto solo lo agrego para saber como quedo
    console.log('💮 Metas:\n',metas)
}


//menu
if(comando==="buscar"){
   buscarMeta(descripcion)
}else{
console.log(`❌ Comando no reconocido!!!!!
     Tenes que usar: node buscar "descripcion"`)
}

