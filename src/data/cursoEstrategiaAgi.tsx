import openaiSimbolo from '@assets/ponentes/openai.webp';
import anthropicSimbolo from '@assets/curso/simbolos/anthropic.webp';
import deepmindSimbolo from '@assets/curso/simbolos/deepmind.webp';
import aisiSimbolo from '@assets/curso/simbolos/aisi.webp';
import comisionSimbolo from '@assets/curso/simbolos/comision-europea.webp';
import onuSimbolo from '@assets/curso/simbolos/onu.webp';
import otanSimbolo from '@assets/curso/simbolos/otan.webp';
import govaiSimbolo from '@assets/curso/simbolos/govai.webp';
import randSimbolo from '@assets/curso/simbolos/rand.webp';
import apolloSimbolo from '@assets/curso/simbolos/apollo.webp';
import metrSimbolo from '@assets/curso/simbolos/metr.webp';
import securebioSimbolo from '@assets/curso/simbolos/securebio.webp';
import coefficientSimbolo from '@assets/curso/simbolos/coefficient-giving.webp';
import silviaImg from '@assets/equipo/silvia-santano.webp';
import tlaieImg from '@assets/curso/alumni/tlaie.webp';
import jaramilloImg from '@assets/curso/alumni/jaramillo.webp';
import ceronImg from '@assets/curso/alumni/ceron.webp';
import morontaImg from '@assets/curso/alumni/moronta.webp';

export const cursoEstrategiaAgiNavLabels = {
  es: 'Curso Estrategia IAG',
  en: 'AGI Strategy Course',
} as const;

// «¿Quieres empezar ya?»: las lecturas del curso en español (Altruismo Eficaz). Va en todos los sitios que
// presentan el curso en español: su página, la tarjeta de la portada, la de próximos eventos y las de Madrid y Valencia.
export const empezarYaCurso = {
  antes: '¿Quieres empezar ya? Lee en español ',
  enlace: 'las lecturas del curso',
  despues: '.',
  url: 'https://altruismoeficaz.net/colecciones/estrategia-para-la-iag',
} as const;

// Testimonios: el cargo va con sus palabras exactas (titular de LinkedIn). La sección solo se muestra
// cuando al menos uno tiene `cita`; mientras estén vacías no se ve nada en la web.
export const cursoTestimonios: {
  nombre: string;
  cargo: string;
  linkedin: string;
  foto: string;
  cita: { es: string; en: string };
}[] = [
  {
    nombre: 'Silvia Santano',
    cargo: 'AI Safety Researcher | Technical AI Governance | Software Engineer',
    linkedin: 'https://www.linkedin.com/in/silviasantano/',
    foto: silviaImg.src,
    cita: { es: '', en: '' },
  },
  {
    nombre: 'Dani Lupión',
    cargo: 'Principal Software Engineer at The Workshop - Inventors of Play',
    linkedin: 'https://www.linkedin.com/in/dani-lupion/',
    foto: '/seminario_disertantes/Dani_Lupion.jpg',
    cita: { es: '', en: '' },
  },
];

// Organizaciones donde trabajan personas formadas por BlueDot Impact (bluedot.org/courses/agi-strategy, «Our alumni
// work at»). Van en la misma cinta que los ponentes (FranjaPonentes): símbolo de 160 × 160 sacado del icono de la web
// de cada organización; ONU y OTAN, de su emblema en Wikimedia Commons. La cifra de 1500 sale de bluedot.org:
// «1,500+ alumni now work in the field».
export const cursoOrganizacionesAlumni = {
  es: [
    { nombre: 'Anthropic', logo: anthropicSimbolo },
    { nombre: 'Google DeepMind', logo: deepmindSimbolo },
    { nombre: 'OpenAI', logo: openaiSimbolo },
    { nombre: 'AI Security Institute', logo: aisiSimbolo },
    { nombre: 'Comisión Europea', logo: comisionSimbolo },
    { nombre: 'Naciones Unidas', logo: onuSimbolo },
    { nombre: 'OTAN', logo: otanSimbolo },
    { nombre: 'RAND', logo: randSimbolo },
    { nombre: 'Centre for the Governance of AI', logo: govaiSimbolo },
    { nombre: 'Apollo Research', logo: apolloSimbolo },
    { nombre: 'METR', logo: metrSimbolo },
    { nombre: 'SecureBio', logo: securebioSimbolo },
    { nombre: 'Coefficient Giving', logo: coefficientSimbolo },
  ],
  en: [
    { nombre: 'Anthropic', logo: anthropicSimbolo },
    { nombre: 'Google DeepMind', logo: deepmindSimbolo },
    { nombre: 'OpenAI', logo: openaiSimbolo },
    { nombre: 'AI Security Institute', logo: aisiSimbolo },
    { nombre: 'European Commission', logo: comisionSimbolo },
    { nombre: 'United Nations', logo: onuSimbolo },
    { nombre: 'NATO', logo: otanSimbolo },
    { nombre: 'RAND', logo: randSimbolo },
    { nombre: 'Centre for the Governance of AI', logo: govaiSimbolo },
    { nombre: 'Apollo Research', logo: apolloSimbolo },
    { nombre: 'METR', logo: metrSimbolo },
    { nombre: 'SecureBio', logo: securebioSimbolo },
    { nombre: 'Coefficient Giving', logo: coefficientSimbolo },
  ],
};

// Personas formadas por BlueDot Impact, tal como aparecen en bluedot.org/alumni (nombre, cargo y enlace de LinkedIn
// copiados de esa página; citas traducidas del original en inglés). Son de BlueDot, no de la cohorte de iaS.
export const cursoAlumniBlueDot: {
  nombre: string;
  cargo: string;
  linkedin: string;
  foto: string;
  cita?: { es: string; en: string };
}[] = [
  {
    nombre: 'Alejandro Tlaie Boria',
    cargo: 'Senior Technical Product Manager, AI Oversight, OpenMined',
    linkedin: 'https://www.linkedin.com/in/alejandro-tlaie/',
    foto: tlaieImg.src,
    cita: {
      es: 'Quería ver si dar el salto tenía sentido para mí, viniendo de un perfil técnico. Unas semanas después estoy haciendo entrevistas para puestos en este campo, con la ilusión de haber descubierto un campo nuevo en el que de verdad siento que puedo aportar.',
      en: 'I wanted to explore whether a pivot was suitable for me, coming from a technical background. Some weeks after, I am currently interviewing for position in this space, excited to have discovered a whole new exciting field, where I actually feel like I can contribute!',
    },
  },
  {
    nombre: 'Giovanna Jaramillo Gutierrez',
    cargo: 'Technology Specialist AI Safety, EU AI Office',
    linkedin: 'https://www.linkedin.com/in/giovanna-jaramillogutierrez/',
    foto: jaramilloImg.src,
    cita: {
      es: 'El curso de gobernanza de la IA da una base sólida en las dimensiones técnicas, éticas y geopolíticas de los riesgos de la IA de frontera: justo el tipo de contenido estructurado y de calidad que necesitamos para preparar a quienes hacen política, investigan o trabajan en el sector ante los retos que vienen.',
      en: 'The AI governance course offers a solid grounding in the technical, ethical, and geopolitical dimensions of frontier AI risks, exactly the kind of structured, high-quality content we need more of to prepare policymakers, researchers, and practitioners for the challenges ahead.',
    },
  },
  { nombre: 'Juan Felipe Ceron Uribe', cargo: 'AI Alignment Research Engineer, OpenAI', linkedin: 'https://www.linkedin.com/in/juan-felipe-ceron-uribe/', foto: ceronImg.src },
  { nombre: 'Felix Moronta', cargo: 'International Centre for Genetic Engineering & Biotechnology', linkedin: 'https://www.linkedin.com/in/morontafelix/', foto: morontaImg.src },
];

// «Lo que dicen quienes deciden»: las mismas citas, personas y fuentes que «What leaders are saying» de
// bluedot.org/courses/agi-strategy, en el mismo orden. En inglés, el texto original; en español, traducción de iaS.
// FOTOS: von der Leyen, Pichai y Sacks, de Wikimedia Commons con licencia libre (crédito en `creditoFotos`); la de Amodei
// la aportó iaS. Mientras `foto` esté vacío se muestran las iniciales. Para poner una, guarda la imagen
// cuadrada en public/images/citas/ con el nombre de `fotoPrevista` y copia esa ruta en `foto`.
export const cursoCitasLideres: {
  nombre: string;
  iniciales: string;
  cargo: { es: string; en: string };
  cita: { es: string; en: string };
  fuente: string;
  fotoPrevista: string;
  foto?: string;
}[] = [
  {
    nombre: 'Dario Amodei',
    iniciales: 'DA',
    cargo: { es: 'Consejero delegado de Anthropic', en: 'CEO, Anthropic' },
    cita: {
      es: 'La IA podría superar a casi todos los seres humanos en casi todo poco después de 2027.',
      en: 'AI could surpass almost all humans at almost everything shortly after 2027.',
    },
    fuente: 'https://arstechnica.com/ai/2025/01/anthropic-chief-says-ai-could-surpass-almost-all-humans-at-almost-everything-shortly-after-2027/',
    fotoPrevista: '/images/citas/amodei.jpg',
    foto: '/images/citas/amodei.jpg', // foto aportada por iaS (06-12-2026)
  },
  {
    nombre: 'Ursula von der Leyen',
    iniciales: 'UL',
    cargo: { es: 'Presidenta de la Comisión Europea', en: 'President, European Commission' },
    cita: {
      es: 'No debemos subestimar las amenazas reales que plantea la IA [mientras] tenemos una ventana de oportunidad cada vez más estrecha para guiar esta tecnología de forma responsable.',
      en: 'We should not underestimate the real threats coming from AI [while] we have a narrowing window of opportunity to guide this technology responsibly.',
    },
    fuente: 'https://neighbourhood-enlargement.ec.europa.eu/news/2023-state-union-address-president-von-der-leyen-2023-09-13_en',
    fotoPrevista: '/images/citas/von-der-leyen.jpg',
    foto: '/images/citas/von-der-leyen.jpg', // Commons: «Ursula von der Leyen 2024.jpg», EPP/Benjamin Brolet, CC BY 2.0
  },
  {
    nombre: 'Sundar Pichai',
    iniciales: 'SP',
    cargo: { es: 'Consejero delegado de Google', en: 'CEO, Google' },
    cita: {
      es: 'Siempre he pensado que la IA es la tecnología más profunda en la que trabaja la humanidad. Más profunda que el fuego, la electricidad o cualquier cosa que hayamos hecho antes… El riesgo es que, en algún momento, la humanidad pierda el control de la tecnología que está desarrollando.',
      en: "I've always thought of AI as the most profound technology humanity is working on. More profound than fire or electricity or anything that we've done in the past… The downside is, at some point, that humanity loses control of the technology it's developing.",
    },
    fuente: 'https://garrisonlovely.substack.com/p/a-compilation-of-tech-executives',
    fotoPrevista: '/images/citas/pichai.jpg',
    foto: '/images/citas/pichai.jpg', // Commons: «Sundar Pichai - 2023 (cropped).jpg», © UE/Lukasz Kobus, CC BY 4.0
  },
  {
    nombre: 'David Sacks',
    iniciales: 'DS',
    cargo: { es: 'Responsable de IA y criptomonedas de la Casa Blanca', en: 'White House AI and Crypto Czar' },
    cita: {
      es: 'Estoy totalmente a favor de acelerar el progreso tecnológico, pero hay algo inquietante en que OpenAI declare abiertamente que su misión es crear la IAG… La IAG es una posible especie sucesora… En la medida en que de verdad pueda lograrse, es motivo de preocupación.',
      en: "I'm all in favor of accelerating technological progress, but there is something unsettling about the way OpenAI explicitly declares its mission to be the creation of AGI… AGI is a potential successor species… To the extent it might actually succeed, it's a reason for concern.",
    },
    fuente: 'https://x.com/HumanHarlan/status/1864858286065111298',
    fotoPrevista: '/images/citas/sacks.jpg',
    foto: '/images/citas/sacks.jpg', // Commons: «David Sacks in March 2025.jpg», Casa Blanca, dominio público
  },
];

export const cursoEstrategiaAgiContent = {
  es: {
    eyebrow: 'Curso de Estrategia ante la IAG',
    // Antetítulo + título se leen como «Estrategia ante la IAG: 35 días para pasar a la acción» (urgencia de plazos cortos, como el STOF de BlueDot). 11-01 a 14-02-2027 = 35 días, lunes a domingo
    pageTitle: '35 días para pasar a la acción',
    // Definición bajo el título: en español, «AGI» no se entiende y «IAG» hay que explicarla (también se usa para «IA generativa»)
    definicion: '**IAG** (inteligencia artificial general): no tiene una definición cerrada, pero se llama así a una IA capaz de igualar o superar a las personas en la mayoría de las tareas intelectuales. Aún no existe, y empresas como OpenAI y Google DeepMind trabajan para crearla.',
    // Frase de entrada con enlace: el texto de «link» es el que se enlaza a «href»
    heroText: {
      before: 'Puede que la IAG llegue muy pronto y, si es así, muchos planes a largo plazo no darán fruto en los próximos 18 meses; en este curso entenderás qué está en juego, qué puede salir mal y qué se puede hacer ya, y saldrás con un plan propio para empezar a actuar. Lo organiza **iaS** con el currículo de ',
      link: 'BlueDot Impact',
      href: 'https://bluedot.org/courses/agi-strategy',
      after: '.',
    },
    // La única cita fija es la reunión semanal de 2 h; las lecturas se hacen cuando cada cual quiera (no poner «5 h a la semana»: suena a 5 h fijas)
    chips: ['Gratis', 'En línea', 'En español', '5 semanas', 'Una reunión de 2 h a la semana', 'Lecturas a tu ritmo', 'Sin requisitos técnicos'],
    // Tarjeta de la portada, junto al título
    heroCard: 'Un curso gratuito de cinco semanas, en línea y en español, para entender la estrategia ante la IAG y salir con un plan propio para contribuir.',
    heroCardMeta: 'Del 11 de enero al 14 de febrero de 2027',
    heroCtaPlazo: 'Inscríbete hasta el 13 de diciembre',
    opcionIngles: { antes: '¿Prefieres hacerlo en inglés?', enlace: 'Inscríbete en el curso de BlueDot Impact' },
    heroImageAlt: 'Público en un evento de iaS en Madrid, con el logo de BlueDot Impact en la pantalla.',
    ctaHint: 'Formulario de 5 minutos. Sabrás si tienes plaza antes del 21 de diciembre.',
    // Párrafo con enlace: el texto de «link» es el que se enlaza a «href»
    startNowNote: {
      before: '¿Quieres empezar ya? Lee en español ',
      link: 'las lecturas del curso',
      href: 'https://altruismoeficaz.net/colecciones/estrategia-para-la-iag',
      after: ', traducidas por Altruismo Eficaz.',
    },
    beneficiosTitle: 'Qué te llevas',
    beneficios: [
      { titulo: 'Entender el panorama', texto: 'Qué impulsa el progreso de la IA, hacia dónde puede ir y por qué vías podría causar daños graves.' },
      { titulo: 'Debatir con otras personas', texto: 'Cada semana, dos horas de debate en grupo con personas de perfiles muy distintos que se toman en serio el problema.' },
      { titulo: 'Salir con un plan', texto: 'La última semana eliges un área, profundizas en ella y preparas tu propio plan para contribuir.' },
    ],
    alumniTitle: 'Más de 1500 personas formadas por BlueDot Impact trabajan hoy en el campo, en organizaciones como:',
    personasTitle: 'Se han formado con BlueDot',
    personasIntro: 'Algunas de las personas que han pasado por los cursos de BlueDot Impact:',
    paraQuienTitle: '¿Para quién es?',
    perfiles: [
      { titulo: 'Tienes experiencia profesional', texto: 'Vienes de la política, la seguridad, las operaciones o la ingeniería y quieres reorientar lo que sabes hacia la seguridad de la IA.' },
      { titulo: 'Vas hacia la investigación o la gobernanza', texto: 'Te preparas para un puesto técnico o de gobernanza y quieres tener antes la visión estratégica.' },
      { titulo: 'Acabas de llegar al campo', texto: 'No tienes experiencia en el tema, pero quieres dar pasos que tengan un impacto real.' },
    ],
    noEncajas: '¿Dudas de si encajas? Inscríbete de todos modos: en cohortes recientes de BlueDot ha habido personas de la docencia, el derecho, la ingeniería y la organización social.',
    comoTitle: 'Cómo funciona',
    pasos: [
      { etiqueta: 'Paso 1', titulo: 'Inscríbete en 5 minutos', texto: 'Rellena el formulario antes del 13 de diciembre. Sabrás si tienes plaza antes del 21 de diciembre, con tiempo para organizarte.' },
      { etiqueta: 'Paso 2', titulo: 'Cinco semanas en línea', texto: 'Del 11 de enero al 14 de febrero de 2027. La única cita fija es una reunión en grupo de dos horas a la semana, en línea, para debatir el contenido. Las lecturas y los ejercicios, unas tres horas, los haces a tu ritmo, cuando te venga bien.' },
      { etiqueta: 'Paso 3', titulo: 'Y después', texto: 'Terminas con un plan propio y con los siguientes pasos que propone el curso: cursos para profundizar y programas a los que presentarte.' },
    ],
    temarioTitle: 'Temario',
    semanaLabel: 'Semana',
    unidades: [
      { titulo: 'La carrera hacia la IAG', texto: 'Qué está en juego, qué futuro queremos y por qué cuesta tanto que los distintos actores se coordinen.' },
      { titulo: 'Qué impulsa el progreso de la IA', texto: 'De qué depende el avance, qué pueden hacer ya los sistemas más capaces y cómo podría acelerarse.' },
      { titulo: 'Vías hacia el daño', texto: 'Pérdida de control, autoritarismo y uso indebido en biología.' },
      { titulo: 'Estrategias para la transición', texto: 'El reto técnico, cómo gobernar la transición, a qué ritmo avanzar y las principales objeciones.' },
      { titulo: 'Empieza a contribuir', texto: 'Eliges un área, profundizas en ella y haces tu plan.' },
    ],
    testimoniosTitle: 'Qué dicen quienes lo han hecho',
    lideresTitle: 'Lo que dicen quienes deciden',
    curriculoDe: 'Con el currículo de',
    creditoFotos: 'Fotos: EPP/Benjamin Brolet (CC BY 2.0); © Unión Europea/Lukasz Kobus (CC BY 4.0); Casa Blanca (dominio público), vía Wikimedia Commons.',
    fuenteLabel: 'Fuente',
    fuenteAria: 'Fuente de la cita de',
    pestanaNueva: 'se abre en una pestaña nueva',
    bandaEyebrow: 'Curso gratuito en línea · Estrategia ante la IAG',
    bandaTitle: '35 días para pasar a la acción',
    note: '**BlueDot Impact** es el principal acelerador de talento para una IA segura, y desde **iaS** somos referente en seguridad de la inteligencia artificial en español, formando y acompañando a profesionales en la orientación de sus carreras y apoyando proyectos dedicados a construir una IA más segura.',
  },
  en: {
    eyebrow: 'AGI Strategy Course',
    pageTitle: '35 days to take action',
    definicion: '**AGI** (artificial general intelligence): there is no settled definition, but the term refers to AI that can match or surpass people at most intellectual tasks. It does not exist yet, and companies such as OpenAI and Google DeepMind are working to build it.',
    heroText: {
      before: 'AGI may arrive very soon and, if it does, many long-term plans will not pay off within the next 18 months; in this course you will understand what is at stake, what could go wrong and what can be done now, and leave with your own plan to start acting. Run by **iaS** using the ',
      link: 'BlueDot Impact',
      href: 'https://bluedot.org/courses/agi-strategy',
      after: ' curriculum.',
    },
    chips: ['Free', 'Online', 'In Spanish', '5 weeks', 'One 2-hour meeting a week', 'Readings at your own pace', 'No technical background needed'],
    heroCard: 'A free five-week course, online and in Spanish, to understand AGI strategy and leave with your own plan to contribute.',
    heroCardMeta: 'January 11 to February 14, 2027',
    heroCtaPlazo: 'Apply by December 13',
    opcionIngles: { antes: 'Prefer to take it in English?', enlace: 'Apply to the BlueDot Impact course' },
    heroImageAlt: 'Audience at an iaS event in Madrid, with the BlueDot Impact logo on screen.',
    ctaHint: '5-minute form. You will know whether you have a place before December 21.',
    startNowNote: {
      before: 'If you want to get started now, BlueDot Impact offers ',
      link: 'The Future of AI',
      href: 'https://bluedot.org/courses/future-of-ai',
      after: ', a free, self-paced course that takes about two hours and requires no application.',
    },
    beneficiosTitle: 'What you get',
    beneficios: [
      { titulo: 'Understand the landscape', texto: 'What drives AI progress, where it could go, and the pathways through which it could cause serious harm.' },
      { titulo: 'Discuss with others', texto: 'Every week, a two-hour group discussion with people from very different backgrounds who take the problem seriously.' },
      { titulo: 'Leave with a plan', texto: 'In the final week you choose an area, go deep into it, and build your own plan to contribute.' },
    ],
    personasTitle: 'Trained by BlueDot',
    personasIntro: 'Some of the people who took BlueDot Impact courses:',
    alumniTitle: 'More than 1,500 people trained by BlueDot Impact now work in the field, at organizations such as:',
    paraQuienTitle: 'Who is it for?',
    perfiles: [
      { titulo: 'You have professional experience', texto: 'You come from policy, security, operations, or engineering and want to redirect your skills toward AI safety.' },
      { titulo: 'You are heading into research or governance', texto: 'You are preparing for a technical or governance role and want the strategic picture first.' },
      { titulo: 'You are new to the field', texto: 'You have no background in the topic, but you want to take steps that have real impact.' },
    ],
    noEncajas: 'Not sure you fit? Apply anyway: recent BlueDot cohorts have included teachers, lawyers, engineers, and grassroots organizers.',
    comoTitle: 'How it works',
    pasos: [
      { etiqueta: 'Step 1', titulo: 'Apply in 5 minutes', texto: 'Fill in the form by December 13. You will know whether you have a place before December 21, with time to get organized.' },
      { etiqueta: 'Step 2', titulo: 'Five weeks online', texto: 'January 11 to February 14, 2027. The only fixed commitment is a two-hour online group meeting each week to discuss the content. The readings and exercises, about three hours, you do at your own pace, whenever suits you.' },
      { etiqueta: 'Step 3', titulo: 'And then', texto: 'You finish with your own plan and the next steps the course suggests: deeper-dive courses and programs to apply to.' },
    ],
    temarioTitle: 'Curriculum',
    semanaLabel: 'Week',
    unidades: [
      { titulo: 'The race to AGI', texto: 'What is at stake, what future we want, and why coordination between actors is so hard.' },
      { titulo: 'Drivers of AI progress', texto: 'What progress depends on, what the most capable systems can already do, and how it could accelerate.' },
      { titulo: 'Pathways to harm', texto: 'Loss of control, authoritarianism, and biological misuse.' },
      { titulo: 'Strategies for the transition', texto: 'The technical challenge, governing the transition, pacing, and the main objections.' },
      { titulo: 'Start contributing', texto: 'You choose an area, go deep into it, and make your plan.' },
    ],
    testimoniosTitle: 'What participants say',
    lideresTitle: 'What leaders are saying',
    curriculoDe: 'Curriculum by',
    creditoFotos: 'Photos: EPP/Benjamin Brolet (CC BY 2.0); © European Union/Lukasz Kobus (CC BY 4.0); The White House (public domain), via Wikimedia Commons.',
    fuenteLabel: 'Source',
    fuenteAria: 'Source of the quote by',
    pestanaNueva: 'opens in a new tab',
    bandaEyebrow: 'Free online course · AGI Strategy',
    bandaTitle: '35 days to take action',
    note: '**BlueDot Impact** is the leading talent accelerator for safe AI, and from **iaS** we are a reference point in AI safety in Spanish—training and supporting professionals in shaping their careers and backing projects dedicated to building safer AI.',
  },
} as const;
