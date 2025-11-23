window.onload = function () {
  // 1. Caza del color
  const instruccionColor = document.getElementById("instruccionColor");
  const resultadoColor = document.getElementById("resultadoColor");
  const colores = document.querySelectorAll("#cazaColor .color");

  const listaColores = ["rojo", "azul", "amarillo", "verde"];
  let colorObjetivo = "";

  function nuevoColorObjetivo() {
    colorObjetivo =
      listaColores[Math.floor(Math.random() * listaColores.length)];
    instruccionColor.textContent = `Haz clic en el color ${colorObjetivo}`;
    resultadoColor.textContent = "";
  }

  colores.forEach((div) => {
    div.addEventListener("click", () => {
      if (div.classList.contains(colorObjetivo)) {
        resultadoColor.textContent = "✅ ¡Correcto!";
      } else {
        resultadoColor.textContent = "❌ Intenta de nuevo.";
      }
      setTimeout(nuevoColorObjetivo, 1000);
    });
  });

  nuevoColorObjetivo();

  // 2. El botón cambiante
  const botonCambiante = document.getElementById("botonCambiante");

  botonCambiante.addEventListener("mouseover", () => {
    botonCambiante.style.backgroundColor = "#2ecc71";
  });
  botonCambiante.addEventListener("mouseout", () => {
    botonCambiante.style.backgroundColor = "#3498db";
  });
  botonCambiante.addEventListener("click", () => {
    botonCambiante.textContent = "¡Me hiciste clic!";
  });

  // 3. Sigue la instrucción
  const resultadoTecla = document.getElementById("resultadoTecla");
  const textoInstruccion = document.querySelector(
    ".juego:nth-of-type(3) p:first-of-type"
  );

  const letras = ["a", "s", "d", "f", "g", "h", "j", "k", "l"];
  let letraObjetivo = "";

  function nuevaLetra() {
    letraObjetivo = letras[Math.floor(Math.random() * letras.length)];
    textoInstruccion.textContent = `Presiona la tecla "${letraObjetivo.toUpperCase()}"`;
    resultadoTecla.textContent = "";
  }

  document.addEventListener("keydown", (event) => {
    if (event.key.toLowerCase() === letraObjetivo) {
      resultadoTecla.textContent = "✅ ¡Correcto!";
    } else {
      resultadoTecla.textContent = `❌ Esa no era. Era "${letraObjetivo.toUpperCase()}"`;
    }
    setTimeout(nuevaLetra, 1000);
  });

  nuevaLetra();

  // 4. Juego de reflejos
  const reflejo = document.getElementById("reflejo");
  const mensajeReflejo = document.getElementById("mensajeReflejo");
  let puedeClic = false;

  function cambiarColorReflejo() {
    const tiempo = Math.random() * 3000 + 2000;
    setTimeout(() => {
      reflejo.style.background = "green";
      puedeClic = true;
    }, tiempo);
  }

  reflejo.addEventListener("click", () => {
    if (!puedeClic) {
      mensajeReflejo.textContent = "⏱️ Demasiado pronto...";
    } else {
      mensajeReflejo.textContent = "⚡ ¡Reflejos rápidos!";
      reflejo.style.background = "gray";
      puedeClic = false;
      cambiarColorReflejo();
    }
  });

  cambiarColorReflejo();

  // 5. Atrapa el número correcto
  const instruccionNumero = document.getElementById("instruccionNumero");
  const numeros = document.getElementById("numeros");
  const resultadoNumero = document.getElementById("resultadoNumero");

  let numeroObjetivo;
  let puntaje = 0;

  function nuevoNumero() {
    numeroObjetivo = Math.floor(Math.random() * 9) + 1;
    instruccionNumero.textContent = `Haz clic en el número ${numeroObjetivo}`;
    resultadoNumero.textContent = "";
  }

  for (let i = 1; i <= 9; i++) {
    const boton = document.createElement("button");
    boton.textContent = i;
    numeros.appendChild(boton);

    boton.addEventListener("click", () => {
      if (i === numeroObjetivo) {
        puntaje++;
        resultadoNumero.textContent = `✅ ¡Correcto! Puntos: ${puntaje}`;
      } else {
        resultadoNumero.textContent = `❌ Era el ${numeroObjetivo}. Puntos: ${puntaje}`;
      }
      setTimeout(nuevoNumero, 1000);
    });
  }

  nuevoNumero();

  // 6. Simón dice (versión simple)
  const coloresSimon = document.querySelectorAll("#simonColores .color");
  const mensajeSimon = document.getElementById("mensajeSimon");

  let coloresDisponibles = ["rojo", "azul", "amarillo", "verde"];
  let colorActual = coloresDisponibles[Math.floor(Math.random() * 4)];

  function mostrarColor() {
    mensajeSimon.textContent = `Haz clic en el color mostrado.`;
    const colorDiv = document.querySelector(`#simonColores .${colorActual}`);
    colorDiv.style.opacity = 0.3;
    setTimeout(() => (colorDiv.style.opacity = 1), 500);
  }

  coloresSimon.forEach((div) => {
    div.addEventListener("click", () => {
      if (div.classList.contains(colorActual)) {
        mensajeSimon.textContent = "✅ Correcto. ¡Siguiente!";
        colorActual = coloresDisponibles[Math.floor(Math.random() * 4)];
        setTimeout(mostrarColor, 1000);
      } else {
        mensajeSimon.textContent = "❌ Fallaste. Intenta otra vez.";
      }
    });
  });

  mostrarColor();

  // 7. Carrera de botones
  const botonCorrer = document.getElementById("botonCorrer");
  const barra = document.getElementById("barra");
  let progreso = 0;

  botonCorrer.addEventListener("click", () => {
    progreso += 5;
    if (progreso > 100) progreso = 100;
    barra.style.width = progreso + "%";
    if (progreso === 100) {
      botonCorrer.disabled = true;
      botonCorrer.textContent = "¡Llegaste!";
    }
  });
};
