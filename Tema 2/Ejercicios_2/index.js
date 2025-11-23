{
  //Nivel 1 - Basicos
  //1. Número absoluto
  function valorAbsoluto(num) {
    // Math.abs(x) devuelve el valor absoluto de un número
    return Math.abs(num);
  }
  console.log("Valor absoluto de -15:", valorAbsoluto(-15));

  //2. Redondeo simple
  let numero = 7.6;

  console.log("Número original:", numero);

  // Math.round(x) → redondea al entero más cercano
  console.log("Redondeado (Math.round):", Math.round(numero));

  // Math.ceil(x) → redondea hacia arriba (al entero mayor)
  console.log("Redondeo por exceso (Math.ceil):", Math.ceil(numero));

  // Math.floor(x) → redondea hacia abajo (al entero menor)
  console.log("Redondeo por defecto (Math.floor):", Math.floor(numero));

  //3. Potencias y raíces
  // Math.pow(base, exponente) → devuelve base ^ exponente
  let potencia = Math.pow(5, 3);

  // Math.sqrt(x) → devuelve la raíz cuadrada
  let raiz = Math.sqrt(81);

  console.log("5^3 =", potencia);
  console.log("Raíz cuadrada de 81 =", raiz);

  //4. Valor máximo y mínimo
  let numeros = [10, -5, 3, 99, 42];

  // Math.max(...array) → devuelve el número más grande
  let maximo = Math.max(...numeros);

  // Math.min(...array) → devuelve el número más pequeño
  let minimo = Math.min(...numeros);

  console.log("Array:", numeros);
  console.log("Valor máximo:", maximo);
  console.log("Valor mínimo:", minimo);
}

{
  //Nivel 2 – Aleatoriedad
  //5. Número aleatorio entre 0 y 1
  let aleatorio = Math.random();

  console.log("Número aleatorio entre 0 y 1:", aleatorio);

  //6. Dado virtual (1–6)
  // Simulación de un lanzamiento de dado (valores entre 1 y 6)
  let dado = Math.floor(Math.random() * 6) + 1;

  console.log("El dado muestra:", dado);

  //7. Número aleatorio en un rango
  // Función que devuelve un número entero aleatorio en el rango [min, max]
  function numeroAleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  // Ejemplo de uso:
  console.log("Número aleatorio entre 1 y 10:", numeroAleatorio(1, 10));
  console.log("Número aleatorio entre 50 y 100:", numeroAleatorio(50, 100));
}

{
  //Nivel 3 – Trigonometría y logaritmos
  {
    //8. Seno y coseno
    // Convertir grados a radianes
    let grados = 45;
    let radianes = grados * (Math.PI / 180);

    // Calcular seno y coseno
    let seno = Math.sin(radianes);
    let coseno = Math.cos(radianes);

    console.log("Ángulo en grados:", grados);
    console.log("Ángulo en radianes:", radianes);
    console.log("Seno de 45°:", seno);
    console.log("Coseno de 45°:", coseno);
  }

  //9. Tangente y arco tangente
  // Convertir 60° a radianes
  let grados = 60;
  let radianes = grados * (Math.PI / 180);

  // Calcular tangente
  let tangente = Math.tan(radianes);

  console.log("Tangente de 60°:", tangente);

  //10. Logaritmos
  // Calcular el logaritmo natural de 10
  let numero = 10;
  let logaritmoNatural = Math.log(numero);

  console.log("Logaritmo natural de 10:", logaritmoNatural);
}

//Nivel 4 - Retos Aplicados
//11
numAleat = Math.floor(Math.random() * 100) + 1;
numJug = 0;
while (numAleat !== numJug) {
  if (numJug == 0) {
    numJug = Number(prompt("Adivina el número entre 1 y 100:"));
  }
  if (numJug < numAleat) {
    numJug = Number(prompt("Demasiado Bajo. Adivina el número entre 1 y 100:"));
  } else {
    numJug = Number(prompt("Demasiado Alto. Adivina el número entre 1 y 100:"));
  }
  if (numJug === numAleat) {
    console.log("¡Felicidades! Has adivinado el número.");
  }
}

//12
function distanciaEntrePuntos(x1, y1, x2, y2) {
  const distancia = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
  console.log("La distancia entre los puntos es: " + distancia);
}
// Ejemplo
distanciaEntrePuntos(3, 4, 7, 1);
//13
function girarRuleta() {
  const numeroGanador = Math.floor(Math.random() * 36) + 1;
  console.log("El número ganador es: " + numeroGanador);
}

// Ejemplo
girarRuleta();

//14
//14
function generarContraseña(longitud) {
  const caracteres =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let contraseña = "";
  for (let i = 0; i < longitud; i++) {
    const indiceAleatorio = Math.floor(Math.random() * caracteres.length);
    contraseña += caracteres.charAt(indiceAleatorio);
  }
  console.log("Contraseña generada: " + contraseña);
}
// Ejemplo
generarContraseña(8);
