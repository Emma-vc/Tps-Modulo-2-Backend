/* Ejercicio 12: Sistema de registro de tareas
Consigna: Crea un programa que maneje un archivo tareas.json con las siguientes 
funcionalidades:
1.Agregar una tarea: Cada tarea debe tener nombre, descripcion y estado 
  (pendiente o completa).
2.Completar una tarea: Cambia el estado de una tarea a completa.
3.Listar tareas por estado: Muestra las tareas agrupadas por su estado 
 (pendiente o completa).
Pista: Utiliza métodos como filter y map para manipular la lista de tareas. */

///modulo file system
const fs = require('node:fs');
// Ruta del archivo JSON
const rutaArchivo = './tareas.json';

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

const agregarTarea =(descripcion)=>{
   if(!descripcion || descripcion.trim() ===''){ 
        console.error('❌ Tenes q agregar una tarea despues del comando agregar')
    return
    }
   const lectura=leerArchivo()
   
   let id=lectura.length +1
   let tarea= descripcion.trim();
   // no lo pide pero cada tarea tiene fecha
   let fecha= new Date().toLocaleString("es-AR");
   //tarea comienza con letra capitel
   tarea=tarea.charAt(0).toUpperCase() + tarea.slice(1).toLowerCase();
   
   console.log('\n   AGREGASTE UNA NUEVA TAREA \n')
      const nuevaTarea={id,        
                        fecha,
                        tarea,
                        estado:false};
      //se agrega la tarea al array
      lectura.push(nuevaTarea);
       //paso el archivo a formato json
      const json=JSON.stringify(lectura,null,2);
       // uso del try catch x si ocurre algun error
      try {
        fs.writeFileSync(rutaArchivo, json, 'utf8');//guarda
        console.log(` ☑️  Tarea guardada correctamente\n`);
      } catch (error) {
          console.error('❌ Error al guardar la tarea:', error);
      }  
}

const completarTarea =(id)=>{
  let tareas=leerArchivo()
  const idNumero = Number(id);
  //validacion numero id
  if (!Number.isInteger(idNumero)) {
      console.error('❌ ingresa un numero de ID valido');
      return;
  }
  
  const tareaEncontrada = tareas.find(t => t.id === parseInt(id));
    if (!tareaEncontrada) {
        console.log(`❌ No se encontró tarea con ID: ${id}`);
        return;
    }
    tareaEncontrada.estado = true;
    //guardamos los cambios
    const json = JSON.stringify(tareas, null, 2);

    try {
    fs.writeFileSync(rutaArchivo, json, 'utf8');    
    } catch (error) {
        console.error('❌ Error al guardar:', error.message);
    }
     
    console.log(`✅ Tarea completada: "${tareaEncontrada.tarea}"`);
}

const listarTareas =()=>{
   let actividades=leerArchivo();//lee el archivo
    if (actividades.length === 0) {
      console.log('🎉 Todavia no hay tareas agregadas');
      return
    }   
    console.log('\n ⚒️🏋🏻‍♀️🏢  LISTA DE TAREAS 💼\n');
    actividades.forEach((item,i)=>
      console.log(`${i + 1}. ${item.fecha} 🔜 ${item.tarea} ➡️  Estado: ${item.estado? 'completado ✅':'pendiente ❌'}\n`));
}


switch (comando) {
    case 'agregar':
        agregarTarea(descripcion);
        break;
    case 'completar':
        completarTarea(descripcion);
        break;
    case 'listar':
        listarTareas();
        break;
    default:
        console.log(`
           ☑️  COMANDOS DISPONIBLES:
            ⇒ agregar 'tarea'
            ⇒ completar 'id'
            ⇒ listar
            `);

}
