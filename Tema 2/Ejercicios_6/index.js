// Información del navegador
document.getElementById("navegador").textContent = navigator.userAgent;
document.getElementById("idioma").textContent = navigator.language;
document.getElementById("plataforma").textContent = navigator.platform;
document.getElementById("resolucion").textContent =
  screen.width + " x " + screen.height;

// URL actual
document.getElementById("url").textContent = window.location.href;

// Información de la pantalla
document.getElementById("resTotal").textContent =
  screen.width + " x " + screen.height;
document.getElementById("resDisponible").textContent =
  screen.availWidth + " x " + screen.availHeight;
document.getElementById("orientacion").textContent = screen.orientation.type;
document.getElementById("colorDepth").textContent = screen.colorDepth + " bits";
document.getElementById("pixelDepth").textContent = screen.pixelDepth + " bits";

// Botón de redirección
document.getElementById("btnRedirect").addEventListener("click", function () {
  window.open("https://developer.mozilla.org/es/docs/Web/API/Window", "_blank");
});
