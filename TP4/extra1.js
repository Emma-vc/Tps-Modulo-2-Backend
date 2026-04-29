/* Ejercicio 11: Sistema de gestión de contactos
Consigna: Imagina que estás desarrollando una miniaplicación para gestionar contactos.
 Tu objetivo es:
1.Crear un archivo llamado contactos.json que almacene una lista de contactos.
2.Implementar funciones para:
-Agregar un contacto: Cada contacto debe tener nombre, teléfono y email.
-Listar todos los contactos.
-Buscar un contacto por nombre.
3.Asegúrate de que los contactos no se repitan (valida el nombre antes de agregarlo).
Pista: Usa readFile para obtener la lista actual de contactos y writeFile para guardar cambios. */

///modulo file system
const fs = require('node:fs');
// Ruta del archivo JSON
const rutaArchivo = './contactos.json';

//corta el node y la ruta y deja los demas argumentos como array
const args = process.argv.slice(2);

const comando = args[0]; // hace referencia al comando/ funcion: agregar en este caso

//toma la descripcion que esta en el array y la pasa a string
const descripcion = args.slice(1).join(' ');

const leerArchivo=()=>{
   if(!fs.existsSync(rutaArchivo)){
   fs.writeFileSync(rutaArchivo, '[]', 'utf8'); 
   console.log('💫 El archivo se creo automaticamente 📂');
   return []; 
   }
   //si no existe se crea el archivo vacio
   const lectura = fs.readFileSync(rutaArchivo, 'utf8');//lo lee
   return JSON.parse(lectura);//se parsea a js
}

const agregarContacto=(descripcion)=>{
    //verificamos q si tenga descripcion
    if(!descripcion){ 
        console.error('❌ Tenes q agregar nombre, telefono y correo electronico!!!!')
    return
    }
    // y q cada componente este separado por guiones
    const partes = descripcion.split('-');
    if (partes.length < 3) {
    console.error('⚠️ Usa un guion medio para separar nombre de telefono y de email');
    return;
    }
    //lee el archivo
    let agenda=leerArchivo()
    
    //datos q se ingresan
    let nombre = partes[0].trim();//el nombre no debe tener espacios
    let telefono =(partes[1].trim());//numero wsp sin espacios
    let email = partes[2].trim() //elimina espacios a los lados en el mail

    ///validaciones
    nombre = nombre.charAt(0).toUpperCase() + nombre.slice(1).toLowerCase();
    //nombre con letra capitel

    //solo me deja los numeros saca guiones puntos etc
    telefono = telefono.replace(/\D/g, '');

    //validar para limitar la cantidad de digitos del telefono
    if (telefono.length < 8 || telefono.length > 15) {
    console.error('❌ Ingresa un numero valido!!');
    return;
    }

    //expresion regular para mail
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    //si no cumple con el regex no pasa
    if (!regexEmail.test(email)) {
    console.error('Formato de email invalido!!');
    return 
    }
    //verificamos si existe ese numero y solo agregamos si no existe
    const numeroExiste = agenda.find( contacto=> contacto.telefono === telefono);
    if (numeroExiste) {
      console.log(`😣 Ya existe ese numero y pertenece a ${numeroExiste.nombre}!!!`);
      return
    }
    
    console.log('\n ➡️  AGREGASTE UN NUEVO CONTACTO \n')
    const nuevoContacto={nombre,telefono,email};
    agenda.push(nuevoContacto);

    const json=JSON.stringify(agenda,null,2);
        //paso el archivo a formato json
    fs.writeFileSync(rutaArchivo, json, 'utf8');//guarda 
    console.log(`"${nombre}" ✅ Contacto guardado correctamente\n`);
}   

const listarContacto=()=>{
    let agenda=leerArchivo();//lee el archivo
    if (agenda.length === 0) {
      console.log('😢 No hay contactos guardados');
      return
    } 
    agenda.sort((a, b) => a.nombre.localeCompare(b.nombre)); 
    // orden alfabético de los nombres de contacto

    console.log('\n ♾️  LISTA DE CONTACTOS 👪 💼');
    console.log(`📒 ${agenda.length} contactos\n`);
    agenda.forEach((contacto,i)=>console.log(`${i + 1}. ${contacto.nombre}  📲  ${contacto.telefono}  📧 ${contacto.email}`));
}
const buscarxNombre=()=>{
    if(!descripcion){
        console.error('❌ Tenes q agregar despues de buscar el nombre a buscar')
    return
}
    const agenda=leerArchivo()
    const nombreEncontrado=agenda.find(contacto=>contacto.nombre.toLowerCase()===descripcion.trim().toLowerCase())
    if(nombreEncontrado){
        console.log(`Contacto Encontrado:
             💫 ${nombreEncontrado.nombre}
             📞 ${nombreEncontrado.telefono}
             📩 ${nombreEncontrado.email}`)
    }else{
        console.log("\n 🫤  No existe ese contacto")
    }
}

switch (comando) {
    case 'agregar':
        agregarContacto(descripcion);
        break;
    case 'listar':
        listarContacto();
        break;
    case 'buscar':
        buscarxNombre();
        break;
    default:
        console.log(`
           ☑️  COMANDOS DISPONIBLES:
            ⇒ agregar 'nombre-telefono-email'
            ⇒ listar
            ⇒ buscar 'nombre'
            `);

}
