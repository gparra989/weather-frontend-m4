const ciudades = [
  {
    id: 1,
    nombre: "Santiago",
    tempMax: 25,
    tempMin: 15,
    estadoActual: "Soleado",
    pronosticoSemanal: [
      { dia: "Lunes", min: 15, max: 25, estado: "Soleado" },
      { dia: "Martes", min: 12, max: 20, estado: "Lluvias ligeras" },
      { dia: "Miércoles", min: 14, max: 22, estado: "Parcialmente nublado" },
      { dia: "Jueves", min: 11, max: 18, estado: "Tormentas" },
      { dia: "Viernes", min: 13, max: 21, estado: "Nublado" },
      { dia: "Sábado", min: 17, max: 28, estado: "Caluroso" },
      { dia: "Domingo", min: 16, max: 24, estado: "Parcialmente soleado" }
    ]
  },
  {
    id: 2,
    nombre: "Valparaiso",
    tempMax: 20,
    tempMin: 12,
    estadoActual: "Lluvias ligeras",
    pronosticoSemanal: [
      { dia: "Lunes", min: 15, max: 25, estado: "Soleado" },
      { dia: "Martes", min: 12, max: 20, estado: "Lluvias ligeras" },
      { dia: "Miércoles", min: 14, max: 22, estado: "Parcialmente nublado" },
      { dia: "Jueves", min: 11, max: 18, estado: "Tormentas" },
      { dia: "Viernes", min: 13, max: 21, estado: "Nublado" },
      { dia: "Sábado", min: 17, max: 28, estado: "Caluroso" },
      { dia: "Domingo", min: 16, max: 24, estado: "Parcialmente soleado" }
    ]
  },
  {
    id: 3,
    nombre: "Antofagasta",
    tempMax: 22,
    tempMin: 14,
    estadoActual: "Parcialmente nublado",
    pronosticoSemanal: [
      { dia: "Lunes", min: 15, max: 25, estado: "Soleado" },
      { dia: "Martes", min: 12, max: 20, estado: "Lluvias ligeras" },
      { dia: "Miércoles", min: 14, max: 22, estado: "Parcialmente nublado" },
      { dia: "Jueves", min: 11, max: 18, estado: "Tormentas" },
      { dia: "Viernes", min: 13, max: 21, estado: "Nublado" },
      { dia: "Sábado", min: 17, max: 28, estado: "Caluroso" },
      { dia: "Domingo", min: 16, max: 24, estado: "Parcialmente soleado" }
    ]
  },
  {
    id: 4,
    nombre: "Arica",
    tempMax: 18,
    tempMin: 11,
    estadoActual: "Tormentas",
    pronosticoSemanal: [
      { dia: "Lunes", min: 15, max: 25, estado: "Soleado" },
      { dia: "Martes", min: 12, max: 20, estado: "Lluvias ligeras" },
      { dia: "Miércoles", min: 14, max: 22, estado: "Parcialmente nublado" },
      { dia: "Jueves", min: 11, max: 18, estado: "Tormentas" },
      { dia: "Viernes", min: 13, max: 21, estado: "Nublado" },
      { dia: "Sábado", min: 17, max: 28, estado: "Caluroso" },
      { dia: "Domingo", min: 16, max: 24, estado: "Parcialmente soleado" }
    ]
  },
  {
    id: 5,
    nombre: "Concepción",
    tempMax: 21,
    tempMin: 13,
    estadoActual: "Nublado",
    pronosticoSemanal: [
      { dia: "Lunes", min: 15, max: 25, estado: "Soleado" },
      { dia: "Martes", min: 12, max: 20, estado: "Lluvias ligeras" },
      { dia: "Miércoles", min: 14, max: 22, estado: "Parcialmente nublado" },
      { dia: "Jueves", min: 11, max: 18, estado: "Tormentas" },
      { dia: "Viernes", min: 13, max: 21, estado: "Nublado" },
      { dia: "Sábado", min: 17, max: 28, estado: "Caluroso" },
      { dia: "Domingo", min: 16, max: 24, estado: "Parcialmente soleado" }
    ]
  },
  {
    id: 6,
    nombre: "Iquique",
    tempMax: 28,
    tempMin: 17,
    estadoActual: "Caluroso",
    pronosticoSemanal: [
      { dia: "Lunes", min: 15, max: 25, estado: "Soleado" },
      { dia: "Martes", min: 12, max: 20, estado: "Lluvias ligeras" },
      { dia: "Miércoles", min: 14, max: 22, estado: "Parcialmente nublado" },
      { dia: "Jueves", min: 11, max: 18, estado: "Tormentas" },
      { dia: "Viernes", min: 13, max: 21, estado: "Nublado" },
      { dia: "Sábado", min: 17, max: 28, estado: "Caluroso" },
      { dia: "Domingo", min: 16, max: 24, estado: "Parcialmente soleado" }
    ]
  },
  {
    id: 7,
    nombre: "La Serena",
    tempMax: 24,
    tempMin: 16,
    estadoActual: "Parcialmente soleado",
    pronosticoSemanal: [
      { dia: "Lunes", min: 15, max: 25, estado: "Soleado" },
      { dia: "Martes", min: 12, max: 20, estado: "Lluvias ligeras" },
      { dia: "Miércoles", min: 14, max: 22, estado: "Parcialmente nublado" },
      { dia: "Jueves", min: 11, max: 18, estado: "Tormentas" },
      { dia: "Viernes", min: 13, max: 21, estado: "Nublado" },
      { dia: "Sábado", min: 17, max: 28, estado: "Caluroso" },
      { dia: "Domingo", min: 16, max: 24, estado: "Parcialmente soleado" }
    ]
  },
  {
    id: 8,
    nombre: "Temuco",
    tempMax: 25,
    tempMin: 15,
    estadoActual: "Soleado",
    pronosticoSemanal: [
      { dia: "Lunes", min: 15, max: 25, estado: "Soleado" },
      { dia: "Martes", min: 12, max: 20, estado: "Lluvias ligeras" },
      { dia: "Miércoles", min: 14, max: 22, estado: "Parcialmente nublado" },
      { dia: "Jueves", min: 11, max: 18, estado: "Tormentas" },
      { dia: "Viernes", min: 13, max: 21, estado: "Nublado" },
      { dia: "Sábado", min: 17, max: 28, estado: "Caluroso" },
      { dia: "Domingo", min: 16, max: 24, estado: "Parcialmente soleado" }
    ]
  },
  {
    id: 9,
    nombre: "Puerto Montt",
    tempMax: 21,
    tempMin: 13,
    estadoActual: "Nublado",
    pronosticoSemanal: [
      { dia: "Lunes", min: 15, max: 25, estado: "Soleado" },
      { dia: "Martes", min: 12, max: 20, estado: "Lluvias ligeras" },
      { dia: "Miércoles", min: 14, max: 22, estado: "Parcialmente nublado" },
      { dia: "Jueves", min: 11, max: 18, estado: "Tormentas" },
      { dia: "Viernes", min: 13, max: 21, estado: "Nublado" },
      { dia: "Sábado", min: 17, max: 28, estado: "Caluroso" },
      { dia: "Domingo", min: 16, max: 24, estado: "Parcialmente soleado" }
    ]
  },
  {
    id: 10,
    nombre: "Punta Arenas",
    tempMax: 28,
    tempMin: 17,
    estadoActual: "Caluroso",
    pronosticoSemanal: [
      { dia: "Lunes", min: 15, max: 25, estado: "Soleado" },
      { dia: "Martes", min: 12, max: 20, estado: "Lluvias ligeras" },
      { dia: "Miércoles", min: 14, max: 22, estado: "Parcialmente nublado" },
      { dia: "Jueves", min: 11, max: 18, estado: "Tormentas" },
      { dia: "Viernes", min: 13, max: 21, estado: "Nublado" },
      { dia: "Sábado", min: 17, max: 28, estado: "Caluroso" },
      { dia: "Domingo", min: 16, max: 24, estado: "Parcialmente soleado" }
    ]
  }
]




const iconosPorEstado = {
  "soleado": "bi-sun-fill text-warning",
  "parcialmente soleado": "bi-cloud-sun-fill text-secondary",
  "parcialmente nublado": "bi-cloud-sun-fill text-secondary",
  "nublado": "bi-cloud-fill text-secondary",
  "lluvias ligeras": "bi-cloud-drizzle-fill text-info",
  "tormentas": "bi-cloud-lightning-rain-fill text-primary",
  "caluroso": "bi-thermometer-high text-danger"
};



document.addEventListener("DOMContentLoaded", function () {
  const cols = document.querySelectorAll(".ciudadActual");
  const app_semanal = document.getElementById("pronostico_semanal");
  const app_estadistica_semanal = document.getElementById("estadistica_semanal");

  let semanalHTML = "";
  let estadisticaHTML = "";
  let minT = 0;
  let maxT = 0;
  let promedioTempMin = 0;
  let promedioTempMax = 0;
  let estadoSoledado = 0;
  let estadoNublado = 0;


  for (let i = 0; i < cols.length; i++) {
    
    
    const elementoH1 = cols[i].querySelector("h1");


    if (!elementoH1) continue;

    
    const textoHTML = elementoH1.innerText.toLowerCase().trim();

  
    const ciudadEncontrada = ciudades.find(c => c.nombre.toLowerCase().trim() === textoHTML);

    const minimas = ciudadEncontrada.pronosticoSemanal.map(dia => dia.min);
    const maximas = ciudadEncontrada.pronosticoSemanal.map(dia => dia.max);

  
  const minAbsoluta = Math.min(...minimas);
  const maxAbsoluta = Math.max(...maximas);

  
    if (ciudadEncontrada) {
      let pronostico_semanal = ciudadEncontrada.pronosticoSemanal;

      for (let j = 0; j < pronostico_semanal.length; j++) {
        const diaClima = pronostico_semanal[j];

        const estadoNormalizado = diaClima.estado.toLowerCase().trim();
        const clasesIcono = iconosPorEstado[estadoNormalizado] || "bi-question-circle text-muted";


        if (estadoNormalizado == "soleado" || estadoNormalizado == "caluroso" || estadoNormalizado == "parcialmente soleado") {
  estadoSoledado++;
} else {
  estadoNublado++;  
}


        minT += diaClima.min;
        maxT += diaClima.max;

        semanalHTML += `<div class="tarjeta">
              <div class="card text-center shadow-lg">
                <div class="card-body">
                  <h5 class="card-title">${diaClima.dia}</h5>
                  <i class="bi ${clasesIcono} display-4"></i>
                  <p class="card-text mt-2 tarjeta_description">${diaClima.estado}</p>
                  <p class="fw-bold tarjeta_temp">${diaClima.max}°C / ${diaClima.min}°C</p>
                </div>
              </div>
            </div>`;
      }


        // promedio de las temperarutas
        promedioTempMin = Math.round(minT / ciudadEncontrada.pronosticoSemanal.length);
        promedioTempMax = Math.round(maxT / ciudadEncontrada.pronosticoSemanal.length);

      estadisticaHTML = `<div class="tarjeta">
              <div class="card text-center shadow-lg">
                <div class="card-body">
                  <h5 class="card-title">Promedio de temperaturas:</h5>
                  <p class="card-text mt-2 tarjeta_description">Minima: ${minAbsoluta}</p>
                  <p class="card-text mt-2 tarjeta_description"> Máxima: ${maxAbsoluta}</p>
                  <p class="card-text mt-2 tarjeta_description"> Promedio Minima: ${promedioTempMin}</p>
                  <p class="card-text mt-2 tarjeta_description"> Promedio Máxima: ${promedioTempMax}</p>
                   <p class="card-text mt-2 tarjeta_description"> 
                    Estado Semanal: ${estadoSoledado > estadoNublado ? 'Soleado' : 'Nublado'}
                  </p>
                </div>
              </div>
            </div>`;

       
    }
  }

  
  app_semanal.innerHTML = semanalHTML;
  app_estadistica_semanal.innerHTML = estadisticaHTML;
});






