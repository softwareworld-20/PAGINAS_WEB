// Contenido divulgativo de la página. Los textos están en español y se consumen desde App.jsx.

export const hero = {
  title: 'Océano vivo',
  hint: 'Desliza para descubrir la vida marina',
  eyebrow: 'Un viaje bajo la superficie',
  overlayTitle: 'Cada especie, un mundo por descubrir',
  overlayText:
    'Del tiburón ballena al coral más pequeño: la vida marina sostiene un planeta entero.',
  cta: 'Explorar la vida marina',
}

export const intro = {
  eyebrow: '01 / El océano',
  title: 'Un planeta dentro del planeta',
  paragraphs: [
    'El océano cubre cerca del 71 % de la superficie terrestre y contiene aproximadamente el 97 % del agua del planeta. No es solo un extenso paisaje azul: es un sistema vivo que regula el clima, absorbe dióxido de carbono y produce una parte fundamental del oxígeno que respiramos.',
    'En sus aguas conviven desde microorganismos invisibles hasta los animales más grandes que han existido. Cada especie ocupa un lugar en una red trófica delicada: cuando una parte falla, el efecto se propaga por todo el ecosistema.',
  ],
  stats: [
    { value: '71 %', label: 'de la superficie terrestre está cubierta por mares y océanos' },
    { value: '97 %', label: 'del agua del planeta es agua salada' },
    { value: '230.000+', label: 'especies marinas descritas hasta hoy' },
    { value: '~50 %', label: 'del oxígeno producido por fitoplancton y algas' },
  ],
}

export const species = [
  {
    id: 'tiburon-ballena',
    name: 'Tiburón ballena',
    scientific: 'Rhincodon typus',
    tag: 'Pez gigante · Filtrador',
    description:
      'El pez más grande del planeta puede superar los 12 metros, pero se alimenta de los organismos más pequeños: filtra plancton, krill y peces diminutos a través de sus branquias. Recorre largas distancias por aguas tropicales y templadas y es una especie vulnerable a las colisiones con embarcaciones y al cambio climático.',
    facts: [
      'Hasta 12 m y más de 20 toneladas',
      'Filtrador: no caza grandes presas',
      'Migra miles de kilómetros cada año',
    ],
    image: '/images/whale-shark.jpg',
    imageAlt: 'Tiburón ballena nadando cerca de la superficie del agua',
  },
  {
    id: 'rayas',
    name: 'Rayas águila y mantas',
    scientific: 'Mobula birostris y afines',
    tag: 'Cartilaginosos · Nadadores elegantes',
    description:
      'Con el cuerpo aplanado y unas aletas que parecen alas, las rayas «vuelan» bajo el agua. Las mantas gigantes filtran plancton mientras giran en espiral; otras rayas águila buscan moluscos y crustáceos en el fondo. Están emparentadas con los tiburones: su esqueleto también es de cartílago.',
    facts: [
      'Aletas que baten como un vuelo submarino',
      'Muchas especies filtran el agua al nadar',
      'Varias poblaciones están amenazadas por la pesca',
    ],
    image: '/images/eagle-rays.jpg',
    imageAlt: 'Raya águila nadando en aguas azules rodeada de peces',
  },
  {
    id: 'mamiferos',
    name: 'Ballenas y delfines',
    scientific: 'Mammalia · Cetáceos y pinnípedos',
    tag: 'Mamíferos marinos',
    description:
      'Aunque viven en el mar, respiran aire por pulmones y amamantan a sus crías. Las ballenas migran entre zonas de alimentación y cría; los delfines usan ecolocalización para orientarse y cazar. Las focas y los leones marinos completan este grupo de mamíferos adaptados al agua.',
    facts: [
      'Respiran aire y amamantan a sus crías',
      'Ecolocalización: sonidos y ecos para «ver»',
      'La ballena azul es el animal más grande conocido',
    ],
  },
  {
    id: 'peces',
    name: 'Peces de todos los océanos',
    scientific: 'Actinopterygii · Chondrichthyes',
    tag: 'Oseos y cartilaginosos',
    description:
      'Los peces reúnen más de 34.000 especies descritas: desde el diminuto pez payaso hasta el atún o el tiburón. Viven en arrecifes luminosos, aguas abiertas y fosas abisales donde nunca llega la luz. Muchos forman bancos para protegerse y migran siguiendo las corrientes.',
    facts: [
      'Más especies que todos los tetrápodos juntos',
      'Branquias, aletas y sentidos adaptados al agua',
      'Los bancos ayudan a confundir a los depredadores',
    ],
  },
  {
    id: 'invertebrados',
    name: 'Invertebrados marinos',
    scientific: 'Cefalópodos, crustáceos, equinodermos…',
    tag: 'Diversidad oculta',
    description:
      'Pulpos, calamares, cangrejos, estrellas de mar, esponjas y moluscos sostienen buena parte de la red trófica. El pulpo puede cambiar de color, tiene tres corazones y resuelve problemas; las estrellas de mar y las esponjas ayudan a reciclar nutrientes en el arrecife.',
    facts: [
      'Los cefalópodos son maestros del camuflaje',
      'Crustáceos y moluscos: alimento de muchas especies',
      'Esponjas y equinodermos reciclan nutrientes',
    ],
  },
  {
    id: 'plancton',
    name: 'Plancton',
    scientific: 'Fitoplancton y zooplancton',
    tag: 'La base de la cadena',
    description:
      'El fitoplancton y el zooplancton son organismos diminutos que derivan con las corrientes. El fitoplancton hace fotosíntesis y genera una parte muy importante del oxígeno del planeta; el zooplancton, incluido el krill, alimenta desde los peces más pequeños hasta las ballenas gigantes.',
    facts: [
      'Base de casi toda la cadena alimentaria marina',
      'Aporta aproximadamente la mitad del oxígeno mundial',
      'El krill sostiene grandes migraciones de ballenas',
    ],
  },
]

export const oceanPhoto = {
  src: '/images/ocean-surface.jpg',
  alt: 'Horizonte del mar abierto bajo un cielo azul',
  quote: 'Todo lo que vive en el mar empieza con una gota de agua en movimiento.',
  caption: 'Superficie del océano: la puerta de entrada a un mundo de vida.',
}

export const gallery = {
  eyebrow: '03 / Galería',
  title: 'Instantes del mundo submarino',
  items: [
    {
      src: '/images/clownfish.jpg',
      alt: 'Pez payaso naranja entre los tentáculos de una anémona',
      name: 'Pez payaso y anémona',
      caption:
        'Vive entre los tentáculos de la anémona: una capa de moco lo protege de las picaduras y ambos se benefician de la relación.',
      portrait: true,
    },
    {
      src: '/images/reef-shark.jpg',
      alt: 'Tiburón nadando cerca de un arrecife con otro tiburón al fondo',
      name: 'Tiburones de arrecife',
      caption:
        'Depredadores clave: regulan las poblaciones de peces y ayudan a mantener el equilibrio de los ecosistemas marinos.',
    },
    {
      src: '/images/sea-turtle.jpg',
      alt: 'Tortuga marina nadando sobre un fondo de coral turquesa',
      name: 'Tortugas marinas',
      caption:
        'Migran miles de kilómetros y anidan en las playas. Enfrentan la captura incidental, los plásticos y la pérdida de hábitat.',
    },
  ],
}

export const reefs = {
  eyebrow: '04 / Arrecifes de coral',
  title: 'Ciudades submarinas de coral',
  paragraphs: [
    'Un arrecife no es una roca: es una estructura de carbonato de calcio construida por miles de pólipos de coral. Cada pólipo es un animal diminuto que vive en simbiosis con algas microscópicas (zooxantelas), que le aportan energía mediante la fotosíntesis.',
    'Los corales crecen despacio —algunos, solo unos milímetros al año— pero con el tiempo forman hábitats que albergan una enorme variedad de peces, moluscos, crustáceos y equinodermos. Aunque ocupan menos del 1 % del fondo marino, se estima que cerca del 25 % de las especies marinas dependen de ellos.',
  ],
  types: [
    {
      name: 'Arrecifes de franja',
      description: 'Crecen junto a la costa, prácticamente unidos a la orilla o separados por un canal poco profundo.',
    },
    {
      name: 'Arrecifes de barrera',
      description: 'Se desarrollan paralelos a la costa, pero alejados de ella, con una laguna entre ambos. La Gran Barrera de Coral de Australia mide unos 2.300 km.',
    },
    {
      name: 'Atolones',
      description: 'Anillos de coral y arena que rodean una laguna, formados alrededor de una isla volcánica que se fue hundiendo.',
    },
  ],
  stats: [
    { value: '< 1 %', label: 'del fondo marino ocupan los arrecifes' },
    { value: '~25 %', label: 'de las especies marinas dependen de ellos' },
    { value: '2.300 km', label: 'de la Gran Barrera de Coral' },
  ],
  threatsTitle: 'Qué los está poniendo en peligro',
  threats: [
    {
      name: 'Blanqueamiento',
      description: 'Cuando el agua se calienta demasiado, los corales expulsan a sus algas simbióticas, pierden color y pueden morir.',
    },
    {
      name: 'Acidificación',
      description: 'El exceso de CO₂ disuelto dificulta que los corales construyan su esqueleto de carbonato de calcio.',
    },
    {
      name: 'Contaminación y turismo',
      description: 'Nutrientes, plásticos, protector solar y el contacto directo de los visitantes dañan las colonias de coral.',
    },
  ],
  actionsTitle: 'Cómo se protegen',
  actions: [
    'Declarar áreas marinas protegidas y vedas de pesca.',
    'Restaurar arrecifes con viveros y trasplantes de corales.',
    'Reducir emisiones de gases de efecto invernadero.',
    'Hacer turismo responsable: no tocar, no alimentar y no pisar el coral.',
  ],
}

export const fishing = {
  eyebrow: '05 / Pesca',
  title: 'Pescar hoy para que mañana siga habiendo peces',
  paragraphs: [
    'La pesca y la acuicultura dan alimento y medios de vida a cientos de millones de personas. Pero el mar tiene límites: cuando se extrae más de lo que las poblaciones pueden reponer, el equilibrio del ecosistema se rompe.',
  ],
  methods: [
    {
      name: 'Pesca artesanal',
      description: 'Embarcaciones pequeñas, líneas, trampas y redes selectivas. Sostiene comunidades costeras y suele generar menos captura incidental.',
    },
    {
      name: 'Pesca industrial',
      description: 'Arrastre de fondo, redes de cerco y palangres. Mueve mucho mayor volumen, pero aumenta el riesgo de capturas no deseadas y daño al hábitat.',
    },
    {
      name: 'Acuicultura',
      description: 'Cría de peces, moluscos y algas. Puede aliviar la presión sobre las poblaciones silvestres si se practica de forma responsable.',
    },
  ],
  challengesTitle: 'Los desafíos de la pesca actual',
  solutionsTitle: 'Pesca sostenible',
  challenges: [
    {
      name: 'Sobrepesca',
      description: 'Cerca de un tercio de las poblaciones marinas evaluadas por la FAO están por encima de niveles biológicamente sostenibles.',
    },
    {
      name: 'Captura incidental',
      description: 'Tortugas, aves marinas, delfines y tiburones quedan atrapados en artes de pesca no selectivos.',
    },
    {
      name: 'Daño al hábitat y descartes',
      description: 'El arrastre de fondo destruye estructuras que tardan décadas en recuperarse; parte de lo capturado se devuelve al mar sin aprovecharse.',
    },
  ],
  solutions: [
    'Vedas y tallas mínimas que permiten la reproducción.',
    'Cuotas basadas en evaluaciones científicas y control de flotas.',
    'Artes más selectivos y dispositivos de exclusión de tortugas.',
    'Áreas marinas protegidas y certificaciones de pesca sostenible.',
  ],
}

export const tips = {
  eyebrow: '06 / Tu papel',
  title: 'Pequeñas acciones, mares más vivos',
  items: [
    'Elige pescado y marisco de fuentes sostenibles y varía las especies que consumes.',
    'Reduce los plásticos de un solo uso: llegan a los océanos y confunden a la fauna.',
    'En el agua, no toques corales ni alimentes animales salvajes.',
    'Apoya reservas marinas y organizaciones de conservación.',
    'Participa en limpiezas de playas y comparte lo que aprendes.',
  ],
  closing: 'Cuidar el océano no es un gesto aislado: es una decisión que se repite cada día.',
}
