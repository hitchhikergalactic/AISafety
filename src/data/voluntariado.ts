// Página /vacantes (/en/open-positions): puestos de voluntariado abiertos en iaS, con la estructura de la página de vacantes de SAIN
// (un único formulario, qué se pregunta, qué pasa después y una ficha por puesto).
// Los textos admiten enlaces con la sintaxis [texto](url). Las rutas internas se escriben en español (/equipo#…, /red…):
// en la versión inglesa se traducen solas. Cada puesto tiene su página, /vacantes/<id> (EN /en/open-positions/<id>), que es la URL
// que se envía a 80.000 Horas y a EA Opportunities.

export const formularioVoluntariado = 'https://airtable.com/appjg7pwM6YVmobZ6/pagwSR5eXQrXJoz4e/form';
export const correoVoluntariado = 'operaciones@aisafety.es';

// El campo «¿A qué puesto te apuntas?» se llama «Puesto» en la tabla Volunteer application; el valor tiene que coincidir
// letra por letra con la opción del formulario.
// Página de cada puesto
export const rutaPuesto = (id: string, lang: 'es' | 'en') =>
  lang === 'es' ? `/vacantes/${id}` : `/en/open-positions/${id}`;

// Anclas que tuvo la página antes de que cada puesto tuviera la suya; /vacantes#<ancla> redirige a la página del puesto.
export const anclasAntiguas: Record<string, string> = {
  redes: 'redes-sociales',
  diseno: 'diseno-grafico',
  redias: 'comunidades',
  'redes-sociales': 'redes-sociales',
  'diseno-grafico': 'diseno-grafico',
  comunidades: 'comunidades',
};

export const formularioConPuesto = (opcion: string) =>
  `${formularioVoluntariado}?prefill_Puesto=${encodeURIComponent(opcion)}`;

// Los grupos aliados en español son los de src/data/red-hubs.ts (grupo 'espanol'): si se añade uno allí, añadirlo también aquí.
const L = {
  instagram: 'https://www.instagram.com/seguridad_de_la_ia',
  youtube: 'https://www.youtube.com/@seguridad-de-la-ia',
  linkedin: 'https://www.linkedin.com/company/seguridad-de-la-ia/',
  substack: 'https://seguridaddelaia.substack.com',
  discord: 'https://discord.com/invite/gm6v9Cwa58',
  bluedot: 'https://bluedot.org/',
  calendarioRedias: 'https://luma.com/rediaS',
  lumaIas: 'https://luma.com/iaS-SeguridadelaIA',
  mexico: 'https://www.aismx.org/',
  colombia: 'https://aisafetycolombia.org/',
  peru: 'https://aisafety.pe/',
  chile: 'https://chais.cl/',
  baish: 'https://www.baish.com.ar/es',
  formulario: formularioVoluntariado,
  correo: `mailto:${correoVoluntariado}`,
  seminarios: '/seminario-bluedot-impact',
  curso: '/curso-estrategia-agi',
  red: '/red',
  web: '/',
  eduardo: '/equipo#eduardo-mignot',
  franca: '/equipo#franca-velasco',
  arantxa: '/equipo#arantxa-amezua',
  redes: '/vacantes/redes-sociales',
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
      'Vacantes de voluntariado en iaS: redacción de redes sociales, diseño gráfico y REDiaS. Un único formulario y respuesta en un máximo de 7 días hábiles.',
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
        id: 'redes-sociales',
        opcionFormulario: 'Redactor/a de redes sociales',
        titulo: 'Redactor/a de redes sociales',
        dedicacion: 'Entre 2 y 4 horas a la semana',
        responde: `Depende de [Eduardo (Comunicación)](${L.eduardo})`,
        descripcion: `Convertir lo que hace iaS ([seminarios](${L.seminarios}), el [Curso de Estrategia ante la IAG](${L.curso}), artículos y traducciones) en publicaciones que acerquen la seguridad de la IA al público hispanohablante en [Instagram](${L.instagram}), [LinkedIn](${L.linkedin}), [YouTube](${L.youtube}) y [Substack](${L.substack}).`,
        tareas: [
          `Proponer cada semana un tema a partir de los [seminarios](${L.seminarios}), del [boletín Semana iaS en Substack](${L.substack}) y de la actualidad de la seguridad de la IA.`,
          `Redactar y publicar una publicación semanal en [Instagram](${L.instagram}), [LinkedIn](${L.linkedin}), [YouTube](${L.youtube}) y [Substack](${L.substack}), adaptando el texto a cada red.`,
          `Escribir el guion de un vídeo corto cada dos semanas y pasárselo a [Eduardo](${L.eduardo}) para la edición.`,
          'Crear y mantener un banco de textos reutilizables: anuncios de seminarios, convocatorias, presentaciones de ponentes y llamadas a apuntarse al boletín.',
          'Responder a los comentarios y mensajes de las cuentas en un máximo de 48 horas.',
          `Coordinarte con la persona de [diseño gráfico](${L.diseno}) para que cada texto tenga su pieza visual.`,
          `Medir cada mes el alcance y los seguidores nuevos de cada red y proponer cambios a [Eduardo](${L.eduardo}).`,
        ],
        perfil: [
          { etiqueta: 'Campo', texto: 'abierto. Ayuda venir de comunicación, periodismo, marketing o divulgación científica.' },
          { etiqueta: 'Nivel', texto: 'no importa; pesan más los textos que has publicado que los títulos.' },
          {
            etiqueta: 'Experiencia',
            texto:
              'haber llevado las redes de un proyecto, una organización o una cuenta propia con publicaciones regulares. Excelente redacción en español. Se valora haber escrito sobre tecnología o IA. Un enlace a publicaciones tuyas cuenta mucho.',
          },
          {
            etiqueta: 'Habilidades',
            texto:
              'explicar temas complejos sin simplificarlos de más, constancia para publicar cada semana sin que nadie lo recuerde e interés real por los riesgos de la IA avanzada.',
          },
        ],
        conQuien: `[Eduardo (Comunicación)](${L.eduardo}), Mauricio (edición de vídeo), [Franca (boletín Semana iaS)](${L.franca}) y la persona de [diseño gráfico](${L.diseno}).`,
        comoApuntarte: `en el [formulario](${L.formulario}), en «¿A qué puesto te apuntas?», elige «Redactor/a de redes sociales».`,
      },
      {
        id: 'diseno-grafico',
        // La opción del formulario sigue siendo «Diseñadora gráfica» hasta que se renombre en Airtable
        opcionFormulario: 'Diseñadora gráfica',
        titulo: 'Diseñador/a gráfico/a',
        dedicacion: 'Entre 2 y 4 horas a la semana',
        responde: `Depende de [Eduardo (Comunicación)](${L.eduardo})`,
        descripcion: `Dar a iaS una identidad visual reconocible y aplicarla en todo lo que se publica, desde las redes y las miniaturas de [YouTube](${L.youtube}) hasta la web [aisafety.es](${L.web}) y los materiales del [Curso de Estrategia ante la IAG](${L.curso}).`,
        tareas: [
          'Definir y documentar la identidad visual de iaS: logotipo, colores, tipografías y plantillas.',
          `Diseñar las piezas de la publicación semanal en [Instagram](${L.instagram}), [LinkedIn](${L.linkedin}), [YouTube](${L.youtube}) y [Substack](${L.substack}) a partir de los [textos de redes](${L.redes}).`,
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
        conQuien: `[Eduardo (Comunicación)](${L.eduardo}), la [persona de redes sociales](${L.redes}), Mauricio (vídeo) y el equipo de web.`,
        comoApuntarte: `en el [formulario](${L.formulario}), en «¿A qué puesto te apuntas?», elige la opción de diseño gráfico. Pon el enlace a tu portafolio en «LinkedIn o CV».`,
      },
      {
        id: 'comunidades',
        opcionFormulario: 'Responsable de comunidades (REDiaS)',
        titulo: 'Responsable de comunidades (REDiaS)',
        dedicacion: 'Entre 2 y 4 horas a la semana',
        responde: `Depende de [Arantxa (Operaciones)](${L.arantxa})`,
        descripcion: `Mantener vivos y ordenados los grupos de iaS en [Discord](${L.discord}), WhatsApp y Signal, y coordinar [REDiaS](${L.red}), la red de grupos de seguridad de la IA en español.`,
        tareas: [
          `Dar la bienvenida a cada persona nueva en [Discord](${L.discord}), WhatsApp y Signal en menos de 24 horas y pedirle que se presente.`,
          'Moderar los canales: aplicar las normas de convivencia, eliminar los mensajes no deseados y mantener ordenados los temas.',
          `Anunciar en todos los canales los [seminarios](${L.seminarios}), el [Curso de Estrategia ante la IAG](${L.curso}) y el [boletín Semana iaS](${L.substack}).`,
          `Publicar en [Discord](${L.discord}) un recurso a la semana: un curso, un artículo, una traducción o una convocatoria.`,
          `Mantener al día el [calendario de REDiaS](${L.calendarioRedias}) con los eventos de iaS y de los grupos de [México](${L.mexico}), [Colombia](${L.colombia}), [Perú](${L.peru}), [Chile](${L.chile}) y [Buenos Aires](${L.baish}), y pedir los suyos a quien no los comparta.`,
          'Coordinarte con los responsables de cada grupo y derivar a cada persona al grupo de su país.',
          'Proponer actividades para la red, como grupos de lectura o hackatones pequeñas.',
        ],
        perfil: [
          { etiqueta: 'Campo', texto: 'abierto. Ayuda venir de la dinamización de grupos, educación, organización de eventos o altruismo eficaz.' },
          { etiqueta: 'Nivel', texto: 'no importa.' },
          {
            etiqueta: 'Experiencia',
            texto:
              'haber moderado o dinamizado un grupo en línea (Discord, WhatsApp, Slack o similares). Se valora conocer el ecosistema de seguridad de la IA o de altruismo eficaz en Latinoamérica.',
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
      'Open volunteer roles at iaS: social media copywriting, graphic design and REDiaS. One form for every role and a reply within 7 working days.',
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
        id: 'redes-sociales',
        opcionFormulario: 'Redactor/a de redes sociales',
        titulo: 'Social media copywriter',
        dedicacion: '2 to 4 hours a week',
        responde: `Reports to [Eduardo (Communications)](${L.eduardo})`,
        descripcion: `Turn what iaS does ([seminars](${L.seminarios}), the [AGI Strategy course](${L.curso}), articles and translations) into posts that bring AI safety closer to Spanish-speaking audiences on [Instagram](${L.instagram}), [LinkedIn](${L.linkedin}), [YouTube](${L.youtube}) and [Substack](${L.substack}).`,
        tareas: [
          `Suggest a topic every week based on the [seminars](${L.seminarios}), the [Semana iaS newsletter on Substack](${L.substack}) and current AI safety news.`,
          `Write and publish a weekly post on [Instagram](${L.instagram}), [LinkedIn](${L.linkedin}), [YouTube](${L.youtube}) and [Substack](${L.substack}), adapting the text to each network.`,
          `Write the script for a short video every two weeks and hand it to [Eduardo](${L.eduardo}) for editing.`,
          'Build and keep up a bank of reusable texts: seminar announcements, calls for applications, speaker introductions and newsletter sign-up prompts.',
          "Reply to comments and messages on the accounts within 48 hours.",
          `Coordinate with the [graphic designer](${L.diseno}) so that every text has its visual.`,
          `Measure each network's reach and new followers every month and suggest changes to [Eduardo](${L.eduardo}).`,
        ],
        perfil: [
          { etiqueta: 'Field', texto: 'open. A background in communications, journalism, marketing or science communication helps.' },
          { etiqueta: 'Level', texto: "doesn't matter; the texts you have published count for more than degrees." },
          {
            etiqueta: 'Experience',
            texto:
              'having run the social media of a project, an organisation or your own account with regular posts. Excellent writing in Spanish. Writing about technology or AI is a plus. A link to your posts counts for a lot.',
          },
          {
            etiqueta: 'Skills',
            texto:
              'explaining complex topics without oversimplifying them, the consistency to post every week without being reminded, and a genuine interest in the risks of advanced AI.',
          },
        ],
        conQuien: `[Eduardo (Communications)](${L.eduardo}), Mauricio (video editing), [Franca (Semana iaS newsletter)](${L.franca}) and the [graphic designer](${L.diseno}).`,
        comoApuntarte: `on the [form](${L.formulario}), under «¿A qué puesto te apuntas?», choose «Redactor/a de redes sociales».`,
      },
      {
        id: 'diseno-grafico',
        opcionFormulario: 'Diseñadora gráfica',
        titulo: 'Graphic designer',
        dedicacion: '2 to 4 hours a week',
        responde: `Reports to [Eduardo (Communications)](${L.eduardo})`,
        descripcion: `Give iaS a recognisable visual identity and apply it to everything it publishes, from social media and [YouTube](${L.youtube}) thumbnails to the [aisafety.es](${L.web}) website and the [AGI Strategy course](${L.curso}) materials.`,
        tareas: [
          "Define and document iaS's visual identity: logo, colours, typefaces and templates.",
          `Design the visuals for the weekly post on [Instagram](${L.instagram}), [LinkedIn](${L.linkedin}), [YouTube](${L.youtube}) and [Substack](${L.substack}) from the [social media copy](${L.redes}).`,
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
        conQuien: `[Eduardo (Communications)](${L.eduardo}), the [social media copywriter](${L.redes}), Mauricio (video) and the web team.`,
        comoApuntarte: `on the [form](${L.formulario}), under «¿A qué puesto te apuntas?», choose the graphic design option. Put the link to your portfolio under «LinkedIn o CV».`,
      },
      {
        id: 'comunidades',
        opcionFormulario: 'Responsable de comunidades (REDiaS)',
        titulo: 'Community lead (REDiaS)',
        dedicacion: '2 to 4 hours a week',
        responde: `Reports to [Arantxa (Operations)](${L.arantxa})`,
        descripcion: `Keep iaS's groups on [Discord](${L.discord}), WhatsApp and Signal lively and well organised, and coordinate [REDiaS](${L.red}), the network of AI safety groups in Spanish.`,
        tareas: [
          `Welcome every newcomer on [Discord](${L.discord}), WhatsApp and Signal within 24 hours and invite them to introduce themselves.`,
          'Moderate the channels: apply the code of conduct, remove unwanted messages and keep topics tidy.',
          `Announce the [seminars](${L.seminarios}), the [AGI Strategy course](${L.curso}) and the [Semana iaS newsletter](${L.substack}) on every channel.`,
          `Post one resource a week on [Discord](${L.discord}): a course, an article, a translation or a call for applications.`,
          `Keep the [REDiaS calendar](${L.calendarioRedias}) up to date with events from iaS and from the groups in [Mexico](${L.mexico}), [Colombia](${L.colombia}), [Peru](${L.peru}), [Chile](${L.chile}) and [Buenos Aires](${L.baish}), and ask for theirs from anyone who doesn't share them.`,
          'Coordinate with the organisers of each group and point each person to the group in their country.',
          'Suggest activities for the network, such as reading groups or small hackathons.',
        ],
        perfil: [
          { etiqueta: 'Field', texto: 'open. A background in running groups, education, event organisation or effective altruism helps.' },
          { etiqueta: 'Level', texto: "doesn't matter." },
          {
            etiqueta: 'Experience',
            texto:
              'having moderated or run an online group (Discord, WhatsApp, Slack or similar). Knowing the AI safety or effective altruism ecosystem in Latin America is a plus.',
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
