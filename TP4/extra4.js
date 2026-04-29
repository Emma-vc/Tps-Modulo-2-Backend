/*Ejercicio 14: Diario personal
Consigna: 
Desarrolla un programa para escribir entradas de un diario en un archivo diario.json. 
Cada entrada debe incluir fecha, titulo y contenido. Además:
1.Permite listar todas las entradas.
2.Filtra entradas por una palabra clave en el título.
Pista: Usa new Date() para registrar la fecha automáticamente. */
const fs = require('node:fs');

// Ruta del archivo JSON
const rutaArchivo = './diario.json';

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

const agregarEntrada=(descripcion)=>{
    if(!descripcion || descripcion.trim()===''){
        console.error('⚠️ Tenes q ingresar titulo y contenido')
        return
    }
    const partes = descripcion.split('-');
    if (partes.length < 2) {
    console.error('⚠️  Usa un guion medio para separar titulo - contenido');
    return;
    }
    const entrada=leerArchivo()

    let titulo=partes[0].trim();
    let contenido=partes[1].trim();
    const fecha= new Date().toLocaleDateString("es-AR");//formateo de fecha AR
    //formateo de texto
    titulo=titulo.charAt(0).toUpperCase() + titulo.slice(1).toLowerCase()
    contenido=contenido.charAt(0).toUpperCase() + contenido.slice(1).toLowerCase()

    //validacion para q se ingrese solo texto
    if(!isNaN(titulo) || !isNaN(contenido)){
        console.log('Solo se puede ingresar texto')
        return
    }
    // creacion del objeto
    const nuevoEntrada={fecha,titulo,contenido}
    entrada.push(nuevoEntrada);//guarda la entrada en el array
    
    guardarArchivo(entrada);
    console.log('♒ Se registro una nueva entrada al diario ♒');
}

const listarEntradas=()=>{
    const entradas=leerArchivo()
    if(entradas.length===0){
        console.log('Todavia no hay entradas registradas en el diario');
        return
    }
    console.log('\n📒 Diario personal');
    entradas.forEach((entrada,i) => {
        console.log(`${i+1}) 📆 ${entrada.fecha} ${entrada.titulo} ➖ ${entrada.contenido}`)
    });
}

const filtrarEntradas=(args)=>{
    const entradas=leerArchivo();//lee el archivo
    //verifica q tenga entradas el diario
    if(entradas.length===0){
        console.log('📖 Todavia no hay entradas registradas en el diario');
        return
    }
    const palabraClave=args[1]
   
    //guarda en una variable las entrdas con la palabra clave
    const resultados=entradas.filter(entrada=>entrada.titulo.toLowerCase().includes(palabraClave.toLowerCase()))
    if(resultados.length===0){
        console.log(`No se encontraron titulos con la palabra clave ${palabraClave}`)
        return
    }
    //lista las entradas q tiene la palabra clave en el titulo
    console.log(`✨ Entradas con la palabra clave "${palabraClave.toUpperCase()}" en el titulo`)
    resultados.forEach((entrada,i)=>{
        console.log(`${i+1}) 📆 ${entrada.fecha} 📰 ${entrada.titulo} 📝 ${entrada.contenido} `)
    }     
    )
}


switch (comando) {
    case 'agregar':
        agregarEntrada(descripcion);
        break;    
    case 'listar':
        listarEntradas();
        break;
    case 'filtrar':
        filtrarEntradas(args);
        break;
    default:
        console.log(`
           ☑️  COMANDOS DISPONIBLES:
            ⇒ agregar 'titulo - contenido'
            ⇒ listar
            ⇒ filtrar
            `);

}

