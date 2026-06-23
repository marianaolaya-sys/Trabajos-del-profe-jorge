// 1 ejercicio// 
let diasSemana = [
  "lunes", 
  "martes", 
  "miércoles", 
  "jueves", 
  "viernes", 
  "sábado", 
  "domingo"
];

let numeroUsuario = prompt("Ingresa un número entre 1 y 7:");
numeroUsuario = Number(numeroUsuario); 

if (isNaN(numeroUsuario) || numeroUsuario < 1 || numeroUsuario > 7) {
  console.log("El dato ingresado no es válido. Debes escribir un número entre 1 y 7.");
} else {
  
  let diaSeleccionado = diasSemana[numeroUsuario - 1];
  
  console.log(`El día correspondiente al número ${numeroUsuario} es: ${diaSeleccionado}`);
}
//2 ejecicio

let numeros = [5, 12, 3, 8, 20, 2];
let sumaTotal = 0;

for (let i = 0; i < numeros.length; i++) {
  sumaTotal = sumaTotal + numeros[i];
}

console.log("La suma de todos los números es:", sumaTotal);
 
// 3 ejecicio

let numeros = [];
let datoIngresado;

while (true) {
  datoIngresado = prompt("Ingresa un número (escribe 0 o algo que no sea número para terminar):");

  if (isNaN(datoIngresado) || Number(datoIngresado) === 0) {
    break;
  }

  let numero = Number(datoIngresado);
  numeros.push(numero);
}

console.log("Array de números ingresados:", numeros);

let cantidadPares = 0;
let cantidadImpares = 0;

for (let i = 0; i < numeros.length; i++) {
  if (numeros[i] % 2 === 0) {
    cantidadPares++;
  } else {
    cantidadImpares++;
  }
}

console.log("Cantidad de números pares:", cantidadPares);
