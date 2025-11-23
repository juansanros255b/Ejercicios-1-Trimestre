//1. Crear un array con los nombres de 5 frutas e imprimir la primera y última.
//Métodos: length, acceso por índice [ ].
const frutas = ["manzana", "banana", "cereza", "naranja", "uva"];

console.log("Primera fruta:", frutas[0]);
console.log("Última fruta:", frutas[frutas.length - 1]);

//2. Añadir y eliminar elementos al inicio y al final del array.
//Métodos: push(), pop(), unshift(), shift().
frutas.push("kiwi"); // Añadir al final
console.log("Después de push:", frutas);
frutas.pop(); // Eliminar del final
console.log("Después de pop:", frutas);
frutas.unshift("fresa"); // Añadir al inicio
console.log("Después de unshift:", frutas);
frutas.shift(); // Eliminar del inicio
console.log("Después de shift:", frutas);

//3. Recorrer un array e imprimir sus elementos.
//Métodos: for, for...of, forEach().
console.log("Recorrer con for:");
for (let i = 0; i < frutas.length; i++) {
  console.log(frutas[i]);
}
console.log("Recorrer con for...of:");
for (const fruta of frutas) {
  console.log(fruta);
}
console.log("Recorrer con forEach:");
frutas.forEach((fruta) => console.log(fruta));

//4. Buscar un elemento en un array de números.
//Métodos: indexOf(), includes().
const numeros = [10, 20, 30, 40, 50];
const buscarNumero = 30;
console.log("Index of", buscarNumero, ":", numeros.indexOf(buscarNumero));
console.log("Includes", buscarNumero, ":", numeros.includes(buscarNumero));
const buscarNumeroNoExistente = 60;
console.log(
  "Index of",
  buscarNumeroNoExistente,
  ":",
  numeros.indexOf(buscarNumeroNoExistente)
);
console.log(
  "Includes",
  buscarNumeroNoExistente,
  ":",
  numeros.includes(buscarNumeroNoExistente)
);

//5. Concatenar arrays y mostrar el resultado.
//Métodos: concat(), spread operator ....
const masNumeros = [60, 70, 80];
const concatenado1 = numeros.concat(masNumeros);
console.log("Concatenado con concat():", concatenado1);
const concatenado2 = [...numeros, ...masNumeros];
console.log("Concatenado con spread operator:", concatenado2);

//6. Duplicar los valores de un array numérico.
//Método: map().
const numerosDuplicados = numeros.map((num) => num * 2);
console.log("Números duplicados:", numerosDuplicados);

//7. Filtrar los números pares de un array.
//Método: filter().
const numerosPares = numeros.filter((num) => num % 2 === 0);
console.log("Números pares:", numerosPares);

//8. Sumar todos los valores de un array.
//Método: reduce().
const sumaTotal = numeros.reduce((acum, num) => acum + num, 0);
console.log("Suma total:", sumaTotal);

//9. Ordenar un array de nombres alfabéticamente y en orden inverso.
//Métodos: sort(), reverse().
const nombres = ["Carlos", "Ana", "Luis", "Beatriz", "David"];
const nombresOrdenados = [...nombres].sort();
console.log("Nombres ordenados alfabéticamente:", nombresOrdenados);
const nombresOrdenadosInverso = [...nombres].sort().reverse();
console.log("Nombres ordenados en orden inverso:", nombresOrdenadosInverso);

//10. Convertir un array en una cadena de texto separada por comas.
//Método: join().
const cadenaNombres = nombres.join(", ");
console.log("Cadena de nombres:", cadenaNombres);

//11. Dividir una cadena de texto en un array.
//Método: split().
const texto = "manzana,banana,cereza,naranja,uva";
const arrayFrutas = texto.split(",");
console.log("Array de frutas desde cadena:", arrayFrutas);

//12. Eliminar duplicados de un array.
//Métodos: filter(), indexOf(), o Set.
const arrayConDuplicados = [1, 2, 2, 3, 4, 4, 5];
const sinDuplicados = arrayConDuplicados.filter(
  (item, index) => arrayConDuplicados.indexOf(item) === index
);
console.log("Array sin duplicados (filter):", sinDuplicados);

//13. Encontrar el número mayor y menor en un array.
//Métodos: Math.max(), Math.min(), spread operator ....
const numeroMayor = Math.max(...numeros);
const numeroMenor = Math.min(...numeros);
console.log("Número mayor:", numeroMayor);
console.log("Número menor:", numeroMenor);

//14. Aplanar un array de arrays.
//Ejemplo: [[1,2],[3,4]] → [1,2,3,4]
//Método: flat().
const arrayDeArrays = [
  [1, 2],
  [3, 4],
  [5, 6],
];
const arrayAplanado = arrayDeArrays.flat();
console.log("Array aplanado:", arrayAplanado);

//15. Contar cuántas veces aparece un elemento en un array.
//Métodos: reduce() o forEach().
const arrayParaContar = [1, 2, 3, 2, 4, 2, 5];
const elementoAContar = 2;
const contador = arrayParaContar.reduce((accum, item) => {
  return item === elementoAContar ? accum + 1 : accum;
}, 0);
console.log(`El elemento ${elementoAContar} aparece ${contador} veces.`);

//16. Transformar un array de objetos en un array de una sola propiedad.
//Método: map().
const personas = [
  { nombre: "Ana", edad: 23 },
  { nombre: "Luis", edad: 30 },
];
// Resultado esperado: ["Ana", "Luis"]
const nombresPersonas = personas.map((persona) => persona.nombre);
console.log("Nombres de personas:", nombresPersonas);

//17. Combinar dos arrays (por ejemplo, de nombres y edades) en uno de objetos.
//Método: map().
const edades = [23, 30];
// Resultado esperado: [{nombre: "Ana", edad: 23}, {nombre: "Luis", edad: 30}]
const personasCombinadas = nombresPersonas.map((nombre, index) => ({
  nombre,
  edad: edades[index],
}));
console.log("Personas combinadas:", personasCombinadas);

//18. Ordenar un array de objetos según una propiedad.
const usuarios = [
  { nombre: "Ana", edad: 25 },
  { nombre: "Luis", edad: 30 },
  { nombre: "Marta", edad: 20 },
];
usuarios.sort((a, b) => a.edad - b.edad);
console.log("Usuarios ordenados por edad:", usuarios);

//19. Extraer elementos únicos y ordenarlos de menor a mayor.
//Métodos: Set, sort().
const arrayConRepetidos = [5, 3, 8, 3, 1, 5, 7];
const elementosUnicosOrdenados = [...new Set(arrayConRepetidos)].sort(
  (a, b) => a - b
);
console.log("Elementos únicos y ordenados:", elementosUnicosOrdenados);

//20. Usar encadenado de métodos: Dado un array de números, debes calcular la suma de los cuadrados de los números pares.
//Métodos: map(), filter(), reduce() en cadena
const numerosParaEncadenar = [1, 2, 3, 4, 5];
const sumaCuadradosPares = numerosParaEncadenar
  .filter((num) => num % 2 === 0)
  .map((num) => num ** 2)
  .reduce((accum, num) => accum + num, 0);
console.log("Suma de los cuadrados de los números pares:", sumaCuadradosPares);
