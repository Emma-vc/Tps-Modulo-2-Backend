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
    try {
        fs.writeFileSync(rutaArchivo, JSON.stringify(data, null, 2), 'utf8');
    } catch (error) {
        console.error('❌ Error al guardar:', error.message);
    }
};
