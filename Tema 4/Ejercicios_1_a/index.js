/*1. Captura el evento onClick del ratón para que cada vez que suceda se ejecute un alert.*/
window.addEventListener("load", function () {
  document.addEventListener("click", function () {
    alert("Has hecho click con el ratón");
  });
});

/*2. Captura el movimiento del ratón, para que se muestre la posición en la que se
encuentra en cada momento.*/
window.addEventListener("load", function () {
  document.addEventListener("mousemove", function (event) {
    console.log(`Posición del ratón: X=${event.clientX}, Y=${event.clientY}`);
  });
});

/*4. Eventos onMouseMove y onLoad. Debemos ser capaces de dibujar con nuestro ratón
en dos colores diferentes. Para ello primero simularemos que disponemos de un
canvas gráfico: realmente se tratará de una tabla con celdas de pequeño tamaño
(100x100 puede valer). Tu programa creará ese canvas una vez cargada la página
(onLoad). Lo siguiente será detectar el movimiento del ratón sobre las celdas para
pintarlas de un color, el cual será rojo si se mantiene pulsada simultaneamente la
tecla Ctrl y azul si se pulsa Shift. En otro caso no deberá pintarse nada.*/

/*5. Añade las siguientes funcionalidades al ejercicio anterior:
◦ Borrado de lineas con el ratón (mediante la pulsación del botón que tú
decidas)
◦ Borrar por completo el canvas (con un botón).*/
// Espera a que todo el contenido de la ventana (HTML, imágenes, etc.) se cargue completamente
window.addEventListener("load", function () {
  // Crea una tabla vacía
  const table = document.createElement("table");

  // Bucle para crear 10 filas
  for (let i = 0; i < 100; i++) {
    const row = document.createElement("tr"); // Crea una fila (tr)

    // Bucle para crear 10 celdas por cada fila
    for (let j = 0; j < 100; j++) {
      const cell = document.createElement("td"); // Crea una celda (td)

      // Define el tamaño y borde de cada celda
      cell.style.width = "10px";
      cell.style.height = "10px";
      //cell.style.border = "1px solid black";

      // Agrega la celda a la fila actual
      row.appendChild(cell);
    }

    // Agrega la fila completa a la tabla
    table.appendChild(row);
  }

  // Agrega la tabla al cuerpo del documento (para que se vea en la página)
  document.body.appendChild(table);

  // Crea un botón para borrar el "canvas" (tabla)
  const clearButton = document.createElement("button");
  clearButton.textContent = "Borrar Canvas"; // Texto del botón
  document.body.appendChild(clearButton); // Agrega el botón al documento

  // Evento del botón: al hacer clic, limpia todos los colores de las celdas
  clearButton.addEventListener("click", function () {
    const cells = table.getElementsByTagName("td"); // Obtiene todas las celdas
    for (let cell of cells) {
      cell.style.backgroundColor = ""; // Quita el color de fondo
    }
  });

  // Evento sobre la tabla: detecta el movimiento del ratón (mousemove)
  table.addEventListener("mousemove", function (event) {
    // Verifica si el elemento sobre el que se mueve el ratón es una celda (TD)
    if (event.target.tagName === "TD") {
      // Si se mantiene presionada la tecla CTRL, pinta la celda de rojo
      if (event.ctrlKey) {
        event.target.style.backgroundColor = "red";
      }
      // Si se mantiene presionada la tecla SHIFT, pinta la celda de azul
      else if (event.shiftKey) {
        event.target.style.backgroundColor = "blue";
      }
    }
  });

  // Evento sobre la tabla: detecta clics en las celdas
  table.addEventListener("click", function (event) {
    // Si se hace clic en una celda (TD)
    if (event.target.tagName === "TD") {
      const row = event.target.parentNode; // Obtiene la fila que contiene esa celda
      row.parentNode.removeChild(row); // Elimina la fila completa de la tabla
    }
  });
});

/*9. Crea una página web que haciendo uso de eventos permita arrastrar una imagen
haciendo uso del ratón (al pulsar sobre la imagen la voy arrastrando hasta que suelto
el botón).
10.Mejora el ejercicio anterior para que se pueda hacer en una página con un número
cualquiera de imágenes.*/
window.addEventListener("load", function () {
  const images = document.querySelectorAll("img");
  let draggedImage = null;
  images.forEach((img) => {
    img.style.position = "absolute";
    img.addEventListener("mousedown", function (event) {
      draggedImage = img;
    });
  });
  document.addEventListener("mousemove", function (event) {
    if (draggedImage) {
      draggedImage.style.left = event.pageX + "px";
      draggedImage.style.top = event.pageY + "px";
    }
  });
  document.addEventListener("mouseup", function () {
    draggedImage = null;
  });
});
