{
  //Nivel 1 – Conversión y propiedades básicas

  //1. Conversión a número

  document.write(Number("123")); // 123
  document.write(Number("3.14")); // 3.14
  document.write(Number("abc")); // No es un número

  document.write(parseInt("123")); // 123
  document.write(parseInt("3.14")); // 3
  document.write(parseInt("abc")); // No es un número

  document.write(parseFloat("123")); // 123
  document.write(parseFloat("3.14")); // 3.14
  document.write(parseFloat("abc")); // No es un número

  //Number: convierte a número, pero si no es un número devuelve NaN
  //parseInt: convierte a número entero, es decir, no escribe lo despues de las comas, si no es un número devuelve NaN
  //parseFloat: convierte a número decimal, pero si no es un número devuelve NaN

  //2. Comprobar si es entero
  function compEntero(num) {
    return Number.isInteger(num);
  }

  document.write(Number.isInteger(10)); // Si es entero
  document.write(Number.isInteger(3.5)); // No es entero
  document.write(Number.isInteger("5")); // No es entero

  //3. Not a Number
  //Vamos a usar isNaN() para comprobar si un valor es NaN
  console.log(Number.isNaN(NaN)); // Si que lo es
  console.log(Number.isNaN("hello")); // No lo es
  console.log(Number.isNaN(undefined)); // No lo es
  console.log(Number.isNaN(0 / 0)); // Si que lo es
  console.log(Number.isNaN(parseInt("abc"))); // Si que lo es

  //4. Valores infinitos
  document.write(1 / 0 + "<br>"); // Infinito
  document.write(Number.isFinite(1 / 0)); // No es finito
}

{
  //Nivel 2 – Métodos de instancia

  //1. Número con decimales fijos
  let pi = 3.141592;

  document.write(pi.toFixed(2) + "<br>"); // 3.14
  document.write(pi.toFixed(4) + "<br>"); // 3.1416
  document.write(pi.toFixed(6) + "<br>"); // 3.141592

  //2. Representación exponencial
  let num = 123456;

  document.write(num.toExponential(2) + "<br>"); // 1.23e+5

  //3. Conversión a string con base
  let valor = 255;

  document.write(valor.toString(2) + "<br>"); // Binario: 11111111
  document.write(valor.toString(8) + "<br>"); // Octal: 377
  document.write(valor.toString(16) + "<br>"); // Hexadecimal: ff

  //4. Precisión controlada
  let n = 123.456789;

  document.write(n.toPrecision(4) + "<br>");
  document.write(n.toPrecision(7) + "<br>");
}

{
  //Nivel 3.Retos aplicados

  function validarNumero(cadena) {
    let num = Number(cadena);

    if (isNaN(num)) {
      return "No es un número válido<br>";
    } else if (Number.isInteger(num)) {
      return "Es un número entero<br>";
    } else {
      return "Es un número decimal<br>";
    }
  }

  document.write(validarNumero("123") + "<br>");
  document.write(validarNumero("3.14") + "<br>");
  document.write(validarNumero("abc") + "<br>");
}
