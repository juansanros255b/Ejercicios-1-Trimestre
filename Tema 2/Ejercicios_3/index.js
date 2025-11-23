//Nivel 1 - Creacion y lecturas de fecha
// ===== Fecha actual =====
let fechaActual = new Date();
console.log("Fecha actual:", fechaActual);

// ===== Fecha específica (ejemplo: 15 marzo 2000) =====
// Nota: En JavaScript los meses empiezan desde 0 (enero=0, febrero=1, marzo=2, etc.)
let fechaNacimiento = new Date(2000, 2, 15);
console.log("Fecha de nacimiento:", fechaNacimiento);

// ===== Obtener partes de una fecha =====
console.log("Año:", fechaActual.getFullYear());
console.log("Mes:", fechaActual.getMonth() + 1); // +1 porque los meses van de 0 a 11
console.log("Día del mes:", fechaActual.getDate());
console.log("Día de la semana:", fechaActual.getDay()); // 0=Domingo, 6=Sábado
console.log("Hora:", fechaActual.getHours());
console.log("Minutos:", fechaActual.getMinutes());
console.log("Segundos:", fechaActual.getSeconds());

// ===== Convertir a string =====
console.log("Fecha legible:", fechaActual.toDateString());
console.log("Hora legible:", fechaActual.toTimeString());

//Nivel 2 – Operaciones con fechas
// ===== Sumar días =====
function sumarDias(fecha, dias) {
  let nuevaFecha = new Date(fecha);
  nuevaFecha.setDate(nuevaFecha.getDate() + dias);
  return nuevaFecha;
}

// Ejemplo:
let hoy = new Date();
console.log("Hoy:", hoy.toDateString());
console.log("Hoy + 10 días:", sumarDias(hoy, 10).toDateString());

// ===== Diferencia entre dos fechas =====
// Próximo 31 de diciembre
let finDeAno = new Date(hoy.getFullYear(), 11, 31); // mes 11 = diciembre
let diferenciaMs = finDeAno - hoy; // diferencia en milisegundos
let diferenciaDias = Math.ceil(diferenciaMs / (1000 * 60 * 60 * 24));
console.log("Días hasta fin de año:", diferenciaDias);

// ===== Comparar fechas =====
function compararFechas(fecha1, fecha2) {
  if (fecha1.getTime() < fecha2.getTime()) {
    return "La primera fecha es anterior.";
  } else if (fecha1.getTime() > fecha2.getTime()) {
    return "La primera fecha es posterior.";
  } else {
    return "Ambas fechas son iguales.";
  }
}

// Ejemplo:
let f1 = new Date(2025, 8, 10); // 10 septiembre 2025
let f2 = new Date(2025, 9, 1); // 1 octubre 2025
console.log(compararFechas(f1, f2));

// ===== Primer día del mes =====
function primerDiaDelMes(anio, mes) {
  // mes empieza en 0 = enero, 11 = diciembre
  let fecha = new Date(anio, mes, 1);
  let diasSemana = [
    "Domingo",
    "Lunes",
    "Martes",
    "Miércoles",
    "Jueves",
    "Viernes",
    "Sábado",
  ];
  return diasSemana[fecha.getDay()];
}

// Ejemplo:
console.log("Primer día de septiembre 2025:", primerDiaDelMes(2025, 8));
