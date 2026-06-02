const fs = require('fs');

let content = fs.readFileSync('lib/products.ts', 'utf8');

const newSpecs = {
  1: ['Pantalla LCD 7"', 'Visión nocturna', 'Apertura de chapa eléctrica', 'Intercomunicador manos libres'],
  8: ['Energía de salida 1.5 Joules', 'Alcance 1600m lineales', '2 zonas de alarma'],
  15: ['Capacidad 100 usuarios', 'Activación por llamada/SMS', 'App móvil', 'Salida de sirena potente']
};

content = content.replace(/id:\s*(\d+),[\s\S]*?specs:\s*\[([\s\S]*?)\]/g, (match, id, oldSpecs) => {
  const specs = newSpecs[parseInt(id)];
  if (specs) {
    const specsString = JSON.stringify(specs);
    return match.replace(`[${oldSpecs}]`, specsString);
  }
  return match;
});

fs.writeFileSync('lib/products.ts', content);
