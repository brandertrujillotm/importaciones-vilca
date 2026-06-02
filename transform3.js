const fs = require('fs');

let content = fs.readFileSync('lib/products.ts', 'utf8');

// Add specs to each product
const specsMap = {
  1: ['Pantalla LCD 7"', 'Visión nocturna IR', 'Audio bidireccional', 'Apertura de puerta'],
  2: ['Pantalla 7" TFT LCD', 'Diseño ultradelgado', 'Manos libres', 'Soporta 2 cámaras'],
  3: ['Carcasa metálica', 'Lente gran angular', 'Iluminación LED blanca', 'Resistente al agua (IP65)'],
  4: ['Conexión 2 hilos', 'Audio claro', 'Botón abrepuertas', 'Alimentación 220V'],
  5: ['Frente de aluminio', 'Micrófono omnidireccional', 'Montaje adosable/empotrar', 'Antivandálico'],
  6: ['Pantalla 4.3" alta resolución', 'Botones táctiles', 'Diseño compacto', 'Menú OSD'],
  7: ['Pantalla 4.3" a color', 'Cámara Pinhole', 'Fácil instalación', 'Bajo consumo'],
  8: ['Energía: 1.6 Joules', 'Alcance: 1600m', 'Supervisión de línea', 'Salida para sirena'],
  9: ['Energía: 1.2 Joules', 'Alcance: 800m', 'Detección de caída de voltaje', 'Gabinete plástico'],
  10: ['Energía: 3.0 Joules', 'Alcance: 3000m', 'Microprocesado', 'Control remoto incluido'],
  11: ['4 Botones programables', 'Frecuencia 433 MHz', 'Alcance 100m', 'Batería 12V'],
  12: ['Largo alcance (500m)', 'Antena extensible', 'Diseño ergonómico', 'Alta durabilidad'],
  13: ['Inmunidad a mascotas (25kg)', 'Detección infrarroja', 'Compensación de temperatura', 'Lente Fresnel'],
  14: ['Potencia: 30W', 'Voltaje: 12V DC', 'Sonido exponencial', 'Uso exterior'],
  15: ['Capacidad: 100 usuarios', 'Receptor incorporado', 'Salida de sirena', 'Gabinete metálico'],
  16: ['Capacidad: 500 usuarios', 'Módulo de voz (perifoneo)', 'Registro de eventos', 'Batería de respaldo'],
  17: ['Frecuencia 433 MHz', 'Alta sensibilidad', 'Salida de relé', 'Fácil programación'],
  18: ['Doble botón de pánico', 'Inalámbrico', 'Batería de larga duración', 'Indicador LED'],
  19: ['Gabinete metálico', 'Sirena interior', 'Tamper antisabotaje', 'Espacio para batería'],
  20: ['Conectividad GSM/WiFi', 'App móvil', 'Perifoneo remoto', 'Notificaciones SMS/Push']
};

content = content.replace(/description:\s*'([^']+)'\s*}/g, (match, desc, offset, string) => {
  // Find the id of the current product
  const idMatch = string.substring(offset - 200, offset).match(/id:\s*(\d+)/);
  if (idMatch) {
    const id = parseInt(idMatch[1]);
    const specs = specsMap[id] || ['Especificación 1', 'Especificación 2', 'Especificación 3'];
    const specsString = JSON.stringify(specs);
    return `description: '${desc}',\n    specs: ${specsString}\n  }`;
  }
  return match;
});

fs.writeFileSync('lib/products.ts', content);
