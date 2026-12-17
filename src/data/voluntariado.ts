// Página /vacantes (/en/open-positions): puestos de voluntariado abiertos en iaS, con la estructura de la página de vacantes de SAIN
// (un único formulario, qué se pregunta, qué pasa después y una ficha por puesto).
// Los textos admiten enlaces con la sintaxis [texto](url). Las rutas internas se escriben en español (/equipo#…, /red…):
// en la versión inglesa se traducen solas. Cada puesto tiene su página, /vacantes/<id> (EN /en/open-positions/<id>), que es la URL
// que se envía a 80.000 Horas y a EA Opportunities.

export const formularioVoluntariado = 'https://airtable.com/appjg7pwM6YVmobZ6/pagwSR5eXQrXJoz4e/form';
export const correoVoluntariado = 'operaciones@aisafety.es';

// Página de cada puesto
export const rutaPuesto = (id: string, lang: 'es' | 'en') =>
  lang === 'es' ? `/vacantes/${id}` : `/en/open-positions/${id}`;

// Anclas que tuvo la página antes de que cada puesto tuviera la suya; /vacantes#<ancla> redirige a la página del puesto.
export const anclasAntiguas: Record<string, string> = {
  diseno: 'diseno-grafico',
  redias: 'comunidades',
  'diseno-grafico': 'diseno-grafico',
  comunidades: 'comunidades',
};

// El campo «¿A qué puesto te apuntas?» del formulario es «Puesto al que se apunta» (fldgN9eoDHnuQ9xjM) en Volunteer application;
// el valor tiene que coincidir letra por letra con la opción del formulario.
export const formularioConPuesto = (opcion: string) =>
  `${formularioVoluntariado}?${encodeURIComponent('prefill_Puesto al que se apunta')}=${encodeURIComponent(opcion)}`;

const L = {
  instagram: 'https://www.instagram.com/seguridad_de_la_ia',
  youtube: 'https://www.youtube.com/@seguridad-de-la-ia',
  linkedin: 'https://www.linkedin.com/company/seguridad-de-la-ia/',
  substack: 'https://seguridaddelaia.substack.com',
  discord: 'https://discord.com/invite/gm6v9Cwa58',
  bluedot: 'https://bluedot.org/',
  calendarioRedias: 'https://luma.com/rediaS',
  lumaIas: 'https://luma.com/iaS-SeguridadelaIA',
  formulario: formularioVoluntariado,
  correo: `mailto:${correoVoluntariado}`,
  seminarios: '/seminario-bluedot-impact',
  curso: '/curso-estrategia-agi',
  red: '/red',
  web: '/',
  eduardo: '/equipo#eduardo-mignot',
  franca: '/equipo#franca-velasco',
  arantxa: '/equipo#arantxa-amezua',
  diseno: '/vacantes/diseno-grafico',
};

export interface Puesto {
  id: string;
  // Opción exacta del formulario, para el botón que la deja elegida
  opcionFormulario: string;
  titulo: string;
  dedicacion: string;
  responde: string;
  descripcion: string;
  tareas: string[];
  perfil: { etiqueta: string; texto: string }[];
  conQuien: string;
  comoApuntarte: string;
}

export interface VoluntariadoContent {
  metaTitle: string;
  metaDescription: string;
  imageAlt: string;
  titulo: string;
  bajada: string;
  botonFormulario: string;
  puestosAbiertos: string;
  funcionaTitulo: string;
  funcionaTexto: string[];
  formularioTitulo: string;
  formularioTexto: string;
  preguntamosTitulo: string;
  preguntamos: string[];
  despuesTitulo: string;
  despues: { paso: string; texto: string }[];
  dudas: string;
  tareasTitulo: string;
  perfilTitulo: string;
  conQuienTitulo: string;
  comoApuntarteTitulo: string;
  botonPuesto: string;
  verPuesto: string;
  todasLasVacantes: string;
  otrasVacantes: string;
  bandaTitulo: string;
  bandaTexto: string;
  puestos: Puesto[];
}

export const voluntariadoContent: Record<'es' | 'en', VoluntariadoContent> = {
  es: {
    metaTitle: 'Vacantes | Seguridad de la IA España',
    metaDescription:
      'Vacantes de voluntariado en iaS: diseño gráfico y REDiaS. Un único formulario y respuesta en un máximo de 7 días hábiles.',
    imageAlt: 'Personas de iaS en un encuentro en Madrid',
    titulo: 'iaS busca voluntariado',
    bajada:
      'Ahora mismo hay {n} vacantes. Revisamos las solicitudes según llegan, así que puedes apuntarte cuando quieras.',
    botonFormulario: 'Formulario de voluntariado',
    puestosAbiertos: 'Vacantes',
    funcionaTitulo: 'iaS funciona con voluntariado',
    funcionaTexto: [
      'Todos los puestos de esta página son voluntarios, por ahora. Los ocupan personas a las que les importa que la IA avanzada sea segura y que pueden dedicarle entre 2 y 4 horas a la semana, además de sus estudios o su trabajo.',
      `iaS es el primer espacio de seguridad de la IA en español: organizamos [seminarios en línea](${L.seminarios}) el primer y el tercer miércoles de cada mes, lanzamos en enero de 2027 la primera cohorte en castellano del [Curso de Estrategia ante la IAG](${L.curso}), con el currículo de [BlueDot Impact](${L.bluedot}), y coordinamos [REDiaS](${L.red}), la red de grupos de seguridad de la IA del mundo hispanohablante.`,
    ],
    formularioTitulo: 'Un único formulario para todos los puestos',
    formularioTexto: `Rellenar el [formulario](${L.formulario}) lleva entre 10 y 15 minutos. En la pregunta «¿A qué puesto te apuntas?» elige el tuyo; si ninguno encaja contigo, elige «Ninguno en concreto» y cuéntanos qué te gustaría aportar.`,
    preguntamosTitulo: 'Qué te preguntamos',
    preguntamos: [
      'Nombre, correo, país y ciudad',
      'A qué te dedicas y tu enlace de LinkedIn o CV',
      'Tu experiencia en seguridad de la IA y qué riesgos te parecen más importantes',
      'El puesto, las áreas en las que quieres colaborar y qué aportarías',
      'Horas a la semana y horarios en los que puedes reunirte',
    ],
    despuesTitulo: 'Qué pasa después',
    despues: [
      { paso: 'Solicitud', texto: 'no hay fecha límite.' },
      { paso: 'Revisión', texto: 'leemos las solicitudes según llegan y respondemos en un máximo de 7 días hábiles.' },
      { paso: 'Charla', texto: 'si tu perfil encaja, hablamos 30 minutos sobre el puesto y tu motivación.' },
      { paso: 'Primer encargo', texto: 'una tarea pequeña, de 2 a 4 horas, del área en la que vas a trabajar.' },
      {
        paso: 'Incorporación',
        texto: `acceso a las herramientas del equipo (Slack, Notion y Drive) y una reunión de seguimiento cada dos semanas con [Operaciones](${L.arantxa}).`,
      },
    ],
    dudas: `¿Dudas? Escribe a [${correoVoluntariado}](${L.correo})`,
    tareasTitulo: 'Qué harías',
    perfilTitulo: 'Perfil preferido',
    conQuienTitulo: 'Con quién trabajarías',
    comoApuntarteTitulo: 'Cómo apuntarte',
    botonPuesto: 'Apúntate a este puesto',
    verPuesto: 'Ver el puesto',
    todasLasVacantes: 'Todas las vacantes',
    otrasVacantes: 'Otras vacantes',
    bandaTitulo: '¿Ningún puesto encaja contigo?',
    bandaTexto: 'Apúntate igualmente: en el formulario, elige «Ninguno en concreto» y cuéntanos qué te gustaría aportar.',
    puestos: [
      {
        id: 'diseno-grafico',
        // La opción del formulario sigue siendo «Diseñadora gráfica» hasta que se renombre en Airtable
        opcionFormulario: 'Diseñadora gráfica',
        titulo: 'Diseñador/a gráfico/a',
        dedicacion: 'De 2 a 4 horas a la semana, en remoto',
        responde: `Depende de [Eduardo (Comunicación)](${L.eduardo})`,
        descripcion: `Dar a iaS una identidad visual reconocible y aplicarla en todo lo que se publica, desde las redes y las miniaturas de [YouTube](${L.youtube}) hasta la web [aisafety.es](${L.web}) y los materiales del [Curso de Estrategia ante la IAG](${L.curso}).`,
        tareas: [
          'Definir y documentar la identidad visual de iaS: logotipo, colores, tipografías y plantillas.',
          `Diseñar las piezas de la publicación semanal en [Instagram](${L.instagram}), [LinkedIn](${L.linkedin}), [YouTube](${L.youtube}) y [Substack](${L.substack}).`,
          `Diseñar las miniaturas de los vídeos de los [seminarios](${L.seminarios}) en [YouTube](${L.youtube}).`,
          `Diseñar las páginas de [aisafety.es](${L.web}) en Figma u otra herramienta, para que las construya el equipo de web.`,
          'Crear y mantener en Notion y en Google Drive un banco de recursos gráficos para todo el equipo: logotipos, plantillas y fondos para presentaciones.',
          `Preparar los materiales de cursos y eventos: diapositivas, certificados, portadas de [Luma](${L.lumaIas}) y carteles.`,
          `Incorporar las indicaciones de [Eduardo](${L.eduardo}) sobre estilo y prioridades.`,
        ],
        perfil: [
          { etiqueta: 'Campo', texto: 'abierto. Ayuda venir de diseño gráfico, diseño de producto, bellas artes o comunicación visual.' },
          { etiqueta: 'Nivel', texto: 'no importa; pesa más el portafolio que los títulos.' },
          {
            etiqueta: 'Experiencia',
            texto:
              'diseño gráfico e identidad visual, con portafolio. Manejo de Figma y Adobe Photoshop. Se valora haber diseñado páginas web o piezas para redes.',
          },
          {
            etiqueta: 'Habilidades',
            texto:
              'criterio visual, saber hacer plantillas que otras personas del equipo puedan usar, cumplir plazos y explicar decisiones de diseño a quien no es diseñador.',
          },
        ],
        conQuien: `[Eduardo (Comunicación)](${L.eduardo}), Mauricio (vídeo largo) y el equipo de web.`,
        comoApuntarte: `en el [formulario](${L.formulario}), en «¿A qué puesto te apuntas?», elige la opción de diseño gráfico. Pon el enlace a tu portafolio en «LinkedIn o CV».`,
      },
      {
        id: 'comunidades',
        opcionFormulario: 'Responsable de comunidades (REDiaS)',
        titulo: 'Responsable de comunidades (REDiaS)',
        dedicacion: 'De 2 a 4 horas a la semana, en remoto',
        responde: `Depende de [Arantxa (Operaciones)](${L.arantxa})`,
        descripcion: `Mantener vivos y ordenados los grupos de iaS en [Discord](${L.discord}), WhatsApp y Signal, y coordinar [REDiaS](${L.red}), la red de grupos de seguridad de la IA en español.`,
        tareas: [
          `Dar la bienvenida a cada persona nueva en [Discord](${L.discord}), WhatsApp y Signal en menos de 24 horas y pedirle que se presente.`,
          'Moderar los canales: aplicar las normas de convivencia, eliminar los mensajes no deseados y mantener ordenados los temas.',
          `Anunciar en todos los canales los [seminarios](${L.seminarios}), el [Curso de Estrategia ante la IAG](${L.curso}) y el [boletín Semana iaS](${L.substack}).`,
          `Publicar en [Discord](${L.discord}) un recurso a la semana: un curso, un artículo, una traducción o una convocatoria.`,
          `Mantener al día el [calendario de REDiaS](${L.calendarioRedias}) con los eventos de iaS y de las organizaciones amigas, y pedir los suyos a quien no los comparta.`,
          'Coordinarte con los responsables de cada grupo y derivar a cada persona al grupo de su país.',
          'Proponer actividades para la red, como grupos de lectura o hackatones pequeñas.',
        ],
        perfil: [
          { etiqueta: 'Campo', texto: 'abierto. Ayuda venir de la dinamización de grupos, educación, organización de eventos o altruismo eficaz.' },
          { etiqueta: 'Nivel', texto: 'no importa.' },
          {
            etiqueta: 'Experiencia',
            texto:
              'haber moderado o dinamizado un grupo en línea (Discord, WhatsApp, Slack o similares). Se valora conocer el ecosistema de seguridad de la IA o del altruismo eficaz.',
          },
          {
            etiqueta: 'Habilidades',
            texto: 'responder rápido y con buen tono, constancia, tacto para moderar y facilidad para coordinar a personas de varios países y husos horarios.',
          },
        ],
        conQuien: `[Arantxa (Operaciones)](${L.arantxa}), [Eduardo (Comunicación)](${L.eduardo}) y los responsables de los grupos de [REDiaS](${L.red}) internacionales.`,
        comoApuntarte: `en el [formulario](${L.formulario}), en «¿A qué puesto te apuntas?», elige «Responsable de comunidades (REDiaS)».`,
      },
    ],
  },
  en: {
    metaTitle: 'Open positions | AI safety Spain',
    metaDescription:
      'Open volunteer roles at iaS: graphic design and REDiaS. One form for every role and a reply within 7 working days.',
    imageAlt: 'iaS members at a gathering in Madrid',
    titulo: 'iaS is looking for volunteers',
    bajada: 'There are {n} open roles right now. We review applications as they arrive, so you can apply whenever you like.',
    botonFormulario: 'Volunteer application form',
    puestosAbiertos: 'Open roles',
    funcionaTitulo: 'iaS runs on volunteers',
    funcionaTexto: [
      'Every role on this page is a volunteer role, for now. They are held by people who care about advanced AI being safe and who can give it 2 to 4 hours a week alongside their studies or work.',
      `iaS is the first AI safety space in Spanish: we run [online seminars](${L.seminarios}) on the first and third Wednesday of every month, in January 2027 we launch the first Spanish-language cohort of [BlueDot Impact](${L.bluedot})'s [AGI Strategy course](${L.curso}), and we coordinate [REDiaS](${L.red}), the network of AI safety groups across the Spanish-speaking world.`,
    ],
    formularioTitulo: 'One form for every role',
    formularioTexto: `The [form](${L.formulario}) takes 10 to 15 minutes. Under «¿A qué puesto te apuntas?» (which role are you applying for?) pick yours; if none fits you, choose «Ninguno en concreto» (none in particular) and tell us what you would like to contribute. The form is in Spanish.`,
    preguntamosTitulo: 'What we ask',
    preguntamos: [
      'Name, email, country and city',
      'What you do and a link to your LinkedIn or CV',
      'Your experience in AI safety and which risks you consider most important',
      'The role, the areas you want to help with and what you would bring',
      'Hours per week and the times you can meet',
    ],
    despuesTitulo: 'What happens next',
    despues: [
      { paso: 'Application', texto: 'there is no deadline.' },
      { paso: 'Review', texto: 'we read applications as they arrive and reply within 7 working days.' },
      { paso: 'Conversation', texto: 'if your profile fits, we talk for 30 minutes about the role and your motivation.' },
      { paso: 'First task', texto: 'a small 2-to-4-hour task in the area you will work in.' },
      {
        paso: 'Onboarding',
        texto: `access to the team's tools (Slack, Notion and Drive) and a check-in every two weeks with [Operations](${L.arantxa}).`,
      },
    ],
    dudas: `Questions? Write to [${correoVoluntariado}](${L.correo})`,
    tareasTitulo: 'What you would do',
    perfilTitulo: 'Preferred background',
    conQuienTitulo: 'Who you would work with',
    comoApuntarteTitulo: 'How to apply',
    botonPuesto: 'Apply for this role',
    verPuesto: 'See the role',
    todasLasVacantes: 'All open positions',
    otrasVacantes: 'Other open positions',
    bandaTitulo: 'No role that fits you?',
    bandaTexto: 'Apply anyway: on the form, choose «Ninguno en concreto» (none in particular) and tell us what you would like to contribute.',
    puestos: [
      {
        id: 'diseno-grafico',
        opcionFormulario: 'Diseñadora gráfica',
        titulo: 'Graphic designer',
        dedicacion: '2 to 4 hours a week, remote',
        responde: `Reports to [Eduardo (Communications)](${L.eduardo})`,
        descripcion: `Give iaS a recognisable visual identity and apply it to everything it publishes, from social media and [YouTube](${L.youtube}) thumbnails to the [aisafety.es](${L.web}) website and the [AGI Strategy course](${L.curso}) materials.`,
        tareas: [
          "Define and document iaS's visual identity: logo, colours, typefaces and templates.",
          `Design the visuals for the weekly post on [Instagram](${L.instagram}), [LinkedIn](${L.linkedin}), [YouTube](${L.youtube}) and [Substack](${L.substack}).`,
          `Design the thumbnails for the [seminar](${L.seminarios}) videos on [YouTube](${L.youtube}).`,
          `Design the pages of [aisafety.es](${L.web}) in Figma or another tool, for the web team to build.`,
          'Build and keep up a bank of graphic resources in Notion and Google Drive for the whole team: logos, templates and presentation backgrounds.',
          `Prepare materials for courses and events: slides, certificates, [Luma](${L.lumaIas}) covers and posters.`,
          `Take on board [Eduardo](${L.eduardo})'s guidance on style and priorities.`,
        ],
        perfil: [
          { etiqueta: 'Field', texto: 'open. A background in graphic design, product design, fine arts or visual communication helps.' },
          { etiqueta: 'Level', texto: "doesn't matter; your portfolio counts for more than degrees." },
          {
            etiqueta: 'Experience',
            texto:
              'graphic design and visual identity, with a portfolio. Working knowledge of Figma and Adobe Photoshop. Having designed web pages or social media visuals is a plus.',
          },
          {
            etiqueta: 'Skills',
            texto:
              'a good eye, making templates that other team members can use, meeting deadlines and explaining design decisions to non-designers.',
          },
        ],
        conQuien: `[Eduardo (Communications)](${L.eduardo}), Mauricio (long-form video) and the web team.`,
        comoApuntarte: `on the [form](${L.formulario}), under «¿A qué puesto te apuntas?», choose the graphic design option. Put the link to your portfolio under «LinkedIn o CV».`,
      },
      {
        id: 'comunidades',
        opcionFormulario: 'Responsable de comunidades (REDiaS)',
        titulo: 'Community lead (REDiaS)',
        dedicacion: '2 to 4 hours a week, remote',
        responde: `Reports to [Arantxa (Operations)](${L.arantxa})`,
        descripcion: `Keep iaS's groups on [Discord](${L.discord}), WhatsApp and Signal lively and well organised, and coordinate [REDiaS](${L.red}), the network of AI safety groups in Spanish.`,
        tareas: [
          `Welcome every newcomer on [Discord](${L.discord}), WhatsApp and Signal within 24 hours and invite them to introduce themselves.`,
          'Moderate the channels: apply the code of conduct, remove unwanted messages and keep topics tidy.',
          `Announce the [seminars](${L.seminarios}), the [AGI Strategy course](${L.curso}) and the [Semana iaS newsletter](${L.substack}) on every channel.`,
          `Post one resource a week on [Discord](${L.discord}): a course, an article, a translation or a call for applications.`,
          `Keep the [REDiaS calendar](${L.calendarioRedias}) up to date with events from iaS and from friendly organisations, and ask for theirs from anyone who doesn't share them.`,
          'Coordinate with the organisers of each group and point each person to the group in their country.',
          'Suggest activities for the network, such as reading groups or small hackathons.',
        ],
        perfil: [
          { etiqueta: 'Field', texto: 'open. A background in running groups, education, event organisation or effective altruism helps.' },
          { etiqueta: 'Level', texto: "doesn't matter." },
          {
            etiqueta: 'Experience',
            texto:
              'having moderated or run an online group (Discord, WhatsApp, Slack or similar). Knowing the AI safety or effective altruism ecosystem is a plus.',
          },
          {
            etiqueta: 'Skills',
            texto: 'replying quickly and in a friendly tone, consistency, tact when moderating and ease coordinating people across several countries and time zones.',
          },
        ],
        conQuien: `[Arantxa (Operations)](${L.arantxa}), [Eduardo (Communications)](${L.eduardo}) and the organisers of the international [REDiaS](${L.red}) groups.`,
        comoApuntarte: `on the [form](${L.formulario}), under «¿A qué puesto te apuntas?», choose «Responsable de comunidades (REDiaS)».`,
      },
    ],
  },
};

// Puesto retirado de momento (17-12-2026): «Editor/a de vídeo corto». Para volver a publicarlo, mover cada bloque a
// voluntariadoContent.es.puestos y voluntariadoContent.en.puestos (el primero de la lista), volver a enlazarlo desde
// «Con quién trabajarías» de Diseño gráfico y en la metaDescription, y quitar la redirección de /vacantes/redes-sociales en vercel.json.
export const puestosEnPausa: Record<'es' | 'en', Puesto[]> = {
  es: [
      {
        id: 'redes-sociales',
        opcionFormulario: 'Editor/a de vídeo corto',
        titulo: 'Editor/a de vídeo corto',
        dedicacion: 'De 2 a 4 horas a la semana, en remoto',
        responde: `Depende de [Eduardo (Comunicación)](${L.eduardo})`,
        descripcion: `Editar y publicar vídeos cortos que documenten lo que hace iaS y cuenten en español los riesgos más graves de la IA, en [Instagram Reels](${L.instagram}), [YouTube Shorts](${L.youtube}), [LinkedIn](${L.linkedin}) y [Substack](${L.substack}).`,
        tareas: [
          `Recortar los [seminarios](${L.seminarios}) grabados del [canal de YouTube de iaS](${L.youtube}) en varios clips cortos con las ideas más potentes.`,
          `Editar el material de los eventos que te envíe el equipo en vídeos cortos verticales ([Instagram Reels](${L.instagram}), [YouTube Shorts](${L.youtube})) con buen gancho, ritmo, subtítulos en español y sonido adaptados al estilo de cada red.`,
          `Adaptar y reutilizar cada vídeo para [Instagram](${L.instagram}), [YouTube](${L.youtube}), [LinkedIn](${L.linkedin}) y [Substack](${L.substack}).`,
          `Mantener en Google Drive una biblioteca ordenada y etiquetada con el material en bruto y los vídeos finales para el equipo de [Comunicación](${L.eduardo}).`,
          `Incorporar las indicaciones de [Comunicación](${L.eduardo}) sobre estilo visual, narrativa y selección.`,
          `Asistir a las reuniones del equipo de [Comunicación](${L.eduardo}).`,
        ],
        perfil: [
          { etiqueta: 'Campo', texto: 'abierto. Ayuda venir de edición de vídeo, producción audiovisual, medios o artes visuales.' },
          { etiqueta: 'Nivel', texto: 'no importa; pesan más el portafolio y la técnica que los títulos.' },
          {
            etiqueta: 'Experiencia',
            texto:
              'experiencia previa editando vídeo, idealmente formato corto. Manejo de Adobe Premiere Pro, DaVinci Resolve, Final Cut Pro, CapCut o equivalentes. Español nativo o casi nativo: todo el contenido es en español. Se valora mucho un portafolio o reel.',
          },
          {
            etiqueta: 'Habilidades',
            texto:
              'buen ojo para el ritmo y el montaje; intuición para lo que engancha en redes; saber elegir los mejores momentos de grabaciones largas; y cumplir los plazos de posproducción.',
          },
        ],
        conQuien: `[Comunicación (Eduardo)](${L.eduardo}), edición de vídeos largos de [YouTube](${L.youtube}) (Mauricio), [diseño gráfico](${L.diseno}) y equipo de [seminarios](${L.seminarios}).`,
        comoApuntarte: `en el [formulario](${L.formulario}), en «¿A qué puesto te apuntas?», elige «Editor/a de vídeo corto».`,
      },
  ],
  en: [
      {
        id: 'redes-sociales',
        opcionFormulario: 'Editor/a de vídeo corto',
        titulo: 'Short-form video editor',
        dedicacion: '2 to 4 hours a week, remote',
        responde: `Reports to [Eduardo (Communications)](${L.eduardo})`,
        descripcion: `Edit and publish short videos that document what iaS does and explain the most serious risks of AI in Spanish, on [Instagram Reels](${L.instagram}), [YouTube Shorts](${L.youtube}), [LinkedIn](${L.linkedin}) and [Substack](${L.substack}).`,
        tareas: [
          `Cut the recorded [seminars](${L.seminarios}) on the [iaS YouTube channel](${L.youtube}) into several short clips with the strongest ideas.`,
          `Edit event footage sent by the team into short vertical videos ([Instagram Reels](${L.instagram}), [YouTube Shorts](${L.youtube})) with a strong hook, pace, Spanish subtitles and sound adapted to each network's style.`,
          `Adapt and repurpose each video for [Instagram](${L.instagram}), [YouTube](${L.youtube}), [LinkedIn](${L.linkedin}) and [Substack](${L.substack}).`,
          `Keep an organised, tagged library in Google Drive with the raw footage and final videos for the [Communications](${L.eduardo}) team.`,
          `Take on board [Communications](${L.eduardo})' guidance on visual style, storytelling and selection.`,
          `Attend the [Communications](${L.eduardo}) team meetings.`,
        ],
        perfil: [
          { etiqueta: 'Field', texto: 'open. A background in video editing, audiovisual production, media or visual arts helps.' },
          { etiqueta: 'Level', texto: "doesn't matter; your portfolio and technique count for more than degrees." },
          {
            etiqueta: 'Experience',
            texto:
              'previous video editing experience, ideally short-form. Working knowledge of Adobe Premiere Pro, DaVinci Resolve, Final Cut Pro, CapCut or similar. Native or near-native Spanish: all content is in Spanish. A portfolio or reel counts for a lot.',
          },
          {
            etiqueta: 'Skills',
            texto:
              'a good eye for pace and editing; a feel for what hooks people on social media; picking the best moments from long recordings; and meeting post-production deadlines.',
          },
        ],
        conQuien: `[Communications (Eduardo)](${L.eduardo}), long-form [YouTube](${L.youtube}) video editing (Mauricio), [graphic design](${L.diseno}) and the [seminars](${L.seminarios}) team.`,
        comoApuntarte: `on the [form](${L.formulario}), under «¿A qué puesto te apuntas?», choose «Editor/a de vídeo corto».`,
      },
  ],
};
