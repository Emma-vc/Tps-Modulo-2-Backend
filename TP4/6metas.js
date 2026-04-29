/* Ejercicio 6: Tu lista de metas
Consigna: Es momento de planear tus metas. 
Crea un archivo llamado metas.json con una lista vacía al principio.
Luego, agrega metas como: “Aprender Node.js” y “Viajar a Japón”. 
Guarda la lista actualizada en el archivo.
Pista: Usa fs.writeFile para crear el archivo y agregar elementos a la lista. */

//modulo file system
const fs = require('node:fs');
// Ruta del archivo JSON
const rutaArchivo = './metas.json';

//corta el node y la ruta y deja los demas argumentos como array
const args = process.argv.slice(2);

const comando = args[0]; // hace referencia al comando/ funcion: agregar en este caso

//toma la descripcion que esta en el array y la pasa a string
const descripcion = args.slice(1).join(' ');

// si no existe la ruta crea un archivo vacio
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

const agregarMetas=(descripcion)=>{
    if(!descripcion){
        console.log('📝 Agrega las metas de este anio')
        return
    }
    //se lee el archivo
    let metas=leerArchivo(descripcion)
    
    let nuevasMetas= descripcion
    
    // guardamos en el array las nuevas metas
    metas.push(nuevasMetas)

    // pasa al formato json
    const json=JSON.stringify(metas,null,2);
    //y guarda los cambios
    fs.writeFileSync(rutaArchivo,json,'utf8')
    console.log('✅ Metas guardadas exitosamente\n');  
}
//menu
if(comando==="agregar"){
   agregarMetas(descripcion)
}else{
console.log(`❌ Comando no reconocido!!!!!
     Tenes que usar: node 6metas.js agregar "descripcion"`)
}
