/*Ejercicio 15: Historial de actividades deportivas
Consigna: Crea un programa para registrar actividades deportivas en un archivo 
 actividades.json. Debe incluir:
1.Registrar una actividad con tipo (correr, nadar), duración (en minutos) y fecha.
2.Mostrar todas las actividades realizadas.
3.Filtrar actividades por tipo (por ejemplo, solo mostrar las de "correr").
Pista: Usa Date.now() para obtener la fecha exacta. */

const fs = require('node:fs');

// Ruta del archivo JSON
const rutaArchivo = './actividades.json';

//corta el node y la ruta y deja los demas argumentos como array
const args = process.argv.slice(2);

const comando = args[0]; // hace referencia al comando/ funcion: agregar en este caso

//toma la descripcion que esta en el array y la pasa a string
const descripcion = args.slice(1).join(' ');

// funciones para leer y guardar
const leerArchivo = () => {
   try {
      if (!fs.existsSync(rutaArchivo)) {
         fs.writeFileSync(rutaArchivo, '[]', 'utf8'); 
         console.log('💫 El archivo se creo automaticamente 📂');
         return []; 
      }

      const lectura = fs.readFileSync(rutaArchivo, 'utf8');
      return JSON.parse(lectura);

   } catch (error) {
      console.error('❌ Error al leer el archivo:', error.message);
      return []; // evita que la app se rompa
   }
};
const guardarArchivo = (data) =>{
    const json=JSON.stringify(data, null, 2);
    try {
        fs.writeFileSync(rutaArchivo, json, 'utf8');
    } catch (error) {
        console.error('❌ Error al guardar:', error.message);
    } 
};

const agregarActividad=()=>{
    if(!descripcion || descripcion.trim()===''){
        console.error('🚫 Tenes q agregar una descripcion');
        return
    }
    const partes = descripcion.split('-');
    if (partes.length < 2) {
    console.error('⚠️  Usa un guion medio para separar actividad de duracion');
    return;
    }
    const actDeportivas=leerArchivo()

    let actividad= partes[0].trim();
    const duracion=Number(partes[1].trim());

    if(!isNaN(actividad) || actividad.trim()===''){
        console.log('Solo puede ingresar texto (deporte que realiza)');
        return
    }
    //formateo de texto
    actividad = actividad.trim();
    actividad = actividad.charAt(0).toUpperCase() + actividad.slice(1).toLowerCase();

    if (isNaN(duracion)) {
    console.error("⚠️ La duracion debe ser numerica en minutos");
    return;
    }
    // Verificar que sea positivo
    if (duracion <= 0) {
    console.error("⚠️ La duracion debe ser mayor a 0 minutos");
    return;
    }
    const fecha= new Date().toLocaleDateString("es-AR");// fecha en formato local AR

    // creacion del objeto
    const nuevActividad={fecha,actividad,duracion}
    //agregamos al array
    actDeportivas.push(nuevActividad)

    //guarda el archivo
    guardarArchivo(actDeportivas);
    console.log('☑️  Se agrego una nueva actividad a historial');
}

const listarActividades=()=>{
    const actDeportivas=leerArchivo()
    if(actDeportivas.length===0){
        console.log('No hay historial disponible')
    }
    console.log('\n 🥎 🎿 🏒 🏸 HISTORIAL DE ACTIVIDADES ⛸️ 🤿 🏓 🎯')
    console.table(actDeportivas)
}

const filtrarxTipo=(tipo)=>{
    const actDeportivas=leerArchivo()
    //verificamos si hay elementoos en el historial
    if(actDeportivas.length===0){
        console.log(' Todavia no hay actividades en el historial');
        return
    }
    //filtra la act q se pasa x consola
    const busqueda=actDeportivas.filter(a=>
        a.actividad.toLowerCase().includes(tipo.toLowerCase()));
    if(busqueda.length===0){
        console.log(`No se encontraron actividades del tipo ${tipo} en el historial`);
        return
    }
    //de las actividades filtradas las muestra 
    busqueda.forEach((a,i) => {
        console.log(`${i+1}.🗓️  ${a.fecha} 👟 ${a.actividad} ⌚ ${a.duracion} minutos`)
    });
}

switch (comando) {
    case 'agregar':
        agregarActividad(descripcion);
        break;
    case 'listar':
        listarActividades();
        break;
    case 'filtrar':
        filtrarxTipo(args[1]);
        break;
    default:
        console.log(`
           ☑️  COMANDOS DISPONIBLES:
            ⇒ agregar 'tipo de actividad - duracion'
            ⇒ listar
            ⇒ filtrar 'tipo de actividad'
            `);

}

