//Ejercicio 1: Suma de números
let num1 = Number(prompt("Ingrese el primer número"));
let num2 = Number(prompt("Ingrese el segundo número"));

// Tu código aquí para mostrar suma, resta, multiplicación y división
console.log("Suma:" + (num1 + num2));
console.log("Resta:" + (num1 - num2));
console.log("Multiplicacion:" + num1 * num2);
console.log("Division:" + num1 / num2);

//Ejercicio 2: Determinar par o impar
let numero = Number(prompt("Ingrese un número"));

// Usa un condicional para determinar si es par o impar
if (numero % 2 == 0) {
  console.log("Es par");
} else {
  console.log("Es impar");
}

//Ejercicio 3: Mayor de tres números
let a = Number(prompt("Número 1"));
let b = Number(prompt("Número 2"));
let c = Number(prompt("Número 3"));

// Escribe un condicional para encontrar el mayor
if (a >= b && a >= c) {
  console.log("El mayor es: " + a);
} else if (b >= a && b >= c) {
  console.log("El mayor es: " + b);
} else {
  console.log("El mayor es: " + c);
}

//Ejercicio 4: Tabla de multiplicar
let num = Number(prompt("Ingrese un número"));

// Usa un bucle for para mostrar la tabla de multiplicar
for (let i = 1; i <= 10; i++) {
  console.log(num + " x " + i + " = " + num * i);
}

//Ejercicio 5: Suma de números del 1 al N
let N = Number(prompt("Ingrese un número"));
let suma = 0;

// Usa un bucle for y una variable acumuladora para sumar
for (let i = 1; i <= N; i++) {
  suma += i; // acumulamos
}
console.log("La suma de 1 hasta " + N + " es: " + suma);

//Ejercicio 6: Contador de números positivos y negativos
let positivos = 0;
let negativos = 0;

for (let i = 0; i < 5; i++) {
  let num = Number(prompt(`Ingrese el número ${i + 1}`));

  // Incrementa positivos o negativos según corresponda
  if (num > 0) {
    positivos++;
  } else {
    negativos++;
  }
}
console.log(`Numeros positivos: ${positivos} y numeros negativos ${negativos}`);
{
  //Ejercicio 7: Número primo
  let num = Number(prompt("Ingrese un número"));
  let esPrimo = true;

  // Usa un bucle para verificar si es divisible por algún número menor que él
  if (num <= 1) {
    esPrimo = false; // los números <= 1 no son primos
  } else {
    for (let i = 2; i < num; i++) {
      if (num % i === 0) {
        esPrimo = false;
      }
    }
  }

  if (esPrimo) {
    console.log(num + " es primo");
  } else {
    console.log(num + " NO es primo");
  }
}

{
  //Ejercicio 8: Factorial de un número
  let numero = Number(prompt("Ingrese un número"));
  let factorial = 1;

  // Calcula el factorial con un bucle
  for (let i = 1; i <= numero; i++) {
    factorial *= i; // acumulamos la multiplicación
  }

  console.log("El factorial de " + numero + " es: " + factorial);
}

{
  //Ejercicio 9: Números pares hasta N
  let N = Number(prompt("Ingrese un número"));
  // Usa un bucle y el operador % para imprimir los pares
  for (let i = 1; i <= N; i++) {
    if (i % 2 === 0) {
      // si es divisible entre 2
      console.log(i);
    }
  }
}

{
  //Ejercicio 10: Adivina el número
  let numeroSecreto = Math.floor(Math.random() * 10) + 1;
  let intento;

  while (intento != numeroSecreto) {
    intento = Number(prompt("Adivina el número entre 1 y 10"));
    // Indica si el intento es mayor, menor o correcto
    if (intento > numeroSecreto) {
      console.log("El número secreto es menor.");
    } else if (intento < numeroSecreto) {
      console.log("El número secreto es mayor.");
    } else {
      console.log("¡Correcto! El número secreto era " + numeroSecreto);
    }
  }
}
