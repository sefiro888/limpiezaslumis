// Contenido SEO de Limpiezas Lumis: páginas de localidades y guías.
// Tiempos en coche calculados el 23/10/2026 desde el local (C/ Monasterio de Siresa, 34) con OpenStreetMap, sin tráfico.
// Cada localidad tiene texto propio (Google penaliza las páginas casi iguales en las que solo cambia el nombre).
// No se inventan trabajos ni clientes: cuando Lumis confirme trabajos reales en una localidad, se añaden en «trabajosReales».

export const localidades = [
  {
    slug: 'limpieza-utebo', name: 'Utebo', dir: 'oeste', via: 'la A-68 y la N-232', tiempo: 'unos 20–25 minutos',
    intro: 'Utebo es prácticamente una continuación de Zaragoza por el oeste: un municipio grande, con barrios de pisos, zonas de adosados y chalés, comercios en el casco urbano y naves en sus áreas industriales.',
    texto: [
      'En las comunidades de vecinos de Utebo trabajamos con un calendario fijo de portal, escaleras, ascensor y cristales de la entrada, para que la limpieza no dependa de que alguien se acuerde de avisar.',
      'En las zonas de adosados y chalés lo más habitual son los cristales grandes, las terrazas, los toldos y las persianas, que acumulan mucho polvo con el cierzo. Para negocios y naves del municipio adaptamos el horario para no interrumpir la actividad.',
    ],
    tipos: ['Comunidades de vecinos', 'Adosados y chalés', 'Comercios del casco urbano', 'Naves y oficinas'],
    servicios: ['comunidades', 'cristales', 'terrazas', 'toldos', 'oficinas', 'naves'],
    faq: [
      ['¿Hacéis limpiezas periódicas de comunidades en Utebo?', 'Sí. Acordamos con la comunidad la frecuencia (semanal, quincenal o mensual) y las zonas, y mantenemos siempre el mismo día de limpieza.'],
      ['¿Limpiáis cristales de chalés y adosados?', 'Sí, por dentro y por fuera siempre que el acceso sea seguro, hasta unos 3 metros de altura. Incluimos marcos, guías y alféizares.'],
    ],
  },
  {
    slug: 'limpieza-cuarte-de-huerva', name: 'Cuarte de Huerva', dir: 'sur', via: 'la A-23 en dirección Teruel', tiempo: 'unos 15 minutos',
    intro: 'Cuarte de Huerva ha crecido mucho en los últimos años con nuevas urbanizaciones de pisos y viviendas unifamiliares, y tiene una zona industrial y comercial importante junto a la autovía.',
    texto: [
      'En los residenciales nuevos de Cuarte es habitual que la comunidad necesite una limpieza de mantenimiento de portales, garajes y zonas comunes, además de limpiezas a fondo puntuales cuando se entregan viviendas o terminan obras.',
      'En las viviendas unifamiliares solemos encargarnos de cristales, terrazas, toldos y persianas, y en las empresas de la zona industrial de oficinas, naves y vestuarios.',
    ],
    tipos: ['Urbanizaciones nuevas', 'Viviendas unifamiliares', 'Garajes comunitarios', 'Empresas y naves'],
    servicios: ['comunidades', 'garajes', 'cristales', 'pisos-viviendas', 'oficinas', 'naves'],
    faq: [
      ['¿Limpiáis garajes comunitarios en Cuarte de Huerva?', 'Sí: barrido y fregado mecánico del suelo, rampas, accesos, trasteros comunes y eliminación de manchas de aceite en la medida de lo posible.'],
      ['¿Hacéis limpiezas de fin de obra o de entrega de vivienda?', 'Sí. Quitamos el polvo de obra, restos de pintura y silicona de cristales y suelos para que la vivienda quede lista para entrar a vivir.'],
    ],
  },
  {
    slug: 'limpieza-cadrete', name: 'Cadrete', dir: 'sur', via: 'la A-23 en dirección Teruel', tiempo: 'unos 25 minutos',
    intro: 'Cadrete, junto a Cuarte de Huerva, combina el casco del pueblo con urbanizaciones de chalés y viviendas con jardín, muy buscadas por familias que trabajan en Zaragoza.',
    texto: [
      'En las casas con jardín y terraza de Cadrete los trabajos que más se piden son la limpieza de cristales y cerramientos, terrazas, toldos y fachadas a pie de calle, sobre todo al cambiar de estación.',
      'También hacemos limpiezas de mantenimiento de viviendas, cada semana o cada quince días, para quien prefiere dedicar el fin de semana a otra cosa.',
    ],
    tipos: ['Chalés y viviendas con jardín', 'Casco del pueblo', 'Comunidades pequeñas', 'Locales'],
    servicios: ['pisos-viviendas', 'cristales', 'terrazas', 'toldos', 'fachadas', 'persianas'],
    faq: [
      ['¿Limpiáis toldos en Cadrete?', 'Sí. Limpiamos la lona y la estructura con productos adecuados para cada tejido, sin dañar el color ni las costuras.'],
      ['¿Podéis venir cada semana a limpiar la casa?', 'Sí, ofrecemos limpiezas periódicas de vivienda con el día y la frecuencia que mejor te encajen.'],
    ],
  },
  {
    slug: 'limpieza-maria-de-huerva', name: 'María de Huerva', dir: 'sur', via: 'la A-23 en dirección Teruel', tiempo: 'unos 20 minutos',
    intro: 'María de Huerva, en el valle del Huerva, tiene un casco tradicional y varias urbanizaciones de viviendas unifamiliares repartidas por su término municipal.',
    texto: [
      'En las urbanizaciones de María de Huerva las casas suelen tener grandes ventanales, porches y terrazas que se ensucian con el polvo del campo y el viento. Ahí es donde más se nota una limpieza profesional de cristales y exteriores.',
      'En el casco del pueblo limpiamos viviendas, comunidades y pequeños comercios, adaptándonos a los horarios de cada cliente.',
    ],
    tipos: ['Urbanizaciones de chalés', 'Casco urbano', 'Pequeños comercios', 'Comunidades'],
    servicios: ['cristales', 'terrazas', 'pisos-viviendas', 'limpieza-general', 'persianas', 'comunidades'],
    faq: [
      ['¿Os desplazáis a las urbanizaciones de María de Huerva?', 'Sí, a todo el término municipal. La visita para darte el presupuesto es gratis.'],
      ['¿Limpiáis porches y terrazas?', 'Sí: suelos exteriores, barandillas, cerramientos y mobiliario de exterior.'],
    ],
  },
  {
    slug: 'limpieza-la-muela', name: 'La Muela', dir: 'suroeste', via: 'la A-2 en dirección Madrid', tiempo: 'unos 25 minutos',
    intro: 'La Muela está en lo alto de la meseta, junto a la A-2, y combina el pueblo y sus urbanizaciones de chalés con una zona empresarial y logística muy activa.',
    texto: [
      'Para las empresas de la zona industrial y logística de La Muela, como las del área de Centrovía, limpiamos oficinas, vestuarios, comedores de personal y zonas comunes, fuera del horario de trabajo si hace falta.',
      'En las urbanizaciones, el viento de la meseta deja mucho polvo en cristales, terrazas y toldos, así que es habitual programar limpiezas de exteriores cada temporada.',
    ],
    tipos: ['Empresas y naves', 'Oficinas y vestuarios', 'Urbanizaciones de chalés', 'Viviendas del pueblo'],
    servicios: ['oficinas', 'naves', 'limpieza-general', 'cristales', 'terrazas', 'toldos'],
    faq: [
      ['¿Limpiáis oficinas y vestuarios de empresas en La Muela?', 'Sí, con limpiezas diarias, semanales o a medida, y en el horario que menos moleste a la actividad.'],
      ['¿Hacéis limpiezas de cristales en chalés de La Muela?', 'Sí, hasta unos 3 metros de altura y siempre con acceso seguro.'],
    ],
  },
  {
    slug: 'limpieza-villanueva-de-gallego', name: 'Villanueva de Gállego', dir: 'norte', via: 'la A-23 en dirección Huesca', tiempo: 'unos 30 minutos',
    intro: 'Villanueva de Gállego, en la ribera del Gállego y muy bien comunicada con Zaragoza, ha sumado barrios residenciales nuevos a su casco tradicional y cuenta con zona industrial.',
    texto: [
      'En los barrios residenciales de Villanueva limpiamos viviendas y comunidades: portales, escaleras, ascensores, cristales y garajes.',
      'Para comercios, oficinas y naves del municipio ofrecemos limpiezas periódicas con el mismo equipo, para que siempre sepas quién entra en tu negocio.',
    ],
    tipos: ['Barrios residenciales', 'Comunidades y garajes', 'Comercios', 'Naves y oficinas'],
    servicios: ['comunidades', 'garajes', 'pisos-viviendas', 'cristales', 'oficinas', 'naves'],
    faq: [
      ['¿Trabajáis en Villanueva de Gállego?', 'Sí, está a unos 30 minutos de nuestro local en Zaragoza y forma parte de nuestra zona de trabajo habitual.'],
      ['¿Hacéis limpieza de comunidades con calendario fijo?', 'Sí, con el día y la frecuencia que acordemos con la comunidad.'],
    ],
  },
  {
    slug: 'limpieza-zuera', name: 'Zuera', dir: 'norte', via: 'la A-23 en dirección Huesca', tiempo: 'unos 25 minutos',
    intro: 'Zuera, a orillas del Gállego, es una de las localidades más grandes de los alrededores de Zaragoza, con un casco amplio, urbanizaciones y polígonos industriales.',
    texto: [
      'En Zuera trabajamos tanto para particulares como para empresas: limpieza de viviendas y comunidades, cristales, y limpieza de naves, oficinas y vestuarios en las zonas industriales.',
      'Como en el resto de nuestra zona, la visita para darte el presupuesto es gratis y te confirmamos antes el día y la hora.',
    ],
    tipos: ['Casco urbano y comunidades', 'Urbanizaciones', 'Polígonos industriales', 'Comercios'],
    servicios: ['comunidades', 'pisos-viviendas', 'cristales', 'naves', 'oficinas', 'garajes'],
    faq: [
      ['¿Llegáis hasta Zuera?', 'Sí. Está a unos 25 minutos de Zaragoza, dentro de nuestro radio de unos 40 minutos.'],
      ['¿Limpiáis naves industriales en Zuera?', 'Sí: suelos, oficinas de nave, vestuarios, aseos y zonas de descanso.'],
    ],
  },
  {
    slug: 'limpieza-la-puebla-de-alfinden', name: 'La Puebla de Alfindén', dir: 'este', via: 'la A-2 en dirección Barcelona', tiempo: 'unos 15–20 minutos',
    intro: 'La Puebla de Alfindén, al este de Zaragoza, es conocida por su gran zona industrial junto a la A-2, que comparte con el polígono de Malpica, y por sus barrios residenciales en crecimiento.',
    texto: [
      'Muchas empresas de la zona industrial de La Puebla necesitan limpieza de oficinas, vestuarios, comedores y naves, con horarios fuera de turno. Nos adaptamos a ello y trabajamos con un plan fijo.',
      'En las viviendas y comunidades del pueblo limpiamos portales, escaleras, garajes y cristales, con la misma visita y presupuesto gratis que en Zaragoza.',
    ],
    tipos: ['Empresas y naves', 'Oficinas y vestuarios', 'Comunidades', 'Viviendas'],
    servicios: ['naves', 'oficinas', 'limpieza-general', 'desinfeccion-interiores', 'comunidades', 'garajes'],
    faq: [
      ['¿Limpiáis empresas del polígono de La Puebla de Alfindén?', 'Sí: oficinas, naves, vestuarios y comedores, con limpiezas periódicas fuera del horario de trabajo si lo necesitas.'],
      ['¿Hacéis desinfección de zonas comunes?', 'Sí, con productos adecuados para vestuarios, aseos, comedores y superficies de contacto.'],
    ],
  },
  {
    slug: 'limpieza-alagon', name: 'Alagón', dir: 'oeste', via: 'la A-68', tiempo: 'unos 30 minutos',
    intro: 'Alagón, cerca de la confluencia del Jalón con el Ebro, es la cabecera de su comarca, con un casco histórico, mucho comercio y zonas de nuevas viviendas.',
    texto: [
      'En Alagón limpiamos viviendas, comunidades y locales comerciales del centro, incluidos escaparates y cristales a pie de calle.',
      'Para comercios y oficinas proponemos una limpieza periódica que deje el local listo antes de abrir, y para viviendas, limpiezas a fondo puntuales o de mantenimiento.',
    ],
    tipos: ['Comercios y escaparates', 'Viviendas', 'Comunidades', 'Oficinas'],
    servicios: ['cristales', 'limpieza-general', 'pisos-viviendas', 'comunidades', 'oficinas', 'persianas'],
    faq: [
      ['¿Os desplazáis a Alagón?', 'Sí, está a unos 30 minutos de Zaragoza. La visita y el presupuesto son gratis.'],
      ['¿Limpiáis escaparates de comercios?', 'Sí, por dentro y por fuera, con marcos y rótulos a pie de calle.'],
    ],
  },
  {
    slug: 'limpieza-fuentes-de-ebro', name: 'Fuentes de Ebro', dir: 'sureste', via: 'la N-232 en dirección Alcañiz', tiempo: 'unos 25 minutos',
    intro: 'Fuentes de Ebro, río abajo de Zaragoza, combina el casco del pueblo con zonas de viviendas nuevas y actividad industrial.',
    texto: [
      'En Fuentes de Ebro limpiamos viviendas y comunidades, cristales, persianas y garajes, y también oficinas y naves de empresas de la zona.',
      'Como en el resto de nuestra zona, vamos a verlo y te damos el presupuesto gratis y sin compromiso.',
    ],
    tipos: ['Viviendas y comunidades', 'Casco del pueblo', 'Empresas', 'Garajes'],
    servicios: ['pisos-viviendas', 'comunidades', 'cristales', 'persianas', 'garajes', 'naves'],
    faq: [
      ['¿Trabajáis en Fuentes de Ebro?', 'Sí, está dentro de nuestro radio de unos 40 minutos desde Zaragoza.'],
      ['¿Limpiáis persianas?', 'Sí: lamas por las dos caras, guías y cajón cuando es accesible.'],
    ],
  },
];

// ---------- Guías ----------
// Textos orientativos y prácticos. No se dan precios (Lumis trabaja con presupuesto a medida).
export const guias = [
  {
    slug: 'guia-precio-limpieza-comunidad-zaragoza', service: 'comunidades', img: 'comunidades', date: '2026-10-22',
    title: '¿Cuánto cuesta limpiar una comunidad de vecinos en Zaragoza?',
    short: 'Precio de limpieza de comunidades: de qué depende',
    desc: 'De qué depende el precio de la limpieza de una comunidad de vecinos en Zaragoza: tamaño, frecuencia, zonas incluidas y extras. Visita y presupuesto gratis.',
    lead: 'No hay dos comunidades iguales. Te explicamos qué tiene en cuenta una empresa de limpieza para darte precio, para que puedas comparar presupuestos con criterio.',
    sections: [
      ['El tamaño y las zonas incluidas', ['Lo primero es saber qué hay que limpiar: portal, escaleras, rellanos, ascensores, cristales de la entrada, buzones, cuarto de basuras, garaje, trasteros o patio. Cuantas más zonas y plantas, más tiempo de trabajo.', 'Un edificio con un portal y cuatro alturas no se parece en nada a una urbanización con varios portales, piscina y garaje compartido.']],
      ['La frecuencia', ['Una limpieza semanal mantiene la comunidad siempre presentable y cada visita es más rápida. Si la limpieza es quincenal o mensual, cada visita lleva más trabajo porque la suciedad se acumula.', 'Muchas comunidades combinan una limpieza de mantenimiento frecuente con limpiezas a fondo de cristales o garaje varias veces al año.']],
      ['El estado de partida', ['Si la comunidad llevaba tiempo sin limpieza profesional, la primera visita suele ser una limpieza a fondo. Después, el mantenimiento es más sencillo.']],
      ['Los extras', ['Algunos trabajos se presupuestan aparte: limpieza de garaje con máquina, cristales en altura (en Lumis trabajamos hasta unos 3 metros), quitar grafitis de la fachada o limpiezas tras una obra.']],
      ['Cómo pedir un presupuesto que se pueda comparar', ['Pide que el presupuesto detalle las zonas, la frecuencia, el horario y qué productos se usan. Así podrás comparar ofertas de verdad y no solo el precio final.', 'En Lumis vamos a ver la comunidad sin coste, en Zaragoza y hasta 40 minutos alrededor, y te damos un presupuesto cerrado y sin compromiso.']],
    ],
    faq: [
      ['¿Por qué no publicáis precios?', 'Porque cada comunidad es distinta. Preferimos verla y darte un precio cerrado y ajustado, en lugar de una tarifa genérica que luego cambie.'],
      ['¿La visita para el presupuesto se paga?', 'No. En Zaragoza y hasta unos 40 minutos alrededor, la visita y el presupuesto son gratis.'],
    ],
  },
  {
    slug: 'guia-cada-cuanto-limpiar-cristales', service: 'cristales', img: 'real-cristales-local', date: '2026-10-22',
    title: '¿Cada cuánto hay que limpiar los cristales?',
    short: 'Cada cuánto limpiar los cristales de casa o del negocio',
    desc: 'Cada cuánto conviene limpiar los cristales de una vivienda, un comercio o una oficina en Zaragoza, y trucos para que duren limpios más tiempo.',
    lead: 'Depende de dónde estén, de la orientación y del uso. Estas son las frecuencias que mejor funcionan en Zaragoza, con su polvo y su cierzo.',
    sections: [
      ['En casa', ['Por dentro, una limpieza al mes suele ser suficiente para la mayoría de ventanas. Por fuera, cada dos o tres meses, y siempre después de episodios de viento fuerte o lluvia con barro.', 'Las ventanas que dan a calles con mucho tráfico o a obras se ensucian bastante antes.']],
      ['En comercios y escaparates', ['El escaparate es la cara del negocio: lo ideal es limpiarlo por fuera cada semana o cada quince días, y por dentro cuando se cambie la decoración o aparezcan huellas.']],
      ['En oficinas y clínicas', ['Las puertas de entrada y las mamparas de cristal acumulan huellas a diario. Conviene repasarlas en cada limpieza de mantenimiento y hacer una limpieza completa de ventanas cada uno o dos meses.']],
      ['Trucos para que duren limpios', ['No limpies a pleno sol: el producto se seca antes de retirarlo y deja marcas.', 'Usa un paño de microfibra seco para repasar entre limpiezas.', 'Limpia también marcos y guías: si no, la suciedad vuelve al cristal en cuanto llueve.']],
    ],
    faq: [
      ['¿Limpiáis los cristales por fuera?', 'Sí, siempre que el acceso sea seguro y hasta unos 3 metros de altura.'],
      ['¿Hacéis limpiezas periódicas de cristales?', 'Sí, mensuales, trimestrales o con la frecuencia que necesites.'],
    ],
  },
  {
    slug: 'guia-limpieza-fin-de-obra', service: 'limpieza-general', img: 'interiores', date: '2026-10-22',
    title: 'Limpieza de fin de obra: qué incluye y cómo prepararla',
    short: 'Limpieza de fin de obra: qué incluye',
    desc: 'Qué incluye una limpieza de fin de obra o de reforma en Zaragoza, cuándo hacerla y cómo prepararla para entrar a vivir o abrir el negocio cuanto antes.',
    lead: 'Después de una obra o una reforma queda polvo fino en todas partes, restos de pintura, cemento y silicona. Una limpieza de fin de obra deja el espacio listo para usar.',
    sections: [
      ['Cuándo hacerla', ['Cuando los operarios han terminado y han retirado escombros y material. Si todavía quedan remates, el polvo volverá a caer y habrá que repetir parte del trabajo.']],
      ['Qué suele incluir', ['Retirada del polvo de obra de paredes, techos, puertas, enchufes y rodapiés.', 'Limpieza de cristales, marcos y guías, quitando restos de pintura, cinta y silicona.', 'Limpieza a fondo de suelos según el material.', 'Cocina y baños: azulejos, sanitarios, grifería y muebles por dentro y por fuera.', 'Persianas y rejillas de ventilación.']],
      ['Cómo prepararla', ['Avisa de qué materiales hay (tipo de suelo, mármol, madera, encimeras) para usar los productos adecuados y no dañar nada.', 'Si se puede, deja agua y luz disponibles: facilitan mucho el trabajo.']],
      ['Cuánto se tarda', ['Depende de los metros y del tipo de obra. Una reforma de cocina no es lo mismo que una vivienda entera recién entregada. Con una visita o unas fotos te damos el tiempo estimado y el presupuesto.']],
    ],
    faq: [
      ['¿Hacéis limpiezas de fin de obra en viviendas y locales?', 'Sí, en Zaragoza y hasta unos 40 minutos alrededor.'],
      ['¿Quitáis restos de pintura de los cristales?', 'Sí, con cuidado de no rayar el cristal ni dañar los marcos.'],
    ],
  },
  {
    slug: 'guia-como-quitar-grafitis-fachada', service: 'fachadas', img: 'fachadas', date: '2026-10-22',
    title: 'Cómo quitar un grafiti de una fachada sin dañarla',
    short: 'Cómo quitar grafitis de una fachada',
    desc: 'Qué hay que tener en cuenta para quitar un grafiti de una fachada, una persiana o un portal en Zaragoza sin dañar la superficie.',
    lead: 'Un grafiti se puede quitar casi siempre, pero el método depende del material. Hacerlo mal puede dejar manchas o dañar la superficie para siempre.',
    sections: [
      ['Actúa pronto', ['Cuanto antes se limpia una pintada, más fácil es quitarla: la pintura todavía no ha penetrado del todo en los poros del material.']],
      ['Cada superficie necesita su método', ['Las superficies lisas (persianas metálicas, puertas, cristal, azulejo) suelen admitir productos decapantes suaves.', 'La piedra, el ladrillo visto y el hormigón son porosos: la pintura entra en el material y hay que trabajar con más cuidado para no dejar una mancha fantasma.', 'Las superficies pintadas de la fachada pueden perder su propio color si se usa un producto demasiado agresivo.']],
      ['Errores frecuentes', ['Frotar con disolventes sin probar antes en una zona pequeña.', 'Usar agua a mucha presión sobre piedra o ladrillo blandos: puede erosionar la superficie.', 'Mezclar productos químicos.']],
      ['Cuándo llamar a profesionales', ['Si el grafiti es grande, está en una superficie porosa o en una fachada protegida, lo mejor es que lo valore un profesional. En Lumis trabajamos a pie de calle y hasta unos 3 metros de altura, y vamos a verlo gratis.']],
    ],
    faq: [
      ['¿Quitáis grafitis de persianas de comercios?', 'Sí, y también de puertas, portales y fachadas a pie de calle.'],
      ['¿Se puede quitar un grafiti de ladrillo visto?', 'En la mayoría de los casos sí, aunque en materiales muy porosos puede quedar un ligero rastro. Te lo decimos antes de empezar.'],
    ],
  },
  {
    slug: 'guia-limpieza-gimnasios', service: 'gimnasios', img: 'real-gimnasio-sala', date: '2026-10-22',
    title: 'Limpieza de gimnasios: zonas, frecuencia e higiene',
    short: 'Limpieza de gimnasios: qué zonas y cada cuánto',
    desc: 'Cómo organizar la limpieza de un gimnasio o centro deportivo en Zaragoza: zonas críticas, frecuencia y consejos de higiene para socios y monitores.',
    lead: 'En un gimnasio la limpieza no es solo imagen: es salud y una de las primeras cosas que valoran los socios. Así organizamos la limpieza de un centro deportivo.',
    sections: [
      ['Las zonas críticas', ['Vestuarios, duchas y aseos: humedad, calor y mucho uso. Necesitan limpieza y desinfección diaria.', 'Máquinas y material: agarres, asientos, mancuernas y esterillas están en contacto directo con la piel.', 'Recepción, pasillos y salas de actividades: suelos, espejos y cristales.']],
      ['La frecuencia que funciona', ['Limpieza diaria fuera del horario de apertura o en las horas de menos uso.', 'Repaso de vestuarios en las horas punta si el centro tiene mucha afluencia.', 'Limpieza a fondo periódica de suelos técnicos, espejos y cristales.']],
      ['Higiene entre limpiezas', ['Poner a disposición de los socios papel y desinfectante para las máquinas.', 'Ventilar las salas después de cada clase.', 'Revisar a diario el estado de duchas y desagües.']],
      ['Cómo trabajamos en Lumis', ['Adaptamos el horario al del centro para no molestar a los socios y usamos productos adecuados para cada superficie, desde el suelo técnico hasta el tapizado de las máquinas.']],
    ],
    faq: [
      ['¿Limpiáis gimnasios fuera del horario de apertura?', 'Sí, a primera hora, a mediodía o por la noche, según te convenga.'],
      ['¿Desinfectáis las máquinas?', 'Sí, agarres, asientos y superficies de contacto, con productos que no dañan el tapizado.'],
    ],
  },
];
