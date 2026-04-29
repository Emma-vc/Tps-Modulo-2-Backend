/* Ejercicio 13: Inventario de productos
Consigna: Crea un programa para manejar un archivo inventario.json. Debes:
1.Agregar productos al inventario con nombre, cantidad y precio.
2.Actualizar la cantidad de un producto existente.
3.Calcular el valor total del inventario.
Pista: Usa un ciclo para calcular el valor total. */

const fs = require('node:fs');

// Ruta del archivo JSON
const rutaArchivo = './inventario.json';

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
const guardarArchivo = (data) => {
    const json=JSON.stringify(data, null, 2);
    try {
        fs.writeFileSync(rutaArchivo, json, 'utf8');
    } catch (error) {
        console.error('❌ Error al guardar:', error.message);
    }
};

const agregarProductos=(descripcion)=>{    
    if(!descripcion || descripcion.trim()===''){
        console.error('🚫 Tenes q incluir el producto, precio, cantidad')
        return
    }    
    // separo x guiones los 3 atributos q ingreso
    const partes = descripcion.split('-');
    if (partes.length < 3) {
    console.error('⚠️  Usa un guion medio para separar producto de cantidad y de precio');
    return;
    }
    const inventario=leerArchivo()

    //que ingreso x consola despues del comando
    let producto=partes[0].trim();
    const precio=Number(partes[1].trim());
    const cantidad=Number(partes[2].trim());
    
    //validar debe ingresar un numero
    if(isNaN(precio)|| precio<0){
        console.error('No es un numero valido!!!')
        return
    }
    if(!Number.isInteger(cantidad)|| cantidad<=0){
        console.error('Ingrese la cantidad correcta')
        return
    }

    //agrego un id para despues buscar un producto y actualizar cantidad
    const id=`ID-${Date.now().toString().slice(-5)}-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`;
    /*generador de id toma los ultimos 5 numeros del date now  lo convierte a string guion, genera un numero al azar de 3 digitos si no tiene 3 lo rellena con ceros*/

    ///formateo del producto la marca con mayuscula
    let palabras = producto.split(" ");
    if (palabras.length > 1) {
    palabras[1] = palabras[1].charAt(0).toUpperCase() + palabras[1].slice(1).toLowerCase();
    producto = palabras.join(" ");
    }

    console.log('✅ Producto agregado al inventario')
    const nuevoProducto={id,producto,precio,cantidad}
    inventario.push(nuevoProducto);
    //reutilizo la funcion guardar 🤖
    guardarArchivo(inventario)

    console.log(`⇨ Producto agregado "${producto}" (${id})\n`);    
}

const actualizarCantidad=(args)=>{
    if (!args[1] || !args[2]) {
    console.error('❌ Tenes que pasar id y cantidad');
    return;
    }
  
    const inventario=leerArchivo()
    
    const id = args[1].trim(); // el indice 1 es el id xq 0 es el comando
    const nuevaCantidad = Number(args[2].trim());
  
    //validacion de cantidad
    if (!Number.isInteger(nuevaCantidad) || nuevaCantidad <= 0 ) {
    console.error('❌ La nueva cantidad ingresada no es un numero valido!!');
    return;
    }  

    ////busqueda del producto por id
    let indice=inventario.findIndex(producto=>producto.id===id)
    if(indice=== -1){
      console.log('✖️  Producto no encontrado');
      return;
    }
    inventario[indice].cantidad=nuevaCantidad
    // actualiza el inventario 
    console.log('✅ Inventario actualizado');
    console.log(`➡️  Producto ${inventario[indice].producto} ahora tiene ${nuevaCantidad} cajas/bolsas`);
    //guarda
    guardarArchivo(inventario)
    
}

const ValorTotalInventario=()=>{
    const inventario=leerArchivo()
    if (inventario.length === 0) {
    console.log('\n🚫 El inventario está vacio!!!\n');
    return;
}
    let acumulador=0;
    inventario.forEach((producto,i)=>{
        const subtotal= producto.precio *producto.cantidad
        console.log(`${1+i}. ${producto.producto} Subtotal: ${subtotal} $`)
        acumulador=acumulador + producto.precio *producto.cantidad     
        }) 
        //.toLocaleString('es-AR');para pasar el valor a string con puntos
    console.log(`💰 Valor total del inventario: ${acumulador.toLocaleString('es-AR')} $`);
}

//este bloque no lo pide pero me ayuda a ver los ids + productos
const listarProductos=()=>{
    const inventario=leerArchivo()
    if(inventario.length<=0){
        console.log('No hay productos en el catalogo')
        return
    }
    inventario.sort((a, b) => a.producto.localeCompare(b.producto)); 
    // orden alfabetico de los productos 

    console.log('\t\t\n 🍭🍬  INVENTARIO 🧃\n');
    console.table(inventario);//😍    
}

switch (comando) {
    case 'agregar':
        agregarProductos(descripcion);
        break;
    case 'actualizar':
        actualizarCantidad(args);
        break;
    case 'listar':
        listarProductos();
        break;
    case 'total':
        ValorTotalInventario();
        break;
    default:
        console.log(`
           ☑️  COMANDOS DISPONIBLES:
            ⇒ agregar 'producto - precio - cantidad(cajas/bolsas)'
            ⇒ actualizar 'id - cantidad'
            ⇒ total
            `);

}
