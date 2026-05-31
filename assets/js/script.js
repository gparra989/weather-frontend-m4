document.addEventListener("DOMContentLoaded", function() {
  const cols = document.querySelectorAll(".tarjeta");

  // Mapeo de títulos a páginas
  const rutas = {
    "Santiago": "./assets/contents/santiago.html",
    "Valparaiso": "./assets/contents/valparaiso.html",
    "Concepción": "./assets/contents/concepcion.html",
    "Antofagasta": "./assets/contents/antofagasta.html",
    "Arica": "./assets/contents/arica.html",
    "Iquique": "./assets/contents/iquique.html",
    "La Serena": "./assets/contents/laserena.html",
    "Temuco": "./assets/contents/temuco.html",
    "Punta Arenas": "./assets/contents/puntaarenas.html",
    "Puerto Montt": "./assets/contents/puertomontt.html"
  };

  cols.forEach(col => {
    col.addEventListener("click", function() {
      const titulo = col.querySelector("h5").textContent.trim();

      if (rutas[titulo]) {
        window.location.href = rutas[titulo];
      } else {
        alert("No hay página definida para: " + titulo);
      }
    });
  });
});



const ciudades = [
  {
    id: 1, 
    nombre: "Santiago",
    tempMax: "25",
    tempMin: "15",
    estadoActual: "Soleado",
    pronosticoSemanal: [
      {dia: "Lunes", min: "15", max: "25", estado: "Soleado"},
      {dia: "Martes", min: "12", max: "20", estado: "Lluvias ligeras"},
      {dia: "Miércoles", min: "14", max: "22", estado: "Parcialmente nublado"},
      {dia: "Jueves", min: "11", max: "18", estado: "Tormentas"},
      {dia: "Viernes", min: "13", max: "21", estado: "Nublado"},
      {dia: "Sábado", min: "17", max: "28", estado: "Caluroso"},
      {dia: "Domingo", min: "16", max: "24", estado: "Parcialmente Soleado"}
    ]
  },
  {
    id: 2, 
    nombre: "Valparaiso",
    tempMax: "20",
    tempMin: "12",
    estadoActual: "Lluvias ligeras",
    pronosticoSemanal: [
      {dia: "Lunes", min: "15", max: "25", estado: "Soleado"},
      {dia: "Martes", min: "12", max: "20", estado: "Lluvias ligeras"},
      {dia: "Miércoles", min: "14", max: "22", estado: "Parcialmente nublado"},
      {dia: "Jueves", min: "11", max: "18", estado: "Tormentas"},
      {dia: "Viernes", min: "13", max: "21", estado: "Nublado"},
      {dia: "Sábado", min: "17", max: "28", estado: "Caluroso"},
      {dia: "Domingo", min: "16", max: "24", estado: "Parcialmente Soleado"}
    ]
  },
  {
    id: 3, 
    nombre: "Antofagasta",
    tempMax: "22",
    tempMin: "14",
    estadoActual: "Parcialmente nublado",
    pronosticoSemanal: [
      {dia: "Lunes", min: "15", max: "25", estado: "Soleado"},
      {dia: "Martes", min: "12", max: "20", estado: "Lluvias ligeras"},
      {dia: "Miércoles", min: "14", max: "22", estado: "Parcialmente nublado"},
      {dia: "Jueves", min: "11", max: "18", estado: "Tormentas"},
      {dia: "Viernes", min: "13", max: "21", estado: "Nublado"},
      {dia: "Sábado", min: "17", max: "28", estado: "Caluroso"},
      {dia: "Domingo", min: "16", max: "24", estado: "Parcialmente Soleado"}
    ]
  },
  {
    id: 4, 
    nombre: "Arica",
    tempMax: "18",
    tempMin: "11",
    estadoActual: "Tormentas",
    pronosticoSemanal: [
      {dia: "Lunes", min: "15", max: "25", estado: "Soleado"},
      {dia: "Martes", min: "12", max: "20", estado: "Lluvias ligeras"},
      {dia: "Miércoles", min: "14", max: "22", estado: "Parcialmente nublado"},
      {dia: "Jueves", min: "11", max: "18", estado: "Tormentas"},
      {dia: "Viernes", min: "13", max: "21", estado: "Nublado"},
      {dia: "Sábado", min: "17", max: "28", estado: "Caluroso"},
      {dia: "Domingo", min: "16", max: "24", estado: "Parcialmente Soleado"}
    ]
  },
  {
    id: 5, 
    nombre: "Concepción",
    tempMax: "21",
    tempMin: "13",
    estadoActual: "Nublado",
    pronosticoSemanal: [
      {dia: "Lunes", min: "15", max: "25", estado: "Soleado"},
      {dia: "Martes", min: "12", max: "20", estado: "Lluvias ligeras"},
      {dia: "Miércoles", min: "14", max: "22", estado: "Parcialmente nublado"},
      {dia: "Jueves", min: "11", max: "18", estado: "Tormentas"},
      {dia: "Viernes", min: "13", max: "21", estado: "Nublado"},
      {dia: "Sábado", min: "17", max: "28", estado: "Caluroso"},
      {dia: "Domingo", min: "16", max: "24", estado: "Parcialmente Soleado"}
    ]
  },
  {
    id: 6, 
    nombre: "Iquique",
    tempMax: "28",
    tempMin: "17",
    estadoActual: "Caluroso",
    pronosticoSemanal: [
      {dia: "Lunes", min: "15", max: "25", estado: "Soleado"},
      {dia: "Martes", min: "12", max: "20", estado: "Lluvias ligeras"},
      {dia: "Miércoles", min: "14", max: "22", estado: "Parcialmente nublado"},
      {dia: "Jueves", min: "11", max: "18", estado: "Tormentas"},
      {dia: "Viernes", min: "13", max: "21", estado: "Nublado"},
      {dia: "Sábado", min: "17", max: "28", estado: "Caluroso"},
      {dia: "Domingo", min: "16", max: "24", estado: "Parcialmente Soleado"}
    ]
  },
  {
    id: 7, 
    nombre: "La Serena",
    tempMax: "24",
    tempMin: "16",
    estadoActual: "Parcialmente soleado",
    pronosticoSemanal: [
      {dia: "Lunes", min: "15", max: "25", estado: "Soleado"},
      {dia: "Martes", min: "12", max: "20", estado: "Lluvias ligeras"},
      {dia: "Miércoles", min: "14", max: "22", estado: "Parcialmente nublado"},
      {dia: "Jueves", min: "11", max: "18", estado: "Tormentas"},
      {dia: "Viernes", min: "13", max: "21", estado: "Nublado"},
      {dia: "Sábado", min: "17", max: "28", estado: "Caluroso"},
      {dia: "Domingo", min: "16", max: "24", estado: "Parcialmente Soleado"}
    ]
  },
  {
    id: 8, 
    nombre: "Temuco",
    tempMax: "25",
    tempMin: "15",
    estadoActual: "Soleado",
    pronosticoSemanal: [
      {dia: "Lunes", min: "15", max: "25", estado: "Soleado"},
      {dia: "Martes", min: "12", max: "20", estado: "Lluvias ligeras"},
      {dia: "Miércoles", min: "14", max: "22", estado: "Parcialmente nublado"},
      {dia: "Jueves", min: "11", max: "18", estado: "Tormentas"},
      {dia: "Viernes", min: "13", max: "21", estado: "Nublado"},
      {dia: "Sábado", min: "17", max: "28", estado: "Caluroso"},
      {dia: "Domingo", min: "16", max: "24", estado: "Parcialmente Soleado"}
    ]
  },
  {
    id: 9, 
    nombre: "Puerto Montt",
    tempMax: "21",
    tempMin: "13",
    estadoActual: "Nublado",
    pronosticoSemanal: [
      {dia: "Lunes", min: "15", max: "25", estado: "Soleado"},
      {dia: "Martes", min: "12", max: "20", estado: "Lluvias ligeras"},
      {dia: "Miércoles", min: "14", max: "22", estado: "Parcialmente nublado"},
      {dia: "Jueves", min: "11", max: "18", estado: "Tormentas"},
      {dia: "Viernes", min: "13", max: "21", estado: "Nublado"},
      {dia: "Sábado", min: "17", max: "28", estado: "Caluroso"},
      {dia: "Domingo", min: "16", max: "24", estado: "Parcialmente Soleado"}
    ]
  },
  {
    id: 10, 
    nombre: "Punta Arenas",
    tempMax: "28",
    tempMin: "17",
    estadoActual: "Caluroso",
    pronosticoSemanal: [
      {dia: "Lunes", min: "15", max: "25", estado: "Soleado"},
      {dia: "Martes", min: "12", max: "20", estado: "Lluvias ligeras"},
      {dia: "Miércoles", min: "14", max: "22", estado: "Parcialmente nublado"},
      {dia: "Jueves", min: "11", max: "18", estado: "Tormentas"},
      {dia: "Viernes", min: "13", max: "21", estado: "Nublado"},
      {dia: "Sábado", min: "17", max: "28", estado: "Caluroso"},
      {dia: "Domingo", min: "16", max: "24", estado: "Parcialmente Soleado"}
    ]
  }
]


const iconosPorEstado = {
  "Soleado": "bi-sun-fill text-warning",
  "Parcialmente soleado": "bi-cloud-sun-fill text-secondary",
  "Parcialmente nublado": "bi-cloud-sun-fill text-secondary",
  "Nublado": "bi-cloud-fill text-secondary",
  "Lluvias ligeras": "bi-cloud-drizzle-fill text-info",
  "Tormentas": "bi-cloud-lightning-rain-fill text-primary",
  "Caluroso": "bi-thermometer-high text-danger"
};

const app = document.getElementById("contenedor_tarjetas");

let contenidoHTML = "";

for (let i = 0; i < ciudades.length; i++){
  const ciudad = ciudades[i];

  const clasesIcono = iconosPorEstado[ciudad.estadoActual] || "bi-question-circle text-muted";
  
  contenidoHTML += `<div class="tarjeta">
              <div class="card text-center shadow-lg" id="${ciudad.nombre}">
                <div class="card-body">
                  <h5 class="card-title">${ciudad.nombre}</h5>
                  <i class="bi ${clasesIcono} display-4"></i>
                  <p class="card-text mt-2 tarjeta_description">${ciudad.estadoActual}</p>
                  <p class="fw-bold tarjeta_temp">${ciudad.tempMax}°C / ${ciudad.tempMin}°C</p>
                </div>
              </div>
            </div>`;
}

app.innerHTML = contenidoHTML;

















