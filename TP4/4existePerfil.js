/* Ejercicio 4: ¿Existe tu perfil?
Consigna: Antes de hacer cualquier cosa, asegúrate de que tu archivo 
perfil.json existe. Si no existe, crea uno nuevo con un perfil básico.
Pista: Usa fs.existsSync para verificar la existencia del archivo. */

// importamos el modulo fs
const fs = require('node:fs');//modulo file system

const rutaArchivo = './1perfil.json';// Ruta del archivo JSON

if(!fs.existsSync(rutaArchivo)){
    // este nuevo perfil se crea si no existe el de ruta archivo
    const perfilCreado={nombre:'',
        edad:0,
    }
    // lo paso a formato json
    const nuevojson=JSON.stringify(perfilCreado,null,2)
    // guarda el nuevo perfil creado
    fs.writeFileSync(rutaArchivo, nuevojson, 'utf8'); 
    console.log('\n💫 El archivo se creo automaticamente 📂');
  
}else{
    console.log('\n ☑️  El archivo perfil json ya existe!!')
}
