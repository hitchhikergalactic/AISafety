import fotoAldeGonzalez from '@assets/valencia/alde-gonzalez.webp';
import fotoJohannaAngulo from '@assets/valencia/johanna-angulo.webp';

// «Red» se reserva para la red de hubs aliados (bloque «Red iaS» de la portada, como ENAIS); la sede y las delegaciones van aparte
export const delegacionesNavLabel = {
  es: 'Delegaciones',
  en: 'Chapters',
} as const;

// `description` e `icon` solo los usa el desplegable del menú. Un separador con `title` se pinta como
// cabecera de grupo («Sede», «Delegaciones»); sin `title`, como una línea.
type Sublink =
  | { separator: true; title?: string }
  | { separator?: false; label: string; path: string; highlight?: boolean; description?: string; icon?: 'sede' | 'mapa' | 'nueva' };

// AI Safety Barcelona forma parte de iaS pero aún no es «iaS Barcelona»: va en su propio grupo, no entre las delegaciones.

export const delegacionesSublinks: Record<'es' | 'en', Sublink[]> = {
  es: [
    { separator: true, title: 'Primera delegación' },
    { label: 'iaS Madrid (España, fundadora)', path: '/delegaciones/madrid', icon: 'sede', description: 'Donde nació iaS en febrero de 2026.' },
    { separator: true, title: 'Delegaciones' },
    { label: 'iaS Valencia (España)', path: '/delegaciones/valencia', icon: 'mapa', description: 'Delegación local de iaS: eventos, programas y contacto.' },
    { separator: true, title: 'Parte de iaS' },
    { label: 'AI Safety Barcelona (España)', path: '/delegaciones/barcelona', icon: 'mapa', description: 'Forma parte de iaS desde Barcelona.' },
    { separator: true },
    { label: 'Crear una delegación', path: '/delegaciones/crear-una-delegacion', highlight: true, icon: 'nueva', description: 'Lleva iaS a tu ciudad.' },
  ],
  en: [
    { separator: true, title: 'Founding chapter' },
    { label: 'iaS Madrid (Spain, founding chapter)', path: '/delegaciones/madrid', icon: 'sede', description: 'Where iaS began in February 2026.' },
    { separator: true, title: 'Chapters' },
    { label: 'iaS Valencia (Spain)', path: '/delegaciones/valencia', icon: 'mapa', description: 'Local iaS chapter: events, programs and contact.' },
    { separator: true, title: 'Part of iaS' },
    { label: 'AI Safety Barcelona (Spain)', path: '/delegaciones/barcelona', icon: 'mapa', description: 'Part of iaS, based in Barcelona.' },
    { separator: true },
    { label: 'Start a chapter', path: '/delegaciones/crear-una-delegacion', highlight: true, icon: 'nueva', description: 'Bring iaS to your city.' },
  ],
};

export const crearDelegacionContent = {
  es: {
    eyebrow: 'Crear una delegación',
    titleDark: 'Lleva iaS',
    titleAccent: 'a tu ciudad',
    subtitle:
      'Crea una delegación local de iaS: organiza encuentros, forma a personas con el currículo del curso en español y conecta tu ciudad con la red.',
    subtitleHighlight: 'Ponemos a tu disposición todo lo necesario para empezar.',
    imageAlt: 'Grupo de asistentes al primer evento de iaS en Madrid, de pie y sonriendo a la cámara.',
    // Tarjeta de la portada, junto al título
    cardText: '¿Quieres llevar iaS a tu ciudad? Escríbenos y te explicamos cómo empezar.',
    cardEmail: 'hola@aisafety.es',
    // Franja naranja bajo la portada
    chips: ['Sin constituir entidad legal', 'Con la marca iaS', 'Con mentoría', 'Con materiales en español'],
    aportesTitle: 'Lo que iaS aporta a las nuevas delegaciones',
    aportes: [
      'La marca iaS y su reconocimiento en el ámbito hispanohablante de la seguridad de la IA',
      'Manuales operativos y guías de referencia',
      'Currículo del Curso de Estrategia ante la IAG y material de facilitación',
      'Infraestructura digital compartida',
      'Mentoría directa de organizadoras y organizadores con experiencia',
      'Plantillas de difusión y apoyo de comunicación',
      'Sin necesidad de constituir entidad legal propia',
      'Conexión con la red nacional',
    ],
    existentesTitle: 'Ciudades donde ya está iaS',
    existentesCta: 'Ver la página',
    pasosTitle: 'Cómo empezar',
    pasoLabel: 'Paso',
    pasos: [
      'Ponte en contacto con iaS para expresar tu interés en crear una delegación',
      'El equipo de iaS te acompaña en el arranque de la delegación',
      'Te incorporamos al Discord de iaS',
      'Haz la difusión inicial en tu ciudad',
      'Organiza tu primer encuentro o evento',
      'Facilita el Curso de Estrategia ante la IAG después de haberlo hecho',
    ],
    bandaTitle: 'Lleva iaS a tu ciudad',
    ctaLabel: 'Escríbenos',
  },
  en: {
    eyebrow: 'Start a chapter',
    titleDark: 'Bring iaS',
    titleAccent: 'to your city',
    subtitle:
      'Start a local iaS chapter: run meetups, train people with the course curriculum in Spanish, and connect your city to the network.',
    subtitleHighlight: 'We give you everything you need to get started.',
    imageAlt: 'Attendees at the first iaS event in Madrid, standing and smiling at the camera.',
    cardText: 'Want to bring iaS to your city? Write to us and we will tell you how to get started.',
    cardEmail: 'hola@aisafety.es',
    chips: ['No legal entity needed', 'With the iaS brand', 'With mentorship', 'With materials in Spanish'],
    aportesTitle: 'What iaS brings to new chapters',
    aportes: [
      'The iaS brand and its recognition across Spanish-speaking AI safety',
      'Operating manuals and reference guides',
      'AGI Strategy Course curriculum in Spanish and facilitation material',
      'Shared digital infrastructure',
      'Direct mentorship from experienced organizers',
      'Outreach templates and communications support',
      'No need to set up your own legal entity',
      'Connection to the national network',
    ],
    existentesTitle: 'Cities where iaS is already active',
    existentesCta: 'See the page',
    pasosTitle: 'How to get started',
    pasoLabel: 'Step',
    pasos: [
      'Reach out to us expressing your interest in starting a chapter',
      'The iaS team supports you through the chapter launch',
      'We add you to the iaS Discord',
      'Do the initial outreach in your city',
      'Organize your first meetup or event',
      'Facilitate the AGI Strategy Course once you have taken it',
    ],
    bandaTitle: 'Bring iaS to your city',
    ctaLabel: 'Write to us',
  },
} as const;

export const crearDelegacionMailto =
  'mailto:hola@aisafety.es?subject=Quiero%20crear%20una%20delegación%20de%20iaS&body=Hola%2C%0A%0AMe%20gustaría%20crear%20una%20delegación%20de%20iaS%20en%20mi%20ciudad.%0A%0ACiudad%3A%20%0ANombre%3A%20%0A%C2%BFC%C3%B3mo%20nos%20has%20conocido%3F%3A%20%0A%C2%BFPor%20qu%C3%A9%20quieres%20crear%20una%20delegaci%C3%B3n%3F%3A%20';

export const delegacionValenciaContent = {
  es: {
    eyebrow: 'Delegación de iaS · Valencia, España',
    titleDark: 'El punto de encuentro de la seguridad de la IA',
    titleAccent: 'en Valencia',
    imageAlt: 'Ilustración: una figura blanca escribe «Valencia» sobre un fondo naranja.',
    discordCtaLabel: 'Únete al Discord de iaS',
    formCtaLabel: 'Regístrate y contacta',
    newsletterCtaLabel: 'Boletín de iaS',
    anchorsAriaLabel: 'Secciones de la página',
    anchors: {
      eventos: 'Eventos',
      programas: 'Programas',
      sobreNosotros: 'Sobre nosotros',
      unete: 'Únete y contacto',
    },
    eventsTitle: 'Eventos',
    eventsArchiveLabel: 'Ver archivo completo',
    eventsContactText: '¿Dudas sobre un evento? Escríbenos a',
    eventsFeaturedLabel: 'Próximo encuentro',
    eventsPastLabel: 'Ya celebrado',
    eventsPastCta: 'Ver el evento en Luma',
    eventsFeaturedCta: 'Inscríbete en Luma',
    eventsSpeakersLabel: 'Ponentes',
    eventsBioLabel: 'Leer biografía',
    programsTitle: 'Programas',
    programsIntro: 'Formación y recursos de seguridad de la IA en español.',
    programCtaLabel: 'Más información',
    libraryTitle: 'Biblioteca abierta',
    aboutTitle: 'Sobre nosotros',
    aboutTeamLabel: 'Conoce al equipo',
    aboutMissionLabel: 'Qué hacemos',
    aboutHqText: 'iaS Valencia forma parte de iaS, que nació en Madrid.',
    aboutHqLabel: 'Conoce iaS Madrid',
    joinTitle: 'Únete y contacto',
    joinIntro: 'Entra en la red de iaS, sigue nuestras novedades o escríbenos.',
    // Declaración de misión de Valencia: va bajo el título de la cabecera.
    missionStatement:
      'Valencia ya forma a quienes construyen la IA. Nuestra misión es que también la hagan segura: en inglés, en castellano y en valenciano.',
    contactCardTitle: 'Escríbenos',
  },
  en: {
    eyebrow: 'iaS chapter · Valencia, Spain',
    titleDark: 'The meeting point for AI safety',
    titleAccent: 'in Valencia',
    imageAlt: 'Illustration: a white figure writes “Valencia” on an orange background.',
    discordCtaLabel: 'Join the iaS Discord',
    formCtaLabel: 'Sign up and get in touch',
    newsletterCtaLabel: 'iaS newsletter',
    anchorsAriaLabel: 'Page sections',
    anchors: {
      eventos: 'Events',
      programas: 'Programs',
      sobreNosotros: 'About us',
      unete: 'Join and contact',
    },
    eventsTitle: 'Events',
    eventsArchiveLabel: 'See the full archive',
    eventsContactText: 'Questions about an event? Write to us at',
    eventsFeaturedLabel: 'Next event',
    eventsPastLabel: 'Past event',
    eventsPastCta: 'See the event on Luma',
    eventsFeaturedCta: 'Register on Luma',
    eventsSpeakersLabel: 'Speakers',
    eventsBioLabel: 'Read bio',
    programsTitle: 'Programs',
    programsIntro: 'AI safety training and resources in Spanish.',
    programCtaLabel: 'Learn more',
    libraryTitle: 'Open library',
    aboutTitle: 'About us',
    aboutTeamLabel: 'Meet the team',
    aboutMissionLabel: 'What we do',
    aboutHqText: 'iaS Valencia is part of iaS, which began in Madrid.',
    aboutHqLabel: 'Visit iaS Madrid',
    joinTitle: 'Join and contact',
    joinIntro: 'Join the iaS network, follow our news or write to us.',
    missionStatement:
      'Valencia already trains the people who build AI. Our mission is to help them make it safe too: in English, Spanish and Valencian.',
    contactCardTitle: 'Write to us',
  },
} as const;

// Encuentros de Valencia que se destacan sobre el calendario de Luma (que solo se carga al pulsar).
// Al terminar (`finaliza`) pasan a «Ya celebrado» con `textPasado`; el calendario sigue listándolos igualmente.
export const valenciaEventosDestacados = [
  {
    id: 'ai-safety-session-upv',
    href: 'https://luma.com/45832b15',
    finaliza: '2026-11-12T20:30:00+01:00',
    es: {
      title: 'Sesión de seguridad de la IA',
      meta: '12 de noviembre de 2026 · 19:00–20:30 · Salón de Actos, Edificio 1E, ETSINF (UPV), Camí de Vera, s/n, València',
      text: 'Alde González, de Plug and Play, y Johanna Angulo, que colidera iaS Valencia, hablan de evaluaciones, alineamiento e interpretabilidad mecanicista y de cómo hacer carrera en el campo, con entrada libre y tiempo para conversar al final.',
      textPasado: 'Alde González, de Plug and Play, y Johanna Angulo, que colidera iaS Valencia, han hablado de evaluaciones, alineamiento e interpretabilidad mecanicista y de cómo hacer carrera en el campo.',
    },
    en: {
      title: 'AI Safety Session',
      meta: '12 November 2026 · 19:00–20:30 · Assembly Hall, Building 1E, ETSINF (UPV), Camí de Vera, s/n, València',
      text: 'Alde González, from Plug and Play, and Johanna Angulo, who co-leads iaS Valencia, talk about evals, alignment and mechanistic interpretability and how to build a career in the field, with free entry and networking afterwards.',
      textPasado: 'Alde González, from Plug and Play, and Johanna Angulo, who co-leads iaS Valencia, talked about evals, alignment and mechanistic interpretability and how to build a career in the field.',
    },
    // Ponentes con foto y biografía; las biografías las aportan los propios ponentes.
    ponentes: [
      {
        id: 'alde-gonzalez',
        name: 'Alde González',
        photo: fotoAldeGonzalez,
        es: {
          role: 'Ventures Principal en Plug and Play',
          bio: 'Alde González es Ventures Principal en Plug and Play, donde lidera las inversiones en ciberseguridad y la innovación corporativa en este campo, además de encabezar los esfuerzos de seguridad de la IA en el AI Center of Excellence. Invierte en startups desde pre-seed hasta Serie A en seguridad en la nube, ciberseguridad de la IA y seguridad de la IA, y conecta a corporaciones Fortune 1000 con las startups que resuelven sus mayores desafíos de seguridad.',
        },
        en: {
          role: 'Ventures Principal at Plug and Play',
          bio: 'Alde González is a Ventures Principal at Plug and Play, where he leads cybersecurity investments and corporate innovation and heads AI Safety efforts at the AI Center of Excellence. He backs pre-seed to Series A startups in cloud security, AI security, and AI safety, and connects Fortune 1000 partners with the startups solving their toughest security challenges.',
        },
      },
      {
        id: 'johanna-angulo',
        name: 'Johanna Angulo',
        photo: fotoJohannaAngulo,
        es: {
          role: 'Colidera iaS Valencia',
          bio: 'Johanna Angulo colidera iaS Valencia. Su trabajo se centra en la validez de las evaluaciones de IA: cuándo una evaluación mide realmente lo que dice medir. Investiga la contaminación de benchmarks, la conciencia de evaluación (eval awareness) y el sandbagging, y su trabajo sobre contaminación ha sido aceptado en el taller TAE de NeurIPS 2026. Combina investigación académica con experiencia práctica en evaluación de modelos y gobernanza técnica de la IA.',
        },
        en: {
          role: 'Co-leads iaS Valencia',
          bio: 'Johanna Angulo co-leads iaS Valencia. Johanna’s work focuses on the validity of AI evaluations: when an evaluation really measures what it claims to measure. Johanna researches benchmark contamination, eval awareness and sandbagging, and the work on contamination has been accepted at the TAE workshop at NeurIPS 2026, combining academic research with hands-on experience in model evaluation and technical AI governance.',
        },
      },
    ],
  },
];

// Página de Madrid, la primera delegación (donde nació iaS; iaS aún no está inscrita, así que no se llama «sede»).
// Comparte estructura con la de Valencia y añade las demás delegaciones y el equipo que está en Madrid.
// Álbum público de fotos del #CodeMeet Madrid (17/09/2026).
export const codemeetAlbumUrl =
  'https://photos.google.com/share/AF1QipNIISZBYYthJcuYwvC5OpUOF4SUsIGfqSQaJQeNcEqYueSPs2IpT40QCV8FOTHw8g?key=WWtzQ1ZuR3JwMi1wNFp2WFVRZEd1Z2c5cEw4b1d3';

export const delegacionMadridContent = {
  es: {
    eyebrow: 'Primera delegación de iaS · Madrid, España',
    titleDark: 'Donde nació iaS',
    titleAccent: 'en Madrid',
    intro:
      'Madrid es la primera delegación de iaS: aquí nació en febrero de 2026, aquí se celebró su primer evento presencial y aquí se organizan los encuentros en persona de la ciudad.',
    imageAlt: 'Osmani Redondo, que dirige iaS, habla con micrófono ante la sala llena del primer encuentro de Women4AISafety en Madrid.',
    discordCtaLabel: 'Únete al Discord de iaS',
    formCtaLabel: 'Regístrate y contacta',
    newsletterCtaLabel: 'Boletín de iaS',
    anchorsAriaLabel: 'Secciones de la página',
    anchors: {
      red: 'Delegaciones',
      eventos: 'Eventos',
      programas: 'Programas',
      equipo: 'Equipo',
      unete: 'Únete y contacto',
    },
    networkTitle: 'Las delegaciones de iaS',
    networkIntro:
      'Madrid fue la primera; iaS acompaña a cada nueva delegación con la marca, los materiales y la mentoría que necesita para arrancar.',
    hqBadge: 'Primera delegación',
    hqText: 'Donde nació iaS en febrero de 2026.',
    chaptersTitle: 'Otras ciudades',
    eventsTitle: 'Próximos eventos',
    eventsText: 'Los encuentros de Madrid se publican en la agenda de iaS en Luma.',
    eventsArchiveLabel: 'Ver la agenda en Luma',
    eventsContactText: '¿Dudas sobre un evento? Escríbenos a',
    galleryTitle: 'Así fue nuestro primer evento presencial',
    galleryMeta: 'iaS × BlueDot Impact · 28 de abril de 2026 · Celonis, Madrid',
    galleryPauseLabel: 'Pausar fotos',
    galleryPlayLabel: 'Reanudar fotos',
    galleryLead: '70 personas en el primer evento presencial de iaS, organizado con BlueDot Impact.',
    galleryHighlights: [
      { label: 'Madrid + Barcelona', text: 'David Bravo Comas, de AI Safety Barcelona, habló de los riesgos de crear algo más inteligente que nosotros.' },
      { label: 'Ponente', text: 'Guillem Bas, del Observatorio de Riesgos Catastróficos Globales, repasó las señales tempranas de riesgo.' },
      { label: 'Sorteo', text: '«Si alguien la crea, todos moriremos», de Yudkowsky y Soares, cortesía de Editorial Destino (Grupo Planeta).' },
    ],
    galleryPhotos: {
      publico: 'El público en Celonis, durante la presentación del encuentro.',
      bluedot: '**Osmani Redondo**, que dirige iaS, presenta el encuentro, organizado con BlueDot Impact.',
      david: 'David Bravo Comas, de AI Safety Barcelona: «Cuidado con lo que deseas: los riesgos de crear algo más inteligente que nosotros».',
      guillem: 'Guillem Bas, del Observatorio de Riesgos Catastróficos Globales: «Riesgos en el radar: señales tempranas desde la evidencia».',
      sorteo: 'Sorteo de «Si alguien la crea, todos moriremos», de Eliezer Yudkowsky y Nate Soares, cortesía de Editorial Destino (Grupo Planeta).',
      grupo: 'Foto de grupo a la salida de Celonis, al terminar el encuentro.',
    },
    // Eventos de otras organizaciones en los que participa iaS: van aparte de los nuestros para no dar a entender que los organizamos.
    elsewhereTitle: 'Dónde nos has visto',
    elsewhereIntro: 'Eventos de otras organizaciones en los que participa iaS.',
    elsewhereUpcomingLabel: 'Próximamente',
    elsewherePastLabel: 'Ya celebrado',
    elsewhereEvents: [
      {
        id: 'w4ais',
        upcoming: false,
        name: 'Primer encuentro Women4AISafety en Madrid',
        meta: '24 de noviembre de 2026 · Celonis, Madrid',
        text: '**Osmani Redondo**, que dirige iaS y forma parte de **Women4AISafety**, ha liderado su primer encuentro en Madrid: «Seguridad de la IA: cómo entrar en el campo».',
        imageAlt: 'Osmani Redondo, directora de iaS, conversa con asistentes del encuentro de Women4AISafety en Celonis.',
        linkLabel: 'Ver el evento en Luma',
        href: 'https://luma.com/w4ais-spain',
      },
      {
        id: 'drupalcamp',
        upcoming: false,
        name: 'DrupalCamp Spain 2026',
        meta: '20 de noviembre de 2026 · Talent Garden, Madrid',
        text: '**Osmani Redondo**, que dirige iaS, ha dado la conferencia principal: «Capacidad crítica y la responsabilidad en la era de la IA».',
        imageAlt: 'Cartel de la conferencia principal de Osmani Redondo, que dirige iaS, en DrupalCamp Spain 2026.',
        linkLabel: 'Ver en DrupalCamp',
        href: 'https://2026.drupalcamp.es/es/ponentes/osmani-redondo',
      },
      {
        id: 'apartEpistemics',
        upcoming: false,
        name: 'AI x Epistemics Research Sprint',
        meta: '13–15 de noviembre de 2026 · En línea',
        text: 'iaS ha reunido al grupo de Madrid en el sprint de investigación de **Apart Research**: un fin de semana creando herramientas que nos ayuden a decidir qué creer.',
        imageAlt: 'Selfi de cuatro personas del grupo de Madrid de iaS, sonrientes, durante el AI x Epistemics Research Sprint.',
        linkLabel: 'Ver el evento en Luma',
        href: 'https://luma.com/0epujko1',
      },
      {
        id: 'codemeet',
        upcoming: false,
        name: '#CodeMeet Madrid',
        meta: '17 de septiembre de 2026 · Celonis, Madrid',
        text: '**Osmani Redondo** ha dado la charla «¿Quién controla a los agentes? Seguridad y gobernanza en la era de la IA».',
        imageAlt: 'Osmani Redondo, de pie junto a la pantalla, durante su charla sobre agentes de IA en el #CodeMeet Madrid.',
        // Solo fotos de la charla de iaS; el resto del evento queda en el álbum enlazado.
        gallery: {
          gobernanza: 'Osmani Redondo ante la diapositiva «Sin gobernanza / Con gobernanza».',
          sala: 'Osmani Redondo habla a la sala del #CodeMeet en Celonis.',
          sonrisa: 'Osmani Redondo durante la charla en el #CodeMeet Madrid.',
        },
        linkLabel: 'Ver el álbum del #CodeMeet',
        href: codemeetAlbumUrl,
      },
      {
        id: 'apartGlobalSouth',
        upcoming: false,
        name: 'Global South AI Safety Hackathon',
        meta: '19–21 de junio de 2026 · En línea',
        text: '**Osmani Redondo**, que dirige iaS, ha formado parte del jurado del hackatón de **Apart Research**.',
        imageAlt: 'Cartel del Global South AI Safety Hackathon de Apart Research e iaS, con la foto de Osmani Redondo y la etiqueta «Jurado».',
        linkLabel: 'Ver el hackatón',
        href: 'https://apartresearch.com/sprints/global-south-ais-hackathon-2026-06-19-to-2026-06-21',
      },
    ],
    programsTitle: 'Programas',
    programsIntro:
      'Formación y recursos de seguridad de la IA en español, con la primera cohorte en línea del Curso de Estrategia ante la IAG.',
    programCtaLabel: 'Más información',
    libraryTitle: 'Biblioteca abierta',
    teamTitle: 'El equipo en Madrid',
    teamCtaLabel: 'Conoce al equipo',
    aboutMissionLabel: 'Qué hacemos',
    joinTitle: 'Únete y contacto',
    joinIntro: 'Entra en la red de iaS, sigue nuestras novedades o escríbenos.',
    contactCardTitle: 'Escríbenos',
  },
  en: {
    eyebrow: 'iaS founding chapter · Madrid, Spain',
    titleDark: 'Where iaS began',
    titleAccent: 'in Madrid',
    intro:
      'Madrid is the founding chapter of iaS: this is where it began in February 2026, where its first in-person event took place and where in-person meetups in the city are organized.',
    imageAlt: 'Osmani Redondo, director of iaS, speaks into a microphone to the full room at the first Women4AISafety meetup in Madrid.',
    discordCtaLabel: 'Join the iaS Discord',
    formCtaLabel: 'Sign up and get in touch',
    newsletterCtaLabel: 'iaS newsletter',
    anchorsAriaLabel: 'Page sections',
    anchors: {
      red: 'Chapters',
      eventos: 'Events',
      programas: 'Programs',
      equipo: 'Team',
      unete: 'Join and contact',
    },
    networkTitle: 'iaS chapters',
    networkIntro:
      'Madrid came first; iaS supports each new chapter with the brand, materials and mentorship it needs to get started.',
    hqBadge: 'Founding chapter',
    hqText: 'Where iaS began in February 2026.',
    chaptersTitle: 'Other cities',
    eventsTitle: 'Upcoming events',
    eventsText: 'Madrid events are published on the iaS calendar on Luma.',
    eventsArchiveLabel: 'See the calendar on Luma',
    eventsContactText: 'Questions about an event? Write to us at',
    galleryTitle: 'How our first in-person event went',
    galleryMeta: 'iaS × BlueDot Impact · 28 April 2026 · Celonis, Madrid',
    galleryPauseLabel: 'Pause photos',
    galleryPlayLabel: 'Play photos',
    galleryLead: '70 people at the first in-person iaS event, co-hosted with BlueDot Impact.',
    galleryHighlights: [
      { label: 'Madrid + Barcelona', text: 'David Bravo Comas, from AI Safety Barcelona, spoke about the risks of creating something smarter than us.' },
      { label: 'Speaker', text: 'Guillem Bas, from the Observatorio de Riesgos Catastróficos Globales, reviewed the early warning signs of risk.' },
      { label: 'Raffle', text: '«Si alguien la crea, todos moriremos» (If Anyone Builds It, Everyone Dies), by Yudkowsky and Soares, courtesy of Editorial Destino (Grupo Planeta).' },
    ],
    galleryPhotos: {
      publico: 'The audience at Celonis during the opening of the event.',
      bluedot: '**Osmani Redondo**, director of iaS, opens the event, co-hosted with BlueDot Impact.',
      david: 'David Bravo Comas, from AI Safety Barcelona: “Cuidado con lo que deseas” (Be careful what you wish for: the risks of creating something smarter than us).',
      guillem: 'Guillem Bas, from the Observatorio de Riesgos Catastróficos Globales: “Riesgos en el radar” (Risks on the radar: early signals from the evidence).',
      sorteo: 'Raffle of «Si alguien la crea, todos moriremos» (If Anyone Builds It, Everyone Dies), by Eliezer Yudkowsky and Nate Soares, courtesy of Editorial Destino (Grupo Planeta).',
      grupo: 'Group photo outside Celonis after the event.',
    },
    elsewhereTitle: 'Where you have seen us',
    elsewhereIntro: 'Events run by other organisations where iaS takes part.',
    elsewhereUpcomingLabel: 'Coming up',
    elsewherePastLabel: 'Past event',
    elsewhereEvents: [
      {
        id: 'w4ais',
        upcoming: false,
        name: 'First Women4AISafety meetup in Madrid',
        meta: '24 November 2026 · Celonis, Madrid',
        text: '**Osmani Redondo**, director of iaS and part of **Women4AISafety**, has led its first meetup in Madrid: “Seguridad de la IA: cómo entrar en el campo” (AI safety: how to get into the field).',
        imageAlt: 'Osmani Redondo, director of iaS, talks with attendees at the Women4AISafety meetup at Celonis.',
        linkLabel: 'See the event on Luma',
        href: 'https://luma.com/w4ais-spain',
      },
      {
        id: 'drupalcamp',
        upcoming: false,
        name: 'DrupalCamp Spain 2026',
        meta: '20 November 2026 · Talent Garden, Madrid',
        text: '**Osmani Redondo**, director of iaS, has given the keynote “Capacidad crítica y la responsabilidad en la era de la IA” (Critical thinking and responsibility in the age of AI).',
        imageAlt: 'Poster for the keynote by Osmani Redondo, director of iaS, at DrupalCamp Spain 2026.',
        linkLabel: 'See on DrupalCamp',
        href: 'https://2026.drupalcamp.es/es/ponentes/osmani-redondo',
      },
      {
        id: 'apartEpistemics',
        upcoming: false,
        name: 'AI x Epistemics Research Sprint',
        meta: '13–15 November 2026 · Online',
        text: 'iaS brought together the Madrid group for the **Apart Research** sprint: a weekend building tools that help us decide what to believe.',
        imageAlt: 'Selfie of four smiling members of the iaS Madrid group during the AI x Epistemics Research Sprint.',
        linkLabel: 'See the event on Luma',
        href: 'https://luma.com/0epujko1',
      },
      {
        id: 'codemeet',
        upcoming: false,
        name: '#CodeMeet Madrid',
        meta: '17 September 2026 · Celonis, Madrid',
        text: '**Osmani Redondo** has given the talk “¿Quién controla a los agentes?” (Who controls the agents? Safety and governance in the age of AI).',
        imageAlt: 'Osmani Redondo, standing next to the screen, during the talk on AI agents at #CodeMeet Madrid.',
        gallery: {
          gobernanza: 'Osmani Redondo in front of the “Sin gobernanza / Con gobernanza” (Without / With governance) slide.',
          sala: 'Osmani Redondo speaks to the #CodeMeet audience at Celonis.',
          sonrisa: 'Osmani Redondo during the talk at #CodeMeet Madrid.',
        },
        linkLabel: 'See the #CodeMeet album',
        href: codemeetAlbumUrl,
      },
      {
        id: 'apartGlobalSouth',
        upcoming: false,
        name: 'Global South AI Safety Hackathon',
        meta: '19–21 June 2026 · Online',
        text: '**Osmani Redondo**, director of iaS, has served on the judging panel of the **Apart Research** hackathon.',
        imageAlt: 'Poster for the Global South AI Safety Hackathon by Apart Research and iaS, with a photo of Osmani Redondo and the label “Judge”.',
        linkLabel: 'See the hackathon',
        href: 'https://apartresearch.com/sprints/global-south-ais-hackathon-2026-06-19-to-2026-06-21',
      },
    ],
    programsTitle: 'Programs',
    programsIntro:
      'AI safety training and resources in Spanish, with the first cohort of the AGI Strategy Course online.',
    programCtaLabel: 'Learn more',
    libraryTitle: 'Open library',
    teamTitle: 'The team in Madrid',
    teamCtaLabel: 'Meet the team',
    aboutMissionLabel: 'What we do',
    joinTitle: 'Join and contact',
    joinIntro: 'Join the iaS network, follow our news or write to us.',
    contactCardTitle: 'Write to us',
  },
} as const;

// Hubs con los que trabaja iaS (mismos enlaces que la portada). BAISH se sitúa en Buenos Aires, no en «Argentina».
// Correo propio de la delegación de Valencia: es el único que aparece en su página (cuerpo y pie).
export const valenciaContactEmail = 'ias.valencia@aisafety.es';

// Correo propio de la sede de Madrid: es el único que aparece en su página (cuerpo y pie).
export const madridContactEmail = 'ias.madrid@aisafety.es';

export const discordInviteUrl = 'https://discord.gg/gm6v9Cwa58';

// Formulario de la red en Airtable (REDiaS, el mismo que `directorioFormUrl` en red.ts). Cada página preselecciona
// su opción del campo «Sede o delegación» (desplegable: «Madrid», «Valencia»); el nombre del campo y la opción
// tienen que coincidir exactamente con Airtable.
const joinFormBaseUrl = 'https://airtable.com/appjg7pwM6YVmobZ6/pagaXjWme216UK4rV/form';
const joinFormUrlFor = (sedeODelegacion: string) =>
  `${joinFormBaseUrl}?prefill_${encodeURIComponent('Sede o delegación')}=${encodeURIComponent(sedeODelegacion)}`;

export const valenciaJoinFormUrl = joinFormUrlFor('Valencia');
export const madridJoinFormUrl = joinFormUrlFor('Madrid');

// Boletín de iaS (Substack). Mismo enlace que usan el pie y la portada del sitio.
export const substackUrl = 'https://seguridaddelaia.substack.com';

// Calendario de Luma propio de la delegación de Valencia, embebido en la página (?lt=light = tema claro).
export const valenciaLumaCalendarEmbedUrl = 'https://luma.com/embed/calendar/cal-F2GQeMRijaLsJDp/events?lt=light';

// Calendario general de iaS en Luma: el de Valencia solo existe como embed, sin página pública.
export const lumaAgendaUrl = 'https://luma.com/iaS-SeguridadelaIA';

export const linkedinUrl = 'https://www.linkedin.com/company/seguridad-de-la-ia/';
export const instagramUrl = 'https://www.instagram.com/seguridad_de_la_ia';
export const youtubeUrl = 'https://www.youtube.com/@seguridad-de-la-ia';

type FooterLink = { label: string; href: string; external?: boolean };

export type FooterColumns = Record<'es' | 'en', { title: string; links: FooterLink[] }[]>;

// Pie de las páginas de la red (sede y delegaciones). Solo cambia el correo de contacto de cada una.
// Las rutas internas (que empiezan por "/") reciben el prefijo de idioma al pintarlas.
const buildFooterColumns = (contactEmail: string): FooterColumns => ({
  es: [
    {
      title: 'Organización',
      links: [
        { label: 'Qué hacemos', href: '/que-hacemos' },
        { label: 'Equipo', href: '/equipo' },
        { label: 'Vacantes', href: '/vacantes' },
      ],
    },
    {
      title: 'Delegaciones',
      links: delegacionesSublinks.es.flatMap((l) => (l.separator ? [] : [{ label: l.label, href: l.path }])),
    },
    {
      title: 'Conectar',
      links: [
        { label: 'Discord', href: discordInviteUrl, external: true },
        { label: 'Boletín en Substack', href: substackUrl, external: true },
        { label: 'Agenda en Luma', href: lumaAgendaUrl, external: true },
        { label: 'LinkedIn', href: linkedinUrl, external: true },
        { label: 'Instagram', href: instagramUrl, external: true },
        { label: 'YouTube', href: youtubeUrl, external: true },
        { label: contactEmail, href: `mailto:${contactEmail}`, external: true },
      ],
    },
    {
      title: 'Documentos',
      links: [
        { label: 'Misión', href: '/mision' },
        { label: 'Visión', href: '/vision' },
        { label: 'Teoría del Cambio', href: '/teoria-del-cambio' },
        { label: 'Biblioteca abierta', href: '/biblioteca-papers' },
      ],
    },
  ],
  en: [
    {
      title: 'Organization',
      links: [
        { label: 'What we do', href: '/que-hacemos' },
        { label: 'Team', href: '/equipo' },
        { label: 'Open positions', href: '/open-positions' },
      ],
    },
    {
      title: 'Chapters',
      links: delegacionesSublinks.en.flatMap((l) => (l.separator ? [] : [{ label: l.label, href: l.path }])),
    },
    {
      title: 'Connect',
      links: [
        { label: 'Discord', href: discordInviteUrl, external: true },
        { label: 'Newsletter on Substack', href: substackUrl, external: true },
        { label: 'Luma calendar', href: lumaAgendaUrl, external: true },
        { label: 'LinkedIn', href: linkedinUrl, external: true },
        { label: 'Instagram', href: instagramUrl, external: true },
        { label: 'YouTube', href: youtubeUrl, external: true },
        { label: contactEmail, href: `mailto:${contactEmail}`, external: true },
      ],
    },
    {
      title: 'Documents',
      links: [
        { label: 'Mission', href: '/mision' },
        { label: 'Vision', href: '/vision' },
        { label: 'Theory of Change', href: '/theory-of-change' },
        { label: 'Open library', href: '/biblioteca-papers' },
      ],
    },
  ],
});

export const valenciaFooterColumns = buildFooterColumns(valenciaContactEmail);
export const madridFooterColumns = buildFooterColumns(madridContactEmail);

// AI Safety Barcelona: forma parte de iaS con su propio nombre (todavía no es «iaS Barcelona»).
// Sus eventos y altas se gestionan en su web; aquí solo se presenta y se enlaza.
export const barcelonaWebUrl = { es: 'https://www.aisafetybcn.org/es', en: 'https://www.aisafetybcn.org' } as const;
export const barcelonaContactEmail = 'aisafetybcn@gmail.com';
// Su calendario de Luma (para inscribirse) y la página de eventos de su web (todo el historial)
export const barcelonaLumaUrl = 'https://luma.com/ai-safety-bcn';
export const barcelonaEventsUrl = { es: 'https://www.aisafetybcn.org/es/events', en: 'https://www.aisafetybcn.org/events' } as const;

export const delegacionBarcelonaContent = {
  es: {
    eyebrow: 'Parte de iaS · Barcelona, España',
    titleDark: 'AI Safety',
    titleAccent: 'Barcelona',
    intro:
      'AI Safety Barcelona forma parte de iaS: acerca a estudiantes, investigadores e instituciones de Barcelona al trabajo global para que la IA de frontera sea segura.',
    imageAlt: 'Ilustración: una figura blanca escribe «Barcelona» sobre un fondo naranja.',
    eventsCtaLabel: 'Próximos eventos',
    webCtaLabel: 'Visita su web',
    emailCtaLabel: 'Escríbeles',
    allEventsLabel: 'Todos sus eventos en su web',
    eventsTitle: 'Próximos eventos',
    eventsText: 'Los organiza AI Safety Barcelona y están abiertos a todo el mundo.',
    whatTitle: 'Qué hacen',
    what: [
      { title: 'Entender el campo', text: 'Talleres con contexto técnico y de gobernanza, clubes de lectura y presentaciones de artículos, sin requisitos previos.' },
      { title: 'Conocer a otras personas', text: 'Eventos abiertos en Barcelona y contacto con quienes ya trabajan en esto, aquí y en laboratorios e instituciones de fuera.' },
      { title: 'Hacer trabajo útil', text: 'Hackatones de un fin de semana para pasar de leer sobre seguridad de la IA a producir algo propio, con mentores a mano.' },
    ],
    linkTitle: 'Parte de iaS',
    linkText: 'AI Safety Barcelona forma parte de iaS y, en abril de 2026, David Bravo Comas, de AI Safety Barcelona, participó en el primer encuentro presencial de iaS en Madrid.',
    hqLabel: 'Conoce iaS Madrid',
    logoAlt: 'Logotipo de AI Safety Barcelona: la Sagrada Familia dibujada con nodos.',
  },
  en: {
    eyebrow: 'Part of iaS · Barcelona, Spain',
    titleDark: 'AI Safety',
    titleAccent: 'Barcelona',
    intro:
      'AI Safety Barcelona is part of iaS: it connects students, researchers and institutions in Barcelona with the global work to make frontier AI safe.',
    imageAlt: 'Illustration: a white figure writes “Barcelona” on an orange background.',
    eventsCtaLabel: 'Upcoming events',
    webCtaLabel: 'Visit their website',
    emailCtaLabel: 'Write to them',
    allEventsLabel: 'All their events on their website',
    eventsTitle: 'Upcoming events',
    eventsText: 'Run by AI Safety Barcelona and open to everyone.',
    whatTitle: 'What they do',
    what: [
      { title: 'Understand the field', text: 'Workshops with technical and governance context, reading groups and paper presentations, no prior knowledge needed.' },
      { title: 'Meet the people', text: 'Open events in Barcelona and contact with people already working on this, here and at labs and institutions abroad.' },
      { title: 'Do useful work', text: 'Weekend hackathons to go from reading about AI safety to producing something of your own, with mentors on hand.' },
    ],
    linkTitle: 'Part of iaS',
    linkText: 'AI Safety Barcelona is part of iaS and, in April 2026, David Bravo Comas, from AI Safety Barcelona, took part in the first in-person iaS meetup in Madrid.',
    hqLabel: 'Visit iaS Madrid',
    logoAlt: 'AI Safety Barcelona logo: the Sagrada Família drawn with nodes.',
  },
} as const;
