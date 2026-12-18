import osmaniImg from '@assets/osmani.jpeg';
import luciaImg from '@assets/equipo/lucia-kubusch.webp';
import arantxaImg from '@assets/equipo/arantxa-amezua.webp';
import gretelImg from '@assets/equipo/gretel-schaj.webp';
import francaImg from '@assets/equipo/franca-velasco.webp';
import eduardoImg from '@assets/equipo/eduardo-mignot.webp';
import jessImg from '@assets/equipo/jess-bergs.webp';
import silviaImg from '@assets/equipo/silvia-santano.webp';
import annaImg from '@assets/equipo/anna-kurasova.webp';
import mauricioImg from '@assets/equipo/mauricio-gutierrez.webp';

export interface EquipoContent {
  es: {
    heroTitle: string;
    heroSubtitle: string;
    coordinacionTitle: string;
    comunicacionTitle: string;
    governance: string;
    voluntariadoTitle: string;
    asesoriaTitle: string;
    joinTitle: string;      
    joinSubtitle: string;   
    boton: string;
  };
  en: {
    heroTitle: string;
    heroSubtitle: string;
    coordinacionTitle: string;
    comunicacionTitle: string;
    governance: string;
    voluntariadoTitle: string;
    asesoriaTitle: string;
    joinTitle: string;      
    joinSubtitle: string;  
    boton: string;
  };
}

export const equipoContent: EquipoContent = {
  es: {
    heroTitle: "Equipo",
    heroSubtitle: "Al frente de **iaS** está **Osmani Redondo**, quien ha pasado la última década desarrollando teorías del cambio, estrategias de impacto, marcos de comunicación, construcción de coaliciones y sistemas de gestión, primero en la práctica clínica de la odontología, después en la gestión cultural, luego en Telefónica Tech, tras reconvertirse al desarrollo de software y obtener la certificación profesional de arquitectura cloud para trabajar con AWS y GCP, y hoy en la seguridad de la IA, en **iaS**, en los únicos seminarios de **BlueDot Impact** en habla hispana, que dirige, y es asesora del **Career Bootcamp** del **Centre for Effective Altruism (CEA)**, donde orienta a profesionales que reconducen su carrera hacia la seguridad de la IA. Es miembro de **OdiseIA**, el Observatorio del Impacto Social y Ético de la IA reconocido por la UNESCO, y de la **Red de Mentores de Madrid Emprende**, y ha formado parte del jurado del **Global South AI Safety Hackathon** de **Apart Research**.",
    coordinacionTitle: "Coordinación",
    comunicacionTitle: "Comunicación",
    governance: "Las decisiones estratégicas de iaS las toma el equipo de coordinación, formado por quien dirige iaS y las personas responsables de cada área. En cada ciudad, las delegaciones, como iaS Valencia, y los grupos que forman parte de iaS, como AI Safety Barcelona, organizan sus propios eventos, programas y red local dentro del marco común de iaS, que nació en Madrid en febrero de 2026 y cuyo equipo trabaja hoy desde distintas ciudades.",
    voluntariadoTitle: "Voluntariado",
    asesoriaTitle: "Asesoría",
    joinTitle: "¿Quieres construir el futuro de la seguridad de la IA en español?",
    joinSubtitle: "**iaS** lleva funcionando solo unos meses, y ya sostiene los únicos seminarios de BlueDot Impact en habla hispana, la puerta de entrada a un campo que en español está casi entero por construir; unirte ahora es levantar esa infraestructura desde la base, no encajar en una ya terminada.",
    boton: "Ver las vacantes"
  },
  en: {
    heroTitle: "Team",
    heroSubtitle: "Leading **iaS** is **Osmani Redondo**, who has spent the last decade developing theories of change, impact strategies, communication frameworks, coalition building and management systems, first in clinical dental practice, then in cultural management, then at Telefónica Tech, after retraining as a software developer and becoming a certified professional cloud architect working with AWS and GCP, and today in AI safety, at **iaS**, in the only **BlueDot Impact** seminars in Spanish, which Osmani directs; Osmani is also an advisor to the **Centre for Effective Altruism (CEA)** **Career Bootcamp**, guiding professionals who are redirecting their careers towards AI safety. Osmani is a member of **OdiseIA**, the UNESCO-recognised Observatory for the Social and Ethical Impact of AI, and of the **Madrid Emprende Mentor Network**, and has served on the judging panel of the **Global South AI Safety Hackathon** by **Apart Research**.",
    coordinacionTitle: "Coordination",
    comunicacionTitle: "Communications",
    governance: "iaS's strategic decisions are made by its coordination team, made up of the director and the lead of each area. In each city, chapters such as iaS Valencia and groups that are part of iaS such as AI Safety Barcelona run their own events, programmes and local network within the shared framework of iaS, which began in Madrid in February 2026 and whose team now works from different cities.",
    voluntariadoTitle: "Volunteers",
    asesoriaTitle: "Advisors",
    joinTitle: "Do you want to build the future of AI safety in Spanish?",
    joinSubtitle: "**iaS** has only been running for a few months, and it already sustains BlueDot Impact's only Spanish-speaking seminars, the entry point to a field that is almost entirely unbuilt in Spanish; joining now means building that infrastructure from the ground up, not fitting into one that's already finished.",
    boton: "See the open roles"
  }
};

// Personas que aparecen en /equipo. Para añadir a alguien basta con una entrada nueva;
// `grupo: 'direccion'` se muestra arriba, junto a la biografía; el resto, en la cuadrícula.
// `grupo: 'comunicacion'` (Comunicación: Eduardo, Franca y Mauricio) va en su propio bloque, debajo de coordinación.
// `grupo: 'voluntariado'` se muestra debajo de coordinación, con su propio título, solo si hay alguien.
// `grupo` permite sumar más adelante asesores (con su `area`) o delegaciones sin tocar el componente.
// La foto se importa desde src/assets/equipo (cuadrada); si falta, la ficha muestra las iniciales.

export type GrupoEquipo = 'direccion' | 'coordinacion' | 'comunicacion' | 'voluntariado' | 'asesores' | 'delegaciones';

export interface MiembroEquipo {
  nombre: string;
  cargo: { es: string; en: string };
  // Tratamiento delante del nombre, por idioma (Dra. / Dr.); el ancla y las iniciales salen solo del nombre
  tratamiento?: { es: string; en: string };
  linkedin?: string;
  web?: string;
  foto?: ImageMetadata;
  grupo: GrupoEquipo;
  area?: { es: string; en: string };
  // Personas que trabajan en Madrid y salen en el equipo de la sede (/delegaciones/madrid), además de la dirección
  sede?: 'madrid';
}

// Nombre tal como se muestra: con su tratamiento, si lo tiene
export const nombreVisible = (m: MiembroEquipo, lang: 'es' | 'en') =>
  m.tratamiento ? `${m.tratamiento[lang]} ${m.nombre}` : m.nombre;

export const miembrosEquipo: MiembroEquipo[] = [
  {
    nombre: 'Osmani Redondo',
    cargo: { es: 'Dirige iaS', en: 'Director of iaS' },
    linkedin: 'https://www.linkedin.com/in/osmani/',
    foto: osmaniImg,
    grupo: 'direccion',
  },
  {
    nombre: 'Arantxa Amezua',
    cargo: { es: 'Operaciones', en: 'Operations' },
    linkedin: 'https://www.linkedin.com/in/arantxa-amezua-809137162/',
    foto: arantxaImg,
    grupo: 'coordinacion',
  },
  {
    nombre: 'Lucía Kubusch',
    cargo: { es: 'Legal y Gobernanza de IA', en: 'Legal & AI Governance' },
    linkedin: 'https://www.linkedin.com/in/lucia-kubusch/',
    foto: luciaImg,
    grupo: 'coordinacion',
  },
  {
    nombre: 'Gretel Schaj',
    cargo: { es: 'Proyectos Especiales', en: 'Special Projects' },
    linkedin: 'https://www.linkedin.com/in/gretel-schaj/',
    foto: gretelImg,
    grupo: 'coordinacion',
  },
  {
    nombre: 'Silvia Santano',
    cargo: { es: 'Responsable de Programas', en: 'Program Manager' },
    linkedin: 'https://www.linkedin.com/in/silviasantano/',
    foto: silviaImg,
    grupo: 'coordinacion',
    sede: 'madrid',
  },
  {
    nombre: 'Anna Kurasova',
    tratamiento: { es: 'Dra.', en: 'Dr.' },
    cargo: { es: 'Responsable de Apoyo a Grupos Universitarios', en: 'University Group Support Lead' },
    linkedin: 'https://www.linkedin.com/in/dr-anna-kurasova/',
    foto: annaImg,
    grupo: 'coordinacion',
    sede: 'madrid',
  },
  {
    nombre: 'Eduardo Mignot',
    cargo: { es: 'Responsable de Comunicación', en: 'Head of Communications' },
    linkedin: 'https://www.linkedin.com/in/eduardomignot/',
    foto: eduardoImg,
    grupo: 'comunicacion',
  },
  {
    nombre: 'Franca Velasco',
    cargo: { es: 'Redacción y Edición de textos', en: 'Copywriting & Text Editing' },
    linkedin: 'https://www.linkedin.com/in/francavelasco/',
    web: 'https://francavelasco.es/',
    foto: francaImg,
    grupo: 'comunicacion',
  },
  {
    nombre: 'Mauricio Gutiérrez',
    cargo: { es: 'Edición de vídeo', en: 'Video Editing' },
    linkedin: 'https://www.linkedin.com/in/mauricio-gutierrez-audio/',
    foto: mauricioImg,
    grupo: 'comunicacion',
  },
  // Cargo con sus palabras exactas (titular de LinkedIn), igual en los dos idiomas
  {
    nombre: 'Jess Bergs',
    cargo: { es: 'R&D Engineering Lead | Human-AI Interaction @ UK AISI, Research Unit', en: 'R&D Engineering Lead | Human-AI Interaction @ UK AISI, Research Unit' },
    linkedin: 'https://www.linkedin.com/in/jbergs/',
    foto: jessImg,
    grupo: 'asesores',
  },
];
