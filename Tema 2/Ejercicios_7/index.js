// 1. Generador de matrículas aleatorias
// Crea un generador que devuelva matrículas tipo ABC-1234 con letras y números aleatorios.
{
  function generarMatricula() {
    const letras = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numeros = "0123456789";
    let letrasMatricula = "";
    let numerosMatricula = "";
    for (let i = 0; i < 3; i++) {
      letrasMatricula += letras.charAt(
        Math.floor(Math.random() * letras.length)
      );
    }
    for (let i = 0; i < 4; i++) {
      numerosMatricula += numeros.charAt(
        Math.floor(Math.random() * numeros.length)
      );
    }
    return `${letrasMatricula}-${numerosMatricula}`;
  }

  console.log(generarMatricula());
}

// 2. Simulador de dados múltiples
// Simula lanzar n dados de m caras. Devuelve un string con los resultados y su suma total.
{
  function lanzarDados(n, m) {
    let resultados = [];
    let suma = 0;
    for (let i = 0; i < n; i++) {
      const tiro = Math.floor(Math.random() * m) + 1;
      resultados.push(tiro);
      suma += tiro;
    }
    return `${resultados.join(", ")} → total ${suma}`;
  }

  console.log(lanzarDados(3, 6)); // ejemplo
}

// 3. Generador de identificadores únicos
// Genera un string alfanumérico aleatorio de 16 caracteres usando Math.random.
{
  function generarIdUnico() {
    const chars =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let id = "";
    for (let i = 0; i < 16; i++) {
      id += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return id;
  }

  console.log(generarIdUnico());
}

// 4. Validador de contraseñas
// Valida si cumple: 8 caracteres, una mayúscula, un número, un símbolo especial.
{
  function validarPassword(password) {
    let errores = [];
    if (password.length < 8) errores.push("Debe tener al menos 8 caracteres");
    if (!/[A-Z]/.test(password))
      errores.push("Debe tener al menos una mayúscula");
    if (!/[0-9]/.test(password)) errores.push("Debe tener al menos un número");
    if (!/[^A-Za-z0-9]/.test(password))
      errores.push("Debe tener al menos un símbolo especial");
    return errores.length === 0
      ? "Contraseña válida"
      : `No cumple: ${errores.join(", ")}`;
  }

  console.log(validarPassword("Pass123!"));
}

// 5. Compresor de texto (RLE)
// "aaabbcddd" → "a3b2c1d3"
{
  function comprimirRLE(texto) {
    let resultado = "";
    let contador = 1;
    for (let i = 0; i < texto.length; i++) {
      if (texto[i] === texto[i + 1]) {
        contador++;
      } else {
        resultado += texto[i] + contador;
        contador = 1;
      }
    }
    return resultado;
  }

  console.log(comprimirRLE("aaabbcddd"));
}

// 6. Decodificador de texto (RLE)
// "a3b2c1d3" → "aaabbcddd"
{
  function descomprimirRLE(texto) {
    let resultado = "";
    for (let i = 0; i < texto.length; i += 2) {
      let letra = texto[i];
      let cantidad = parseInt(texto[i + 1]);
      resultado += letra.repeat(cantidad);
    }
    return resultado;
  }

  console.log(descomprimirRLE("a3b2c1d3"));
}

// 7. Juego: adivina el número con intentos limitados
// Genera un número aleatorio entre 1 y 100. El usuario tiene 7 intentos.
{
  function juegoAdivinaNumero() {
    const numeroSecreto = Math.floor(Math.random() * 100) + 1;
    let intentos = 7;

    return function (intento) {
      if (intentos <= 0)
        return "Se acabaron los intentos. El número era " + numeroSecreto;
      intentos--;
      if (intento === numeroSecreto)
        return "¡Ganaste! El número era " + numeroSecreto;
      if (intento < numeroSecreto)
        return `Más alto. Intentos restantes: ${intentos}`;
      if (intento > numeroSecreto)
        return `Más bajo. Intentos restantes: ${intentos}`;
    };
  }

  const juego = juegoAdivinaNumero();
  console.log(juego(50)); // ejemplo intento
}

// 8. Generador de tarjetas de crédito falsas
// Genera un número válido según el algoritmo de Luhn en formato "####-####-####-####".
{
  function generarTarjetaCredito() {
    let numeros = [];
    for (let i = 0; i < 15; i++) {
      numeros.push(Math.floor(Math.random() * 10));
    }

    // calcular dígito de control con algoritmo de Luhn
    let suma = 0;
    for (let i = 0; i < 15; i++) {
      let num = numeros[14 - i];
      if (i % 2 === 0) {
        num *= 2;
        if (num > 9) num -= 9;
      }
      suma += num;
    }
    let digitoControl = (10 - (suma % 10)) % 10;
    numeros.push(digitoControl);

    let numeroTarjeta = numeros.join("");
    return numeroTarjeta.match(/.{1,4}/g).join("-");
  }

  console.log(generarTarjetaCredito());
}

// 9. Analizador de dataset en texto
// "10 20 30 40 50 60" → promedio, mediana, desviación estándar
{
  function analizarDataset(texto) {
    const numeros = texto.split(" ").map(Number);
    const promedio = numeros.reduce((a, b) => a + b, 0) / numeros.length;
    const ordenados = [...numeros].sort((a, b) => a - b);
    const mitad = Math.floor(ordenados.length / 2);
    const mediana =
      ordenados.length % 2 === 0
        ? (ordenados[mitad - 1] + ordenados[mitad]) / 2
        : ordenados[mitad];
    const varianza =
      numeros.reduce((acc, val) => acc + Math.pow(val - promedio, 2), 0) /
      numeros.length;
    const desviacion = Math.sqrt(varianza);

    return { promedio, mediana, desviacion };
  }

  console.log(analizarDataset("10 20 30 40 50 60"));
}

// 10. Juego de ahorcado simple
// Palabra oculta, muestra estado con "_", actualiza con cada intento.
{
  function juegoAhorcado(palabra) {
    let estado = "_".repeat(palabra.length).split("");

    return function (letra) {
      let acierto = false;
      for (let i = 0; i < palabra.length; i++) {
        if (palabra[i].toLowerCase() === letra.toLowerCase()) {
          estado[i] = palabra[i];
          acierto = true;
        }
      }
      return acierto
        ? estado.join(" ")
        : `Letra incorrecta. ${estado.join(" ")}`;
    };
  }

  const ahorcado = juegoAhorcado("javascript");
  console.log(ahorcado("j")); // ejemplo
  console.log(ahorcado("a")); // ejemplo
}
