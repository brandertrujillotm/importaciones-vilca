const fs = require('fs');

let content = fs.readFileSync('lib/products.ts', 'utf8');

function enhanceDescription(desc) {
  let d = desc.trim();
  
  // Make descriptions sound more commercial
  d = d.replace(/Portero de Aluminio para Empotrar\. Activa Cerradura Eléctrica\./, 'Elegante portero de aluminio para empotrar. Incluye función para activar cerradura eléctrica.');
  d = d.replace(/Portero de Metal para Adosar\. Sonido Ding Dong\./, 'Resistente portero de metal para adosar. Cuenta con agradable sonido Ding Dong.');
  d = d.replace(/Portero de Aluminio para Empotrar\. Comunicación interna\./, 'Portero de aluminio para empotrar con excelente calidad de audio. Permite comunicación interna fluida.');
  d = d.replace(/Portero de Aluminio para 2 Dptos\. Directo 220V\./, 'Práctico portero de aluminio ideal para 2 departamentos. Conexión directa a 220V.');
  d = d.replace(/Intercom de Oficina\. Directo a 220 v y\/o 4 pilas AA\./, 'Intercomunicador ideal para oficina. Funciona con conexión directa a 220V o con 4 pilas AA.');
  d = d.replace(/Sistema digital codificados\. 11 puntos\./, 'Avanzado sistema digital codificado con capacidad de hasta 11 puntos de comunicación.');
  d = d.replace(/Portero de Aluminio para Empotrar\. Distancia Max\. 100 Mts\./, 'Portero de aluminio para empotrar de largo alcance. Soporta una distancia máxima de 100 metros.');
  d = d.replace(/Mas 2 Intercom Digitales\. Permite 05 Intercom total\./, 'Sistema expandible que incluye 2 intercomunicadores digitales. Permite conectar hasta 5 intercomunicadores en total.');
  d = d.replace(/Portero para edificio básico\./, 'Solución eficiente y segura de portero básico, ideal para edificios residenciales.');
  d = d.replace(/Fuente de 12 voltios\./, 'Fuente de alimentación regulada de 12 voltios, garantizando energía estable y segura.');
  d = d.replace(/Permite 2 intercom por Dpto\./, 'Sistema versátil para edificios que permite conectar hasta 2 intercomunicadores por departamento.');
  d = d.replace(/Portero de edificio adosable\./, 'Práctico portero para edificio con diseño adosable, facilitando su instalación y mantenimiento.');
  d = d.replace(/Intercom de 5 puntos\. Directo 220v\./, 'Intercomunicador de alta fidelidad con 5 puntos de conexión. Funciona directo a 220V.');
  d = d.replace(/Intercom de 1 punto\. Directo 220v\./, 'Intercomunicador sencillo y confiable de 1 punto. Conexión directa a 220V.');
  d = d.replace(/Sistema Codificada\. 900 puntos\./, 'Potente sistema de comunicación codificada, escalable hasta 900 puntos para grandes proyectos.');
  d = d.replace(/Sistema Digital Codificado\. 900 puntos\./, 'Avanzado sistema digital codificado, ideal para conserjerías con capacidad de hasta 900 puntos.');
  d = d.replace(/Sistema de conserjería\. Comunicación interna\./, 'Completo sistema de conserjería diseñado para una comunicación interna clara y sin interrupciones.');
  d = d.replace(/Central Hotelera \/conserjería\. 20 puntos\./, 'Central de comunicación profesional para hoteles y conserjerías, con capacidad de 20 puntos.');
  d = d.replace(/Intercom para Central\./, 'Intercomunicador de alta calidad diseñado específicamente para integrarse con centrales de comunicación.');
  d = d.replace(/Cámara a color con sensor\. Infrarrojo 0\.1 Lux\./, 'Moderno videoportero con cámara a color y sensor infrarrojo de 0.1 Lux para visión nocturna nítida.');
  d = d.replace(/Fuente de 12 voltios para portero\./, 'Fuente de alimentación de 12 voltios diseñada específicamente para garantizar el óptimo funcionamiento de su portero.');
  d = d.replace(/Monitor Adicional\. Conexión por Dpts\./, 'Elegante monitor adicional para ampliar su sistema. Permite conexión independiente por departamentos.');
  d = d.replace(/Monitor Adicional con Memoria SD\./, 'Moderno monitor adicional equipado con ranura para memoria SD, ideal para grabar y almacenar visitas.');
  d = d.replace(/Monitor Adicional\. Conexión por departamento 2\./, 'Monitor adicional de alta resolución. Facilita la conexión y control para un segundo departamento.');
  d = d.replace(/Monitor Adicional Hand Free\./, 'Práctico monitor adicional con tecnología Hand Free (manos libres) para mayor comodidad y seguridad.');
  d = d.replace(/Monitores Adicional con Conexión a wifi\./, 'Innovador monitor adicional con conectividad WiFi, permitiendo el control remoto desde su smartphone.');
  d = d.replace(/Intercom Principal\. Corriente 220v\./, 'Intercomunicador principal de alto rendimiento con conexión directa a corriente de 220V.');
  d = d.replace(/Intercom Adicional p\/Monitor\./, 'Intercomunicador adicional perfectamente compatible con monitores de videoportero para ampliar su red.');
  d = d.replace(/Kit Video Portero 1 Punto\. Portero C\/Cámara Pinhole\./, 'Completo kit de videoportero de 1 punto. Incluye portero con discreta cámara Pinhole de alta resolución.');
  d = d.replace(/Kit Video Portero 1 Punto con Memoria SD\./, 'Kit de videoportero de 1 punto que incluye monitor con soporte para memoria SD, ideal para registrar visitas.');
  d = d.replace(/Kit Video Portero 1 Punto con Memoria SD hasta 16GB\./, 'Avanzado kit de videoportero de 1 punto. Soporta memoria SD de hasta 16GB para máxima seguridad.');
  d = d.replace(/Kit Video Portero 1 Punto HAND FREE\./, 'Moderno kit de videoportero de 1 punto con tecnología Hand Free para una comunicación cómoda y sin manos.');
  d = d.replace(/Kit Video Portero 1 Punto con Conexión a wifi\./, 'Kit de videoportero inteligente de 1 punto con conexión WiFi. Controle el acceso desde cualquier lugar.');
  d = d.replace(/Portero Digital con cámara a color\. Hasta 500 puntos\./, 'Avanzado portero digital equipado con cámara a color. Sistema altamente escalable hasta 500 puntos.');
  d = d.replace(/Central de consejería con pantalla color\./, 'Moderna central de conserjería que integra una nítida pantalla a color para un control visual total.');
  d = d.replace(/Monitor de 4" color táctil\./, 'Elegante monitor de 4 pulgadas con pantalla táctil a color, ofreciendo una interfaz intuitiva y moderna.');
  d = d.replace(/Intercom para Edificio\. Sistema de conserjería\./, 'Intercomunicador diseñado para edificios, perfectamente integrable con sistemas de conserjería profesionales.');
  d = d.replace(/Distribuidor de 4 entradas\./, 'Eficiente distribuidor de señal con 4 entradas, fundamental para organizar redes de intercomunicación.');
  d = d.replace(/Fuente de 17v\./, 'Fuente de alimentación regulada de 17V, proporcionando energía constante y segura para sus equipos.');
  d = d.replace(/Doble llave \+ Botón de Reversible\./, 'Cerradura eléctrica de alta seguridad con doble llave y práctico botón reversible para fácil apertura.');
  d = d.replace(/Doble llave de Reversible\./, 'Robusta cerradura eléctrica equipada con sistema de doble llave reversible para máxima protección.');
  d = d.replace(/Cerradura Eléctrica con Seguro\./, 'Cerradura eléctrica premium que incorpora un seguro adicional, garantizando la máxima protección de su acceso.');
  d = d.replace(/Transformador de 18v - 2 AMP\./, 'Transformador de corriente de 18V y 2 Amperios, diseñado para soportar exigentes sistemas de seguridad.');
  d = d.replace(/Capacidad de 10 000m lineales\. 1\.2 Joule\./, 'Potente electrificador perimetral con capacidad para 10,000 metros lineales y una energía de 1.2 Joules.');
  d = d.replace(/Capacidad para 3000m lineales\. 1\.5 Joule\./, 'Electrificador de alto rendimiento para 3,000 metros lineales, entregando una fuerte descarga de 1.5 Joules.');
  d = d.replace(/Capacidad para 3000m lineales\. 3 Joule\./, 'Máxima seguridad perimetral: electrificador para 3,000 metros lineales con una potente energía de 3 Joules.');
  d = d.replace(/Electrificación de asta 1500m\. 1\.0 Joule\./, 'Confiable electrificador diseñado para cubrir hasta 1,500 metros lineales con una energía de 1.0 Joule.');
  d = d.replace(/Capacidad para 3500m\. 1\.0 Joule\./, 'Electrificador eficiente con capacidad extendida para 3,500 metros lineales y energía de 1.0 Joule.');
  d = d.replace(/Capacidad para 1500m\. 1\.0 Joule\./, 'Solución de seguridad perimetral para 1,500 metros lineales, garantizando protección con 1.0 Joule de energía.');
  d = d.replace(/Capacidad de 800m lineales\. 1\.2 Joule\./, 'Electrificador compacto y potente, ideal para distancias de hasta 800 metros lineales con 1.2 Joules.');
  d = d.replace(/Capacidad de 3000m lineales\. App Hagroy\./, 'Electrificador inteligente para 3,000 metros lineales. Incluye conectividad y control total mediante la App Hagroy.');
  d = d.replace(/Capacidad 1600m lineales\. 1\.6 Joule\./, 'Robusto electrificador perimetral con capacidad para 1,600 metros lineales y una fuerte energía de 1.6 Joules.');
  d = d.replace(/Capacidad de 800m lineales\. 1\.6 Joule\./, 'Electrificador de alta disuasión para 800 metros lineales, entregando un impacto de 1.6 Joules de energía.');
  d = d.replace(/Control remoto de 100m\./, 'Práctico control remoto inalámbrico con un alcance efectivo de hasta 100 metros para su sistema de seguridad.');
  d = d.replace(/Control remoto de 500m\./, 'Control remoto de largo alcance, permitiendo operar su sistema de seguridad desde distancias de hasta 500 metros.');
  d = d.replace(/Sirena de 12V 30W\./, 'Potente sirena de 12V y 30W que emite un sonido altamente disuasivo, ideal para alertar ante cualquier intrusión.');
  d = d.replace(/Batería de 12V 7 Amperios\./, 'Batería de respaldo de 12V y 7 Amperios, asegurando el funcionamiento continuo de su sistema ante cortes de luz.');
  d = d.replace(/Batería de 12V 4 Amperios\./, 'Batería recargable de 12V y 4 Amperios, proporcionando energía de respaldo confiable para sus equipos de seguridad.');
  d = d.replace(/Letrero de advertencia\./, 'Letrero de advertencia de alto contraste y durabilidad, esencial para señalizar zonas protegidas y disuadir intrusos.');
  d = d.replace(/Poste de 1 metro\./, 'Resistente poste de 1 metro de altura, fabricado con materiales duraderos para la instalación de cercos eléctricos.');
  d = d.replace(/Alambre acerado de 2\.5mm x kilo\./, 'Alambre acerado de alta resistencia de 2.5mm de grosor, ideal para el tendido seguro de cercos eléctricos (venta por kilo).');
  d = d.replace(/Alambre tierra #16 x kilo\./, 'Alambre de cobre número 16 para conexiones a tierra, garantizando la seguridad eléctrica de su instalación (venta por kilo).');
  d = d.replace(/Perno con huacha\./, 'Perno de fijación de alta resistencia que incluye huacha, asegurando un anclaje firme y duradero en sus instalaciones.');
  d = d.replace(/Aislador templador\./, 'Aislador templador de policarbonato de alta resistencia, diseñado para mantener la tensión óptima en cercos eléctricos.');
  d = d.replace(/Aislador intermedio\./, 'Aislador intermedio de excelente calidad, fundamental para guiar y aislar el alambre en sistemas de cerco eléctrico.');
  d = d.replace(/Tapas\./, 'Tapas protectoras de alta durabilidad, diseñadas para sellar y proteger los componentes de su sistema de seguridad.');
  d = d.replace(/Cable bujilla x metro\./, 'Cable bujía de alta tensión y excelente aislamiento, indispensable para conexiones seguras en cercos eléctricos (venta por metro).');
  d = d.replace(/Sensor de flexión\./, 'Avanzado sensor de flexión que detecta intentos de manipulación o corte en el cerco, activando la alarma de inmediato.');
  d = d.replace(/Foto eléctrico\./, 'Sensor fotoeléctrico de precisión, ideal para crear barreras invisibles y detectar intrusos de forma perimetral.');
  d = d.replace(/Aro simple\./, 'Aro simple de sujeción fabricado con materiales resistentes, garantizando una instalación firme y segura.');
  d = d.replace(/Aro doble\./, 'Aro doble reforzado para instalaciones que requieren mayor resistencia y soporte en el tendido de cables.');
  d = d.replace(/Electrificador, batería, control y sirena\./, 'Completo kit de seguridad que incluye electrificador de alto rendimiento, batería de respaldo, control remoto y potente sirena.');
  d = d.replace(/Capacidad 500 usuarios\. Perifoneo por llamada\./, 'Avanzada alarma comunitaria para hasta 500 usuarios. Incluye innovadora función de perifoneo mediante llamada telefónica.');
  d = d.replace(/Capacidad 2000 usuarios\. Perifoneo por llamada\./, 'Potente sistema de alarma comunitaria que soporta hasta 2000 usuarios, con función de perifoneo remoto por llamada.');
  d = d.replace(/Panel de activación inalámbrica\. Soporta 64 pulsadores\./, 'Moderno panel de control con activación inalámbrica, capaz de soportar hasta 64 pulsadores para una amplia cobertura.');
  d = d.replace(/Pulsador inalámbrico 4 teclados\. Alcance 500m\./, 'Práctico pulsador inalámbrico de 4 botones con un impresionante alcance de hasta 500 metros para emergencias.');
  d = d.replace(/Pulsador inalámbrico 4 teclados\. Alcance 100m\./, 'Pulsador inalámbrico compacto de 4 botones, ideal para uso residencial con un alcance efectivo de 100 metros.');
  d = d.replace(/Pulsador inalámbrico 4 teclados\. Alcance 1000m\./, 'Pulsador inalámbrico de ultra largo alcance (hasta 1000 metros) con 4 botones, perfecto para grandes comunidades.');
  d = d.replace(/Bocina de 12V 30W\./, 'Bocina exponencial de 12V y 30W que garantiza una excelente propagación del sonido para alertas comunitarias.');
  d = d.replace(/Panel VOX 500, batería, control y alta voz\./, 'Kit integral de alarma vecinal que incluye panel VOX 500, batería de respaldo, control remoto y altavoz para perifoneo.');
  d = d.replace(/Panel vecinal, control, batería y sirena\./, 'Práctico kit de alarma vecinal equipado con panel central, control remoto, batería de respaldo y sirena disuasiva.');
  d = d.replace(/Panel VOX 500, batería, control, sirena y alta voz\./, 'El kit vecinal más completo: incluye panel VOX 500, batería, control remoto, potente sirena y altavoz para perifoneo.');
  d = d.replace(/Receptor inalámbrico, control, sirena, fuente y conector\./, 'Kit básico de seguridad comunitaria que contiene receptor inalámbrico, control remoto, sirena, fuente de poder y conectores.');

  return d;
}

content = content.replace(/description:\s*'([^']+)'/g, (match, desc) => {
  return `description: '${enhanceDescription(desc)}'`;
});

fs.writeFileSync('lib/products.ts', content);
