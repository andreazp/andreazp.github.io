/*
 * Spanish (Mexico) version of the site. Shown when the visitor picks "ES" in the top bar.
 * Only text lives here — media, links and layout come from data.js.
 *
 * How it merges with data.js:
 *   - Objects merge field by field; anything missing here stays in English.
 *   - projects, menu and categories match by `id`.
 *   - Every other list matches by POSITION: item 1 here translates item 1 in data.js, and so on.
 *     If you add, remove or reorder an item in data.js, do the same here ({} = nothing to translate).
 */
window.PORTFOLIO_ES = {
  role: "Artista Técnica de UI",
  catchphrase: "UI que se ve bien\ny se *siente* bien.\nDel diseño al código.",
  availability: "Disponible para trabajar",
  ticker: [
    "Licenciatura en Arte Digital y Desarrollo de Videojuegos", "Ayna — pitch a PlayStation en la GDC",
    "Mejor juego VR, Mejor ilustración, Mejor juego AR, Mejor juego 3D @ Tec de Monterrey", "2 veces ganadora del concurso estatal de cortometraje",
    "Premio Nacional de Ilustración por Guillermo del Toro · 3er lugar", "Unity · Unreal · C# · HTML · Adobe Creative Suite"
  ],

  homeGallery: [
    { caption: "Programación de UI para videojuego" },
    { caption: "Programación de gameplay para videojuego" },
    { caption: "Diseño de UI para app médica" },
    { caption: "Programación de UI para app médica" },
    { caption: "Animaciones de motion" },
    { caption: "UI personalizada para Unreal Engine" },
    { from: "Cortometraje", caption: "Cortometraje premiado" },
    { from: "Concurso de Guillermo del Toro", caption: "Ilustración premiada" }
  ],

  cv: {
    file: "assets/CV_AndreaZamudio2026_ES.pdf",
    summary: "Artista Técnica de UI: diseño interfaces y las implemento en Unity y Unreal Engine — de layouts, íconos y motion a widgets de UI reutilizables y responsivos en UMG, Blueprints y C#. Mi formación en arte y desarrollo de videojuegos me permite unir la estética con la funcionalidad.",
    experience: [
      {
        role: "Artista Técnica de UI",
        location: "Querétaro, México",
        points: [
          "Diseñé y programé UI/UX en proyectos de alto perfil en Unity y Unreal Engine para clientes como Ford, NUPEC y Tec de Monterrey.",
          "Diseñé y programé toda la UI de ClinicVET (NUPEC), una app veterinaria 3D en Unreal Engine para escritorio, tableta y móvil.",
          "Creé una biblioteca de widgets de UI reutilizables en UMG y Blueprints, optimicé el rendimiento de la UI e implementé localización."
        ]
      },
      {
        role: "Associate Game Engineer",
        location: "Remoto / Alemania",
        points: [
          "Desarrollé mecánicas de juego y sistemas de UI con C# y Unity, incluyendo navegación con control/gamepad y localización.",
          "Programé enemigos y peligros del entorno, como un enemigo de humo con efecto de shader a pantalla completa.",
          "Participé en el pitch de “Ayna: Shattered Truth” para PlayStation en la GDC."
        ]
      },
      {
        role: "Becaria de Marketing Digital",
        location: "Querétaro, México",
        points: [
          "Creé contenido, gráficos y videos para redes sociales del Tec de Monterrey y Prepa Tec campus Querétaro."
        ]
      },
      {
        role: "Docente de Artes STEAM",
        location: "Frederick, MD, EUA",
        points: [
          "Dirigí programas internacionales de Arte y Tecnología avalados por el UNESCO Center for Peace."
        ]
      },
      {
        role: "Artista UI/UX",
        location: "Puebla, México",
        points: [
          "Diseñé interfaces y flujos interactivos para plugins de audio VST personalizados."
        ]
      }
    ],
    education: [
      { title: "Licenciatura en Arte Digital, concentración en Desarrollo de Videojuegos" },
      { title: "Especialización en C++ para Programación de Videojuegos" },
      { title: "Engineering Summer Academy at Penn — Gráficos por Computadora" }
    ],
    focus: ["Diseño UI/UX", "Programación de UI", "Motion design", "Ilustración"],
    highlights: [
      { label: "Becaria de la Latam Video Games Federation — GDC 2024 y Gamescom 2026" },
      { label: "Pitch de “Ayna: Shattered Truth” para PlayStation" }
    ],
    awards: [
      { title: "Beca completa — Gamescom", detail: "Otorgada por la Latam Video Games Federation." },
      { title: "3er lugar, nivel estatal", by: "Concurso de cortometraje “Transparencia en Corto”", cta: "Ver el corto" },
      { title: "Viaje a Barcelona — Ganadora", by: "Concurso de motion graphics de American Eagle", detail: "Gané con un video original de motion graphics.", cta: "Ver el video" },
      { title: "Beca GDC All-Access", detail: "Otorgada por la Latam Video Games Federation." },
      { title: "Premios a la Excelencia Académica",
        items: ["Mejor juego en AR · 2023", "Mejor juego en VR · 2023", "Mejor juego en 3D · 2022", "Mejor proyecto de dibujo · 2021"] },
      { title: "1er lugar, nivel estatal", by: "Concurso de cortometraje “Transparencia en Corto”", cta: "Ver el corto" },
      { title: "Artista seleccionada", by: "Intervención de arte urbano “Creajolote”", detail: "Comisionada por la Secretaría de la Juventud (SEJUVE).", cta: "Ver el arte" },
      { title: "3er lugar", by: "1er Hackathon Digital Querétaro", detail: "Creé “Trayecto Q”, un prototipo de app móvil y demo interactivo." },
      { title: "Finalista", by: "Concurso de Arte Urbano y Diseño “Distrito Sejuve”" },
      { title: "Premio Nacional de Ilustración, 3er lugar", detail: "Concurso nacional realizado junto con la exposición “En casa con mis monstruos” de Guillermo del Toro en Guadalajara, México.", cta: "Ver el arte" }
    ],
    extras: [
      { heading: "Código" },
      { heading: "Motores" },
      { heading: "Diseño y motion" },
      { heading: "Ilustración y 3D" },
      { heading: "Idiomas", items: ["Español — nativo", "Inglés — profesional completo", "Francés — B2"] }
    ]
  },

  motion: {
    intro: "Assets de motion graphics y animaciones creadas para varios proyectos. Cortometrajes premiados.",
    reel: [
      {
        context: "Cortometraje · “Transparencia en Corto”",
        award: "3er lugar, nivel estatal",
        description: "Cortometraje para el concurso estatal “Transparencia en Corto”. Creé los personajes originales en Illustrator y los animé en After Effects y Premiere Pro."
      },
      {
        context: "Cortometraje · “Transparencia en Corto”",
        award: "1er lugar, nivel estatal",
        description: "Cortometraje para el concurso estatal “Transparencia en Corto”. Creé los personajes originales en Illustrator y los animé en After Effects y Premiere Pro."
      }
    ]
  },

  illustration: {
    intro: "El dibujo es donde empieza mi trabajo de UI: el lenguaje de formas, el color y los personajes se trasladan a cada ícono y pantalla.",
    pieces: [
      { medium: "Ilustración digital", note: "Ilustración seleccionada para la Expo Postre del MUMA.", sticker: "Mi favorita ♥" },
      { medium: "Técnica mixta", note: "Técnica mixta que combina técnicas digitales y tradicionales." },
      { medium: "Ilustración digital" },
      { medium: "Ilustración digital", note: "Una insignia para mi Licenciatura en Arte Digital (LAD), hecha en la cuenta regresiva a la graduación." },
      { medium: "Diseño de personajes", note: "Personajes mascota para Pilot Pen México." },
      { title: "Arte Digital", medium: "Ilustración digital", note: "Una carta de amor a mi carrera." },
      { medium: "Lápices de color", award: "Premio nacional · 3er lugar", note: "Seleccionada como ganadora nacional del concurso realizado junto con la exposición “En casa con mis monstruos” de Guillermo del Toro en Guadalajara, México." },
      { medium: "Intervención de arte urbano", award: "Artista seleccionada",
        note: "“Bajo la aguja y las escamas”: una escultura de ajolote pintada con diseños de tatuaje inspirados en la talavera, joyería dorada estilo piercing y alas de papel maché, sobre cómo las y los jóvenes expresan su identidad a través de los tatuajes y el arte corporal. Comisionada por la Secretaría de la Juventud (SEJUVE)." },
      { medium: "Arte urbano y diseño", award: "Finalista" }
    ]
  },

  menu: [
    { id: "projects", label: "Proyectos", short: "Juegos, apps y trabajo para clientes", kicker: "Selección de nivel", body: "Juegos, UI para clientes y apps — cada uno con su propia galería de fotos y video." },
    { id: "ui", label: "UI", short: "Interfaces, HUDs y menús", kicker: "HUD y menús", body: "Todos los proyectos donde diseñé o construí la interfaz." },
    { id: "motion", label: "Motion", short: "Motion graphics y cortometrajes", kicker: "Cinemáticas", body: "Motion graphics y cortometrajes premiados." },
    { id: "illustration", label: "Ilustración", short: "Dibujos y arte urbano", kicker: "Arte conceptual", body: "Ilustración premiada, arte urbano y piezas de sketchbook." },
    { id: "skills", label: "Habilidades", short: "Herramientas y lo que hago", kicker: "Árbol de habilidades", body: "Habilidades de arte e ingeniería, subidas de nivel con los años." },
    { id: "cv", label: "CV", short: "Experiencia, estudios y premios", kicker: "Bitácora de misiones", body: "Dónde he trabajado, qué estudié y una copia en PDF para llevar." },
    { id: "contact", label: "Contacto", short: "Trabajemos juntos", kicker: "Multijugador", body: "¿Buscas una artista de UI que también pueda entregar el código? Hablemos." }
  ],

  categories: [
    { id: "all", label: "Todos" },
    { id: "ui", label: "UI/UX" },
    { id: "game", label: "Juegos" },
    { id: "app", label: "Apps" }
  ],

  projects: [
    {
      id: "ayna",
      award: "Pitch a PlayStation en la GDC",
      ribbon: "▶ Demo jugable en Steam",
      sticker: "¡Pitch a PlayStation!",
      ctaTitle: "Juega el demo en Steam",
      ctaText: "Ayna: Shattered Truth tiene un demo jugable en Steam. Prueba en el juego los sistemas de arriba.",
      summary: "Sistemas de UI, gameplay y enemigos para un juego en Unity con demo jugable en Steam, presentado a PlayStation en la GDC.",
      description: [
        "Como Associate Game Engineer en la división de desarrollo de videojuegos de Designmatic, trabajé de forma remota en “Ayna: Shattered Truth” de julio de 2024 a diciembre de 2025, construyendo sistemas de UI, gameplay y enemigos en C# y Unity. También participé en el pitch del juego para PlayStation en la GDC."
      ],
      sections: [
        {
          title: "Interfaz de usuario", sub: "Programación de la UI del juego con C#, UI Toolkit y data bindings. Ninguno de los elementos de UI fue diseñado por mí.",
          points: [
            { title: "Sistema de vendedor", text: "Construí el sistema de vendedor de principio a fin, del manejo de datos a la UI: inventarios del jugador y del vendedor, y objetos comprables que desbloquean gameplay con una moneda funcional. Hecho con UI Toolkit y Data Bindings de Unity." },
            { title: "Mejoras con NPC", text: "Creé un sistema de mejoras para NPCs específicos que permite a los jugadores comprar y desbloquear mejoras, manejando todo el proceso. Hecho con UI Toolkit y Data Bindings de Unity." },
            { title: "Favoritos", text: "Agregué un sistema de favoritos para que los jugadores sigan los objetos del vendedor y de mejoras que quieren comprar." },
            { title: "Inventario del jugador", text: "Desarrollé el inventario del jugador en tiempo de ejecución con UI Toolkit y data bindings de Unity." },
            { title: "Burbujas de diálogo", text: "Construí un sistema de burbujas de diálogo que reproduce secuencias de diálogo en el juego con tiempos y transiciones personalizados." },
            { title: "Notificaciones de objetos", text: "Implementé notificaciones en el HUD al recoger objetos usando un list view." },
            { title: "Menú de configuración", text: "Amplié el menú de configuración: VSync, límite de FPS, idioma, resolución del monitor y modo de pantalla." }
          ]
        },
        {
          title: "Gameplay", sub: "Objetos interactivos, plataformas y mecánicas de nivel programadas en C# en Unity. Estos assets se crearon como prefabs personalizables y se usan en todo el juego.",
          points: [
            { title: "Abrir cofres", text: "Abrir cofres: el jugador camina solo a su posición mientras las animaciones, VFX y SFX se reproducen sincronizados." },
            { title: "Abrir puertas", text: "Abrir puertas: cuando el jugador tiene los objetos necesarios y hace clic, la puerta se anima y suena el SFX." },
            { title: "Plataformas giratorias", text: "Un sistema de plataformas giratorias con transiciones suaves entre pasos fijos, incluyendo loop y loop en reversa." },
            { title: "Elevadores de flor", text: "Elevadores de flor temporizados, configurados por fases, con VFX y SFX sincronizados con la lógica de gameplay." },
            { title: "Plataformas que se derrumban", text: "Plataformas que reaccionan al contacto y se derrumban, con animaciones, VFX y SFX sincronizados con la lógica de gameplay." },
            { title: "Checkpoints", text: "Interacciones de checkpoint con guardado, incluyendo animaciones del jugador para activadores a la izquierda y a la derecha." },
            { title: "Recolección automática", text: "Un nuevo sistema de recolección: objetos que el jugador recoge automáticamente." },
            { title: "Recolección manual", text: "Un nuevo sistema de recolección: objetos que el jugador recoge manualmente." },
            { title: "Plataformas móviles", text: "Plataformas móviles que reaccionan a los proyectiles del jugador, con detalles de game feel como un brillo con shader." },
            { title: "Trampas y peligros", text: "Suelo que se rompe y trampas de bloques que caen." },
            { title: "Hongos rebotadores", text: "Hongos que rebotan para un diseño de niveles dinámico." }
          ]
        },
        {
          title: "Comportamiento de enemigos", sub: "IA de enemigos, ataques y trampas programados en C# en Unity",
          points: [
            { title: "Mosquito - Enemigo volador", text: "Construí desde cero un framework de enemigos voladores para crear el comportamiento y gameplay de todos los enemigos voladores del juego, con el mosquito como ejemplo principal." },
            { title: "Enemigos terrestres", text: "Desarrollé varios enemigos terrestres a partir de los requisitos de game design, incluyendo comportamiento, VFX y SFX." },
            { title: "Enemigo de humo", text: "Programé un enemigo de humo que activa un efecto de shader a pantalla completa para bloquear la visión del jugador." },
            { title: "Trampa de serpientes", text: "Creé un sistema de trampas de serpientes en el suelo que sigue el movimiento del jugador, dispara proyectiles y cambia de lado." }
          ]
        }
      ],
      links: [
        { label: "Juega el demo en Steam" }
      ],
      media: [
        { caption: "Tráiler oficial" },
        { caption: "Mosquito · Primer enemigo volador" },
        { caption: "Trampas que caen como peligros del entorno" }
      ]
    },
    {
      id: "clinicvet",
      studio: "Grayscale Interactive · para NUPEC",
      role: "Artista Técnica de UI",
      summary: "Una app veterinaria 3D para NUPEC. La app la desarrolló el equipo de Grayscale Interactive y yo fui responsable de toda su UI.",
      description: [
        "ClinicVET ofrece a los veterinarios anatomía 3D interactiva, comparaciones lado a lado de padecimientos y anotaciones para ayudarles a explicar la salud de un perro a su dueño. Funciona como apoyo visual de comunicación, no como herramienta de diagnóstico, y corre en escritorio, tableta y móvil."
      ],
      sections: [
        {
          title: "Mi parte", sub: "Diseño de UI e implementación en Unreal",
          points: [
            { title: "Diseño completo de UI", text: "Diseñé toda la interfaz de usuario, desde los layouts de pantalla hasta los elementos interactivos, botones, paletas de color e íconos. El panel de administración del proyecto no lo diseñé yo." },
            { title: "Programación de UI en Unreal", text: "Programé toda la UI y las pantallas en Unreal Engine, cuidando que fueran responsivas, con el tamaño correcto y animaciones, además de widgets personalizados para Blueprints." }
          ]
        },
        {
          title: "Funciones de UI de ClinicVET", sub: "Lo que el veterinario puede hacer con la app y algunas de las funciones en las que trabajé",
          points: [
            { title: "Anatomía del perro en vista 3D", text: "Parte de un modelo de perro que puede cambiar entre anatomía de macho y hembra. Implementé un botón toggle personalizado conectado a esta función." },
            { title: "Del exterior a los órganos y comparación de padecimientos", text: "Pasa del exterior al esqueleto y los sistemas de órganos, con rotación, zoom y paneo. Implementé controles personalizados e instanciación de widgets en tiempo real para estas funciones. Muestra padecimientos clínicos comunes con el órgano afectado junto a una referencia sana. Diseñé y programé la segunda cámara que renderiza el órgano sano." },
            { title: "Dibujar y guardar notas", text: "Permite al veterinario escribir o dibujar directamente sobre el modelo y guardar las imágenes anotadas para consultas posteriores. Diseñé y programé la UI del sistema de anotaciones." }
          ]
        },
        {
          title: "Pantallas", sub: "La app, pantalla por pantalla. Toda la UI se hizo con UMG y el sistema de localización de Unreal Engine",
          points: [
            { title: "Inicio", text: "La pantalla de inicio del veterinario: su perfil, plan y tutores registrados, con un botón para registrar un nuevo tutor. Todo el diseño e implementación de UI de esta pantalla lo hice yo." },
            { title: "Registrar un paciente", text: "Un formulario corto para registrar un paciente nuevo, con campo de texto para el nombre y un dropdown personalizado para tamaño y edad. Todo el diseño e implementación de UI de esta pantalla lo hice yo." },
            { title: "Tarjeta del paciente", text: "La información del paciente, con sus anotaciones debajo." },
            { title: "Drawer", text: "UI diseñada para adaptarse al plan freemium, mostrada en un drawer responsivo hecho a la medida con base en principios de layout, con retroalimentación visual y animaciones personalizadas cuando la compra se completa o falla. Todo el diseño e implementación de UI de esta pantalla lo hice yo." },
            { title: "Editar perfil", text: "Edita el perfil del veterinario: nombre, teléfono, país, estado y datos de la clínica. Todo el diseño e implementación de UI de esta pantalla lo hice yo." },
            { title: "Configuración", text: "Configuración: idioma (español / inglés), perfil, suscripción, aviso de privacidad y cerrar sesión. Esta pantalla usa un switcher para mantener la consistencia en las subpantallas. Todo el diseño e implementación de UI de esta pantalla lo hice yo." },
            { title: "Cerrar sesión", text: "Confirmación antes de cerrar sesión u otras acciones a lo largo de la app. Todo el diseño e implementación de UI de esta pantalla lo hice yo." }
          ]
        }
      ],
      media: [
        { caption: "Vista previa de la app" }
      ]
    },
    {
      id: "argent-xr",
      role: "Artista UI/UX",
      summary: "La plataforma de Grayscale que funciona en el navegador para convertir modelos 3D y CAD en experiencias web y AR interactivas. Diseñé parte de sus íconos, motion graphics, splash screens y assets visuales para marketing.",
      description: [
        "ArgentXR convierte modelos 3D y CAD en experiencias web y de realidad aumentada interactivas, sin programar y sin descargar apps. Beta pública gratuita, noviembre de 2026."
      ],
      sections: [
        {
          title: "Mi parte", sub: "Íconos, motion y propuestas de UI",
          icons: { title: "Set de íconos de ArgentXR" },
          points: [
            { title: "Motion graphics de intro", text: "Motion graphics que animé para la página de ArgentXR." },
            { title: "Animaciones de motion", text: "Motion graphics que animé como propuestas para la página de ArgentXR." },
            { title: "Assets para redes sociales", text: "Posts que diseñé y animé como propuestas para las redes sociales de ArgentXR." },
            { title: "Assets para redes sociales", text: "Historias que diseñé y animé como propuestas para las redes sociales de ArgentXR." }
          ]
        }
      ],
      media: [
        { caption: "Motion graphics para la página de ArgentXR" },
        { caption: "Editor de ArgentXR" }
      ]
    },
    {
      id: "the-explant",
      role: "Programadora, diseñadora y animadora de UI y motion graphics",
      summary: "Estuve a cargo de toda la programación de la app móvil en Unreal Engine, reconstruida a partir de un proyecto de Unity. También implementé la funcionalidad de AR y creé todos los gráficos y animaciones educativas de la app.",
      description: [
        "The Explant es una app educativa desarrollada para el Tec de Monterrey sobre el cultivo de tejidos vegetales, explicado con animaciones paso a paso, visualización de modelos 3D en AR, documentación en forma de diagramas, videos integrados, enlaces a recursos externos y un quiz interactivo."
      ],
      sections: [
        {
          title: "Pantallas", sub: "La app, pantalla por pantalla",
          points: [
            { title: "Partes de la planta", text: "Implementación de elementos interactivos para explorar las distintas partes de la planta, con adaptación de tweening en Unreal Engine." },
            { title: "Fitohormonas", text: "Implementación de elementos interactivos para explorar las fitohormonas de la planta, con adaptación de tweening en Unreal Engine." },
            { title: "Menú de procesos", text: "Menú principal con navegación hecha a la medida." },
            { title: "Línea de tiempo del proceso", text: "Desliza, o usa Anterior y Siguiente, para avanzar por un proceso. Cada paso reproduce su animación, creada en After Effects e implementada como sprite sheets optimizados para rendimiento. Esta pantalla también abre el modelo 3D en AR." },
            { title: "Teoría", text: "Cada proceso tiene su documentación, un diagrama e información externa." },
            { title: "Quiz", text: "Un quiz con barra de progreso; al enviar, las respuestas se ponen verdes o rojas para dar retroalimentación inmediata. El quiz se llena desde una data table que se puede modificar en cualquier momento y admite actualizaciones en tiempo real." }
          ]
        },
        {
          title: "Animaciones", sub: "Animaciones de procesos paso a paso",
          intro: "Las animé en After Effects y las exporté como sprite sheets. En la app de Unreal cada proceso se reproduce paso a paso: mueve el slider, o usa Anterior y Siguiente, y se reproduce la animación de ese paso.",
          flipbooks: [
            { title: "Células en suspensión" },
            { title: "Biorreactor" },
            { title: "Semillas in vitro" },
            { title: "Callogénesis",
              labels: ["Limpieza de la planta y obtención del explante: 2 – 5 h*", "Inducción de callo: 15 – 30 días", "Regeneración del callo: 15 – 45 días"] },
            { title: "Organogénesis directa",
              labels: ["Limpieza de la planta y aislamiento de yemas axilares: 2 – 5 h*, formación de yemas axilares con meristemos axilares", "Formación de brotes en la zona axilar", "Inducción de raíces", "Condiciones de invernadero o campo abierto: 15 a 30 días de adaptación"] },
            { title: "Organogénesis indirecta",
              labels: ["Organogénesis indirecta: después de la inducción de callo (callogénesis), el callo puede regenerarse para producir nuevos brotes. * Depende de la especie, edad, fuente del tejido, morfología y complejidad de la planta."] },
            { title: "Embriogénesis directa",
              labels: ["Limpieza de la planta y obtención del explante: 2 – 5 h*", "Inducción de estructuras preglobulares, 1 – 3 meses", "Maduración de estructuras globulares, 1 – 3 meses", "Maduración a estructuras de corazón, 3 – 6 meses", "Germinación de la semilla somática, 3 – 7 meses"] },
            { title: "Embriogénesis indirecta" },
            { title: "Medalla" }
          ]
        }
      ],
      media: [
        { caption: "Recorrido por la app" }
      ]
    },
    {
      id: "unreal-ui",
      title: "Panel y dropdown personalizados para proyectos de Unreal Engine",
      role: "Programadora de UI",
      summary: "Widgets de UI personalizados y herramientas en Blueprints para los proyectos de Unreal Engine del estudio.",
      description: [
        "Widgets de UI reutilizables y herramientas en Blueprints que construí con UMG para los proyectos de Unreal del estudio, sin plug-ins."
      ],
      sections: [
        {
          title: "Panel personalizado para proyectos de Unreal Engine", sub: "Diseño y programación de un widget de UI reutilizable",
          points: [
            { title: "UI para combinar", text: "El panel personalizado permite componer la UI con flexibilidad a partir de una lista de assets modulares. Diseñé todos los assets, los exporté listos para el juego y creé y programé el widget. Usa assets pensados para un proyecto de ciencia ficción, pero se puede adaptar a cualquier otra temática." },
            { title: "Creación de shader de UI", text: "También trabajé en un shader personalizado que permite teñir el borde y el relleno del widget, su opacidad, propiedades emisivas y otros efectos visuales. En progreso." },
            { title: "Tamaño responsivo", text: "El widget responde a los tamaños y relaciones de aspecto deseados, ya sea ajustado a mano o con medidas específicas, todo editable porque está expuesto en el panel de detalles del editor." }
          ]
        },
        {
          title: "Dropdown personalizado para proyectos de Unreal Engine", sub: "Programación de un widget de UI reutilizable para elegir país y estado, hecho para ClinicVET",
          points: [
            { title: "Dropdown", text: "El widget de dropdown es muy personalizable, incluso con la opción de tener una imagen por opción. Toma datos de una fuente como string tables, o se puede llenar a mano y en tiempo real. Tiene un diseño de respaldo para evitar errores con opciones nulas y también es responsivo. Se creó para los formularios de ClinicVET, y los datos se manejan con una estructura de datos propia. Reacciona en tiempo real y las opciones cambian según lo que el usuario ingresa en la app." }
          ]
        }
      ]
    },
    {
      id: "brewmasters-remedies",
      studio: "Tecnológico de Monterrey · proyecto escolar",
      role: "Diseño de UI y dirección de arte",
      award: "Mejor juego VR 2023",
      summary: "Un demo de juego VR hecho en Unreal Engine. Diseñé toda la UI y la dirección de arte, y también trabajé en assets 3D y texturas.",
      description: [
        "Brewmaster’s Remedies es un demo de juego VR hecho en Unreal Engine como proyecto escolar en el Tecnológico de Monterrey. Ganó Mejor Proyecto de Juego VR en los Premios a la Excelencia Académica de la EAAD 2023."
      ],
      sections: [
        {
          title: "Mi trabajo", sub: "UI, dirección de arte y assets 3D, texturas y materiales en colaboración",
          points: [
            { title: "Identidad visual", text: "Diseño de la portada del juego. Diseñada y renderizada en Illustrator." },
            { title: "Diseño de UI y assets", text: "Diseñé elementos de UI listos para el juego para interacción en VR." },
            { title: "Propuestas de assets de UI", text: "Propuestas de assets de UI para el juego: marcos de temporizador, monedas y botellas de poción, cada uno explorado con y sin contorno." },
            { title: "Dirección de arte", text: "Trabajé en el estilo visual y la paleta de color del juego, la inspiración visual y la estética general." },
            { title: "Assets 3D y texturas", text: "Trabajé en assets 3D, texturas y materiales para el juego." }
          ]
        }
      ],
      media: [
        { caption: "Video de gameplay" }
      ]
    },
    {
      id: "trayecto-q",
      studio: "1er Hackathon Digital Querétaro",
      role: "UI/UX y desarrollo",
      award: "3er lugar — Hackathon Digital Querétaro",
      summary: "Prototipo de app móvil y demo totalmente interactivo, hecho durante un hackathon.",
      description: [
        "Desarrollo de “Trayecto Q”, un prototipo de app móvil y demo totalmente interactivo.",
        "Ganó el 3er lugar en el 1er Hackathon Digital Querétaro (2022)."
      ],
      sections: [
        {
          title: "Pantallas", sub: "El prototipo, pantalla por pantalla",
          points: [
            { title: "Intro animada", text: "Video de introducción: una muñeca tradicional de Querétaro da la bienvenida y guía al usuario por su nuevo pasaporte para descubrir el estado. Ilustré y animé al personaje." },
            { title: "Intro del pasaporte", text: "Portada del pasaporte, diseñada por mí." },
            { title: "Tipo de pasaporte", text: "Selección del tipo de cuenta después de crear un usuario. Assets y layouts de la pantalla diseñados por mí." },
            { title: "Mapa cercano", text: "Una vista de mapa más cercana con lugares próximos. HUD e íconos diseñados por mí." },
            { title: "Perfil", text: "El perfil editable del usuario. Assets y layouts de la pantalla diseñados por mí." },
            { title: "Logros", text: "Los logros del usuario, obtenidos al completar retos que promueven el turismo local. Assets y layouts de la pantalla diseñados por mí." },
            { title: "Calendario", text: "Próximos eventos en el estado, presentados de forma interactiva. Assets y layouts de la pantalla diseñados por mí." },
            { title: "Descripción del lugar", text: "Información sobre un lugar. Assets y layouts de la pantalla diseñados por mí." },
            { title: "Sello del pasaporte", text: "Cada visita agrega una página al pasaporte: la foto, la fecha, datos del lugar y un sello oficial." }
          ]
        }
      ],
      media: [
        { caption: "Recorrido por el demo interactivo" }
      ]
    }
  ],

  skills: [
    {
      group: "UI y UX",
      items: [
        { name: "Diseño e implementación de UI interactiva", note: "HUDs, menús y flujos para videojuegos, apps móviles, de PC y VR, sitios web y más — con clientes como Ford, NUPEC y Tec de Monterrey." },
        { name: "Desarrollo visual para UI", note: "Creación de assets visuales, sistemas de diseño consistentes y mockups para interfaces." },
        { name: "Prototipado", note: "Flujos clicables y bibliotecas de componentes antes de llegar al motor." },
        { name: "Motion y animación", note: "Animaciones 2D que mejoran la experiencia de usuario, además de tweens y transiciones." },
        { name: "Investigación UX", note: "Investigación con usuarios para fundamentar decisiones de diseño y mejorar la experiencia." }
      ]
    },
    {
      group: "Programación",
      items: [
        { note: "Mecánicas de juego y sistemas de UI con programación orientada a objetos." },
        { note: "Experiencia destacada con el sistema de Motion Graphics de Unreal Engine, complementada con una especialización en C++ para Programación de Videojuegos (U-Echo, 2024)." },
        { note: "Desarrollé experiencias de realidad aumentada y virtual para proyectos académicos y comerciales, y migré proyectos de un motor a otro." },
        { note: "Incluyendo este sitio, hecho a mano." }
      ]
    },
    {
      group: "Ilustración y 3D",
      items: [
        { name: "Ilustración digital", note: "Procreate, Photoshop e Illustrator." },
        { name: "Murales y arte urbano", note: "Artista seleccionada en “Creajolote”; finalista en “Distrito Sejuve”; muralista en un proyecto de Sobrevivientes, colectivo activista de Puebla." },
        { name: "Modelado 3D", note: "Modelado básico hard surface en Autodesk Maya." }
      ]
    },
    {
      group: "Motion",
      items: [
        { name: "Motion graphics", note: "Creación y preparación de assets para animaciones de motion graphics en distintos medios." },
        { name: "Animación de UI", note: "Transiciones y retroalimentación en After Effects y Cavalry, reconstruidas en el motor." }
      ]
    }
  ],

  contact: {
    lead: "¿Tienes un juego, un sitio web o un proyecto que necesita una interfaz? Mándame un mensaje."
  }
};
