/* Ejercicio 4: Validación de Contraseña
Crea un script que solicite al usuario una contraseña y la valide. 
Si la contraseña es "secreto123", muestra un mensaje de acceso concedido.
De lo contrario, muestra un mensaje de acceso denegado. */

const readline = require('readline-sync');

const password = readline.questionNewPassword('Ingresa tu contraseña: ', {
  min: 4,                      // mínimo de caracteres
  max: 10,                     // máximo
  confirmMessage: 'Confirma tu contraseña: ', // pedir confirmación
  unmatchMessage: 'La contraseña no coincide', // mensaje si no coinciden   
});

if(password==='secreto123'){
    console.log('✅ Acceso concedido')
}else{
    console.log('× Contrasena Invalida × \n \tAcceso Denegado!!!')
}