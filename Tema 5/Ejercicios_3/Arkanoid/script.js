let velocidadX = 3;
let velocidadY = -3;
let x = 450;
let y = 550;
let posicionBarra = 400;

window.onload = () => {
  const bola = document.getElementById("bola");
  const barra = document.getElementById("barra");
  const campo = document.querySelector(".campo_juego");

  setInterval(() => {
    x += velocidadX;
    y += velocidadY;
    bola.style.left = x + "px";
    bola.style.top = y + "px";
    const maxX = campo.clientWidth - bola.offsetWidth;
    const maxY = campo.clientHeight - bola.offsetHeight;
    // rebote paredes
    if (x >= maxX || x <= 0) velocidadX *= -1;
    if (y <= 0) velocidadY *= -1;

    // rebote barra
    const topBarra = barra.offsetTop;
    const anchoBarra = barra.offsetWidth;
    if (
      y + bola.offsetHeight >= topBarra &&
      y <= topBarra + barra.offsetHeight &&
      x + bola.offsetWidth >= posicionBarra &&
      x <= posicionBarra + anchoBarra &&
      velocidadY > 0
    ) {
      velocidadY *= -1;
    }
    // bola fuera del campo (game over)
    if (y >= maxY) {
      bola.remove();
    }
  }, 16);

  // mover barra
  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft" && posicionBarra > 0) {
      posicionBarra -= 20;
    }
    if (
      e.key === "ArrowRight" &&
      posicionBarra < campo.clientWidth - barra.offsetWidth
    ) {
      posicionBarra += 20;
    }

    barra.style.left = posicionBarra + "px";
  });
};
