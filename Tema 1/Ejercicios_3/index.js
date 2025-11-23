//1: Use un bucle for para mostrar los números del 1 al 10 en consola.
{
  let numero = 0;
  for (let i = 1; i <= 10; i++) {
    console.log(i);
  }
}

//2: Use un bucle for para sumar todos los números del 1 al 5.
//   Muestra el resultado en consola.
{
  let suma = 0;
  for (let i = 1; i <= 5; i++) {
    suma += i;
  }
  console.log("La suma es:", suma);
}

//3: Guarde un número en una variable.
//   Use un bucle for para mostrar su tabla de multiplicar del 1 al 10.
{
  let numero = 3;
  for (let i = 0; i <= 10; i++) {
    console.log(numero + "x" + i + "=" + numero * i);
  }
}

//4: Use un bucle while para contar de 10 a 1.
//   Muestra cada número en consola.
{
  let numero = 10;
  while (numero != 0) {
    console.log(numero);
    numero--;
  }
}

//5: Use un bucle while para sumar números comenzando desde 1 hasta que la suma sea mayor o igual a 20.
//   Muestra la suma final.
{
  let numero = 1;
  let suma = 0;
  while (suma < 20) {
    suma += numero; // acumula la suma
    numero++; // avanza al siguiente número
  }
  console.log("La suma final es: " + suma);
}

//6: Pida un valor (puede ser una variable simulando entrada).
//   Use un bucle do-while para repetir hasta que la contraseña sea "1234".
//   Muestra un mensaje "Contraseña correcta" cuando termine.
{
  let numero;
  do {
    numero = Number(prompt("Dime un numero: "));
  } while (numero != "1234");
  if (numero == "1234") console.log("Contraseña correcta");
}

//7: Use un bucle do-while para contar del 1 al 5.
//   Muestra los números en consola.
{
  let numero = 1;
  do {
    console.log(numero);
    numero++;
  } while (numero <= 5);
}
