export type Block =
  /** `link` opcional: `anchor` debe aparecer literal dentro de `text` y se renderiza como enlace. */
  | { type: "p"; text: string; link?: { href: string; anchor: string } }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] };

export type Post = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  date: string; // ISO
  modified?: string; // Fecha de revisión sustancial; conserva la publicación original
  dateLabel: string;
  readingMin: number;
  body: Block[];
  /** slugs de servicios a los que enlaza el post, con anchor descriptivo */
  servicios?: { slug: string; anchor: string }[];
  /** Preguntas frecuentes: se muestran al final y generan FAQPage en JSON-LD */
  faqs?: { q: string; a: string }[];
};

export const posts: Post[] = [
  {
    slug: "cuanto-cuesta-una-pagina-web-en-venezuela",
    modified: "2026-10-29",
    title: "¿Cuánto cuesta una página web en Venezuela en 2026?",
    metaTitle: "¿Cuánto cuesta una página web en Venezuela en 2026?",
    description:
      "Qué determina el costo de una página web en Venezuela: alcance, diseño, pagos, contenido y mantenimiento. Guía para comparar cotizaciones.",
    date: "2026-06-04",
    dateLabel: "4 de junio, 2026",
    readingMin: 5,
    servicios: [
      { slug: "paginas-web", anchor: "diseño de páginas web en Maracaibo" },
    ],
    body: [
      {
        type: "p",
        text: "No hay una tarifa universal para una página web. Una landing para una campaña, un sitio corporativo y una tienda con pagos parten de alcances distintos. Esta guía sirve para preparar una solicitud de propuesta y comparar lo que cada proveedor incluye; no reemplaza una cotización para tu proyecto.",
      },
      { type: "h2", text: "De qué depende el precio" },
      {
        type: "p",
        text: "Al comparar propuestas, la cantidad de páginas no basta para entender el alcance. Revisa estos factores junto con las condiciones de cada proveedor:",
      },
      {
        type: "ul",
        items: [
          "El tipo de sitio: landing, sitio corporativo, blog o tienda en línea.",
          "Si es diseño a la medida o sobre una plantilla genérica.",
          "Funciones especiales: pagos, reservas, login de usuarios, integraciones.",
          "Si incluye creación de contenido y fotografía o tú lo aportas.",
          "El SEO técnico y la optimización de velocidad desde el día uno.",
        ],
      },
      { type: "h2", text: "Cómo cambia el presupuesto según el tipo de sitio" },
      {
        type: "p",
        text: "Una landing para campaña, un sitio corporativo y una tienda con pagos requieren entregables diferentes. Para compararlos, pide una propuesta detallada: páginas y secciones, diseño, contenido, integraciones, pruebas, capacitación, soporte y costos recurrentes. Un número sin ese desglose no permite contrastar dos alcances.",
      },
      { type: "h2", text: "Cuidado con lo barato (y con lo carísimo)" },
      {
        type: "p",
        text: "El precio por sí solo no demuestra calidad. Compara el alcance, las pruebas, la propiedad del código y el soporte incluidos. Pide que separen la inversión inicial de dominio, alojamiento, servicios externos y mantenimiento, para conocer el costo de operar la web.",
      },
      { type: "h2", text: "Qué deberías exigir siempre" },
      {
        type: "ul",
        items: [
          "Diseño responsive que se vea bien en celular.",
          "Velocidad de carga optimizada.",
          "SEO técnico: sitemap, datos estructurados y etiquetas correctas.",
          "Que la web sea tuya, con acceso a tu dominio y tu hosting.",
        ],
      },
      {
        type: "p",
        text: "En 1bite diseñamos y programamos páginas web a la medida, optimizadas para Google desde el primer día y pensadas para vender. Si quieres una propuesta clara para tu caso, escríbenos y conversamos sin compromiso.",
      },
    ],
  },
  {
    slug: "branding-vs-logo",
    title:
      "Branding vs. logo: por qué tu marca necesita más que un diseño bonito",
    metaTitle: "Branding vs. logo: la diferencia que cambia tu negocio",
    description:
      "Un logo no es una marca. Te explicamos la diferencia entre logo y branding y por qué confundirlos te hace perder clientes y dinero.",
    date: "2026-06-04",
    dateLabel: "4 de junio, 2026",
    readingMin: 4,
    servicios: [
      { slug: "branding", anchor: "branding e identidad de marca en Maracaibo" },
    ],
    body: [
      {
        type: "p",
        text: "Mucha gente nos pide “un logo” cuando en realidad lo que necesita es una marca. Y no es lo mismo. Confundir las dos cosas es una de las razones más comunes por las que un negocio bueno se ve mediocre y termina compitiendo por precio. Vamos a aclararlo.",
      },
      { type: "h2", text: "Qué es un logo" },
      {
        type: "p",
        text: "El logo es un símbolo: el dibujo y el nombre con el que te identifican. Es importante, sí, pero es solo una pieza. Por sí solo, un logo no dice cómo hablas, qué prometes ni por qué deberían elegirte a ti. Un logo bonito sobre un negocio sin estrategia sigue siendo un negocio sin estrategia.",
      },
      { type: "h2", text: "Qué es el branding" },
      {
        type: "p",
        text: "El branding es todo el sistema: la estrategia, la personalidad, los colores, las tipografías, el tono con el que escribes, cómo te ves en redes y cómo te ves en la calle. Es la sensación que deja tu marca cada vez que alguien la toca. El logo vive dentro del branding, no al revés.",
      },
      { type: "h2", text: "Por qué importa para tu bolsillo" },
      {
        type: "ul",
        items: [
          "Una marca coherente sube el valor percibido: puedes cobrar más.",
          "Te reconocen sin tener que leer el nombre, y eso vende.",
          "Tu equipo deja de improvisar: todos comunican igual.",
          "Construyes confianza, y la confianza es lo que cierra ventas.",
        ],
      },
      {
        type: "h2",
        text: "La señal de que necesitas branding, no solo un logo",
      },
      {
        type: "p",
        text: "Si cada diseño tuyo se ve distinto, si no sabes explicar en una frase qué te hace diferente, o si compites solo bajando el precio, no te falta un logo: te falta marca. Ahí es donde el branding cambia el juego.",
      },
      {
        type: "p",
        text: "En 1bite construimos marcas desde la estrategia, no desde el dibujo. Si sientes que tu negocio vale más de lo que aparenta, hablemos: te ayudamos a que tu imagen esté a la altura.",
      },
    ],
  },
  {
    slug: "como-elegir-agencia-de-marketing-en-maracaibo",
    title:
      "Cómo elegir una agencia de marketing en Maracaibo (sin equivocarte)",
    metaTitle: "Cómo elegir una agencia de marketing en Maracaibo",
    description:
      "Guía honesta para escoger agencia de marketing en Maracaibo: qué preguntar, qué señales de alerta mirar y cómo comparar propuestas antes de firmar.",
    date: "2026-06-11",
    dateLabel: "11 de junio, 2026",
    readingMin: 5,
    servicios: [
      { slug: "branding", anchor: "branding en Maracaibo" },
      { slug: "redes-sociales", anchor: "gestión de redes sociales" },
    ],
    body: [
      {
        type: "p",
        text: "En Maracaibo hay de todo: agencias con años de trayectoria, freelancers talentosos, y también gente que compró un celular con buena cámara la semana pasada y ya se llama agencia. El problema es que desde afuera todos se ven parecidos en Instagram. Esta guía es para que sepas qué mirar antes de entregarle tu marca (y tu plata) a alguien.",
      },
      { type: "h2", text: "Primero: define qué necesitas de verdad" },
      {
        type: "p",
        text: "No es lo mismo necesitar contenido para redes que necesitar una marca completa o una página web que venda. Muchos negocios contratan “manejo de redes” cuando su problema real es que no tienen identidad de marca, y ningún post bonito arregla eso. Antes de cotizar, ten claro tu objetivo: ¿vender más? ¿verte profesional? ¿lanzar algo nuevo?",
      },
      { type: "h2", text: "Qué preguntarle a cualquier agencia" },
      {
        type: "ul",
        items: [
          "Pide casos reales de clientes en Maracaibo o Venezuela, con resultados, no solo diseños bonitos.",
          "Pregunta quién va a producir tu contenido: ¿tienen equipo propio de foto y video o subcontratan?",
          "Pide la propuesta por escrito, con entregables y frecuencia claros.",
          "Pregunta qué pasa si quieres salirte: contratos eternos son una señal de alerta.",
          "Verifica que sus propias redes y su propia web estén al nivel que te prometen.",
        ],
      },
      { type: "h2", text: "Señales de alerta" },
      {
        type: "p",
        text: "Desconfía de quien te promete resultados garantizados en semanas, de quien cobra demasiado barato (alguien termina pagando esa diferencia, y sueles ser tú con calidad), y de quien no te hace preguntas sobre tu negocio antes de cotizar. Una agencia seria primero entiende, después propone.",
      },
      { type: "h2", text: "Local vs. remoto: ¿importa que sea de Maracaibo?" },
      {
        type: "p",
        text: "Para producción de contenido, sí: alguien tiene que ir a tu local, conocer tu producto y grabar. Una agencia con equipo en Maracaibo te resuelve eso sin logística complicada. Para web o branding puro, la distancia pesa menos, pero la cercanía sigue ayudando: las mejores marcas salen de conversaciones, no de formularios.",
      },
      {
        type: "p",
        text: "En 1bite llevamos desde 2016 construyendo marcas en Maracaibo, con más de 150 clientes y equipo propio de estrategia, producción audiovisual y desarrollo. Si estás comparando opciones, escríbenos: te damos una propuesta clara y tú decides.",
      },
    ],
  },
  {
    slug: "cuanto-cuesta-un-logo-en-venezuela",
    modified: "2026-10-29",
    title:
      "¿Cuánto cuesta un logo en Venezuela en 2026? (y cuándo necesitas más que un logo)",
    metaTitle: "¿Cuánto cuesta un logo en Venezuela en 2026?",
    description:
      "Cómo preparar una cotización de logo o identidad visual: alcance, entregables, derechos y revisiones para comparar propuestas sin asumir tarifas de mercado.",
    date: "2026-06-11",
    dateLabel: "11 de junio, 2026",
    readingMin: 4,
    servicios: [
      { slug: "branding", anchor: "branding e identidad de marca en Maracaibo" },
    ],
    body: [
      {
        type: "p",
        text: "No existe una tarifa universal para un logo en Venezuela. Antes de comparar propuestas, define si necesitas solo un identificador visual o una identidad con sistema, aplicaciones y guía de uso. Esta guía explica qué solicitar; no presenta rangos de mercado ni tarifas de 1bite.",
      },
      { type: "h2", text: "Por qué los precios varían tanto" },
      {
        type: "ul",
        items: [
          "Investigación, estrategia o revisión de referencias: confirma si están dentro del alcance.",
          "Propuestas y revisiones: acuerda cuántas incluye el proceso y cómo se aprueban.",
          "Entregables: especifica versiones del logo, archivos vectoriales, paleta, tipografías, aplicaciones y manual si lo necesitas.",
        ],
      },
      { type: "h2", text: "El error más caro: comprar el logo dos veces" },
      {
        type: "p",
        text: "El riesgo no es un precio bajo o alto por sí mismo, sino contratar sin definir usos y entregables. Antes de aprobar, revisa el logo en los tamaños y canales que realmente usarás, y deja por escrito qué sucede si se requieren ajustes fuera de las revisiones acordadas.",
      },
      { type: "h2", text: "¿Logo o branding? Cómo saber cuál necesitas" },
      {
        type: "p",
        text: "Un logo puede cubrir una necesidad puntual de identificación. Si también necesitas definir tono, jerarquías visuales, aplicaciones y reglas para que varias personas comuniquen de forma consistente, pide una propuesta de identidad o branding. La decisión depende de tus canales, equipo y objetivos; no de una tarifa genérica.",
      },
      { type: "h2", text: "Qué exigir siempre, pagues lo que pagues" },
      {
        type: "ul",
        items: [
          "Archivos editables y en vectores (no solo un PNG).",
          "Versiones para fondo claro y oscuro.",
          "Cesión clara de los derechos del diseño.",
          "Al menos una ronda de revisiones incluida.",
        ],
      },
      {
        type: "p",
        text: "En 1bite podemos revisar tu contexto y preparar una propuesta con alcance, entregables y condiciones. El precio se define según el alcance y las condiciones de tu proyecto.",
      },
    ],
  },
  {
    slug: "redes-sociales-para-negocios-en-maracaibo",
    title:
      "Redes sociales para negocios en Maracaibo: qué está funcionando en 2026",
    metaTitle: "Redes sociales para negocios en Maracaibo (2026)",
    description:
      "Qué tipo de contenido está vendiendo para negocios locales en Maracaibo en 2026, los errores más comunes y cuándo conviene delegar tus redes a una agencia.",
    date: "2026-06-11",
    dateLabel: "11 de junio, 2026",
    readingMin: 5,
    servicios: [
      { slug: "redes-sociales", anchor: "gestión de redes sociales para negocios" },
    ],
    body: [
      {
        type: "p",
        text: "En Maracaibo casi todo el mundo descubre negocios por Instagram y TikTok antes que por cualquier otro canal. Eso es una oportunidad enorme y a la vez una trampa: como todos publican, ya no basta con publicar. Esto es lo que estamos viendo que funciona (y lo que ya no) para negocios locales en 2026.",
      },
      { type: "h2", text: "Lo que ya no funciona" },
      {
        type: "ul",
        items: [
          "Publicar por publicar: el feed lleno de artes genéricos con frases motivacionales.",
          "Solo flyers de promociones: la gente sigue cuentas que le aportan, no catálogos.",
          "Comprar seguidores: los números inflados matan tu alcance real.",
          "Copiar el contenido de la competencia sin una voz propia.",
        ],
      },
      { type: "h2", text: "Lo que sí está vendiendo" },
      {
        type: "p",
        text: "Video corto y real: el detrás de cámara de tu negocio, el producto usándose, el equipo hablando como habla la gente de verdad. Las cuentas locales que más crecen en Maracaibo son las que se sienten cercanas y se ven profesionales al mismo tiempo. Esa combinación —cercanía con calidad de producción— es exactamente lo difícil de lograr solo con un celular y buenas intenciones.",
      },
      { type: "h2", text: "La frecuencia importa menos que la consistencia" },
      {
        type: "p",
        text: "Mejor tres publicaciones buenas por semana, todas las semanas, que diez una semana y silencio el mes siguiente. El algoritmo premia la constancia, y tu audiencia también: una cuenta abandonada transmite negocio abandonado.",
      },
      { type: "h2", text: "¿Cuándo conviene delegar a una agencia?" },
      {
        type: "ul",
        items: [
          "Cuando llevas meses publicando y no se traduce en clientes.",
          "Cuando no tienes tiempo: el dueño atendiendo el negocio Y las redes termina haciendo mal las dos cosas.",
          "Cuando tu marca se ve inconsistente: cada post parece de una empresa distinta.",
          "Cuando vas a lanzar algo y necesitas que salga bien a la primera.",
        ],
      },
      {
        type: "p",
        text: "En 1bite manejamos redes de negocios en Maracaibo con estrategia, producción audiovisual propia y un equipo que vive aquí y entiende cómo compra la gente aquí. Si quieres que tus redes vendan en serio, escríbenos y te armamos un plan.",
      },
    ],
  },
  {
    slug: "cuanto-cuesta-un-video-corporativo-en-maracaibo",
    modified: "2026-10-29",
    title: "¿Cuánto cuesta un video corporativo en Maracaibo en 2026?",
    metaTitle: "Cuánto cuesta un video corporativo en Maracaibo 2026",
    description:
      "Cómo cotizar un video corporativo en Maracaibo: guion, rodaje, edición, derechos de uso y entregables que debes comparar antes de contratar.",
    date: "2026-07-19",
    dateLabel: "19 de julio, 2026",
    readingMin: 5,
    servicios: [
      { slug: "produccion-audiovisual", anchor: "producción audiovisual en Maracaibo" },
    ],
    body: [
      {
        type: "p",
        text: "El costo de un video corporativo depende del alcance de producción. Para comparar propuestas en Maracaibo, solicita el mismo guion o brief, duración, jornadas de rodaje y formatos de entrega. Esta guía explica qué debe incluir una cotización; no presenta una tarifa universal ni un estudio de precios del mercado.",
      },
      {
        type: "h2",
        text: "Define el alcance antes de pedir precio",
      },
      {
        type: "p",
        text: "Una entrevista, un recorrido de instalaciones y una campaña con actores requieren equipos y tiempos distintos. Define duración final, cantidad de piezas, locaciones, jornadas, participantes y versiones verticales u horizontales. Solicita el desglose de preproducción, rodaje, edición, música y derechos de uso para comparar propuestas equivalentes.",
      },
      {
        type: "h2",
        text: "Qué mueve el precio de verdad",
      },
      {
        type: "ul",
        items: [
          "Días de rodaje: cada día extra de locación, equipo y talento suma directamente al costo total.",
          "Guion y pre-producción: un video improvisado sale barato pero se nota; guion trabajado con storyboard cuesta más pero rinde mejor.",
          "Equipo usado: cámara de celular bien iluminada no es lo mismo que cámara cinema con lentes, gimbal y dron.",
          "Edición y post-producción: color grading, motion graphics, animación 2D/3D y sonido diseñado suben el precio proporcional a las horas de edición.",
          "Talento en cámara: actores o presentadores profesionales agregan honorarios aparte de la producción.",
          "Uso y distribución: un video solo para redes cuesta menos que uno pensado para pauta paga o para TV, porque cambian los formatos y entregables.",
        ],
      },
      {
        type: "h2",
        text: "Freelancer vs. productora vs. agencia",
      },
      {
        type: "p",
        text: "Un freelancer, una productora y una agencia pueden estructurar el trabajo de formas distintas. En vez de asumir qué modelo conviene por precio, compara quién responde por dirección, guion, rodaje, edición, coordinación, licencias y aprobaciones. Una agencia puede además coordinar el video con otros entregables de marca cuando ese sea el alcance contratado.",
      },
      {
        type: "h2",
        text: "Errores comunes al presupuestar un video",
      },
      {
        type: "ul",
        items: [
          "No pedir guion antes de grabar: sin guion se graba de más, se edita de más y el resultado se siente disperso.",
          "Comparar cotizaciones sin comparar entregables: un precio bajo puede no incluir corrección de color, música con licencia o formatos verticales para redes.",
          "Subestimar el tiempo de edición: un video de 1 minuto bien editado puede tomar más horas de post-producción que de rodaje.",
          "No preguntar por derechos de uso: música, stock footage y voces en off a veces tienen licencias limitadas que encarecen el uso comercial extendido.",
          "Grabar sin pensar en el destino final: un video para Instagram Reels necesita otro encuadre y ritmo que uno para la web corporativa.",
        ],
      },
      {
        type: "h2",
        text: "Cómo saber si el precio que te dieron es justo",
      },
      {
        type: "p",
        text: "Pide un desglose de jornadas, equipo, rondas de corrección y formatos de entrega (horizontal, vertical, con o sin subtítulos). Si dos propuestas difieren, revisa qué cubre cada una: preproducción, rodaje, edición, licencias y derechos de reutilización. Confirma por escrito las condiciones antes de decidir.",
      },
      {
        type: "p",
        text: "Si estás por producir tu primer video corporativo o quieres uno que realmente conecte con tu marca y no quede como un video más, escríbele a 1bite — coordinamos la producción audiovisual completa, desde el guion hasta la edición final.",
      },
    ],
  },
    {
    "slug": "cuanto-cuesta-una-app-movil-en-venezuela",
    modified: "2026-10-29",
    servicios: [{ slug: "desarrollo-apps", anchor: "Desarrollo de apps en Maracaibo" }],
    "title": "¿Cuánto cuesta una app móvil en Venezuela en 2026?",
    "metaTitle": "Cuánto cuesta una app móvil en Venezuela 2026",
    "description": "Guía para cotizar una app móvil en Venezuela: funcionalidades, integraciones, pruebas, publicación y mantenimiento que determinan el presupuesto.",
    "date": "2026-08-24",
    "dateLabel": "24 de agosto, 2026",
    "readingMin": 6,
    "body": [
      {
        "type": "p",
        "text": "Para cotizar una app móvil en Venezuela necesitas definir qué hará, quién la usará y con qué sistemas se conectará. Aquí explicamos cómo preparar ese alcance y comparar propuestas. El presupuesto se calcula por proyecto; estas orientaciones no representan un estudio de tarifas del mercado."
      },
      {
        "type": "h2",
        "text": "Alcance según el tipo de app"
      },
      {
        "type": "ul",
        "items": [
          "App informativa: define las pantallas, el contenido y si necesita funcionar sin conexión.",
          "App con cuentas de usuario: incluye autenticación, base de datos, permisos y notificaciones en el alcance.",
          "Marketplace o delivery: especifica pagos, geolocalización, roles, pedidos y panel de administración.",
          "App empresarial: documenta las integraciones con ERP, requisitos de seguridad, migraciones y soporte."
        ]
      },
      {
        "type": "p",
        "text": "Solicita una propuesta que separe diseño, desarrollo, pruebas, publicación y costos recurrentes. Compara también los criterios de aceptación, la propiedad del código y las condiciones de soporte."
      },
      {
        "type": "h2",
        "text": "Qué factores mueven el precio de verdad"
      },
      {
        "type": "ul",
        "items": [
          "Tecnología y plataformas: define si el alcance cubre iOS, Android o ambas, y cómo se mantendrá cada una.",
          "Backend y datos: documenta usuarios, permisos, información que se guardará, paneles e integraciones necesarias.",
          "Pagos e integraciones: identifica proveedores, flujos, pruebas y responsables antes de compararlos en una propuesta.",
          "Publicación: confirma cuentas, activos, requisitos de revisión y quién acompaña el proceso de tiendas.",
          "Soporte posterior: acuerda por separado el período, las correcciones, actualizaciones y funciones futuras."
        ]
      },
      {
        "type": "h2",
        "text": "Errores comunes al cotizar una app en Venezuela"
      },
      {
        "type": "p",
        "text": "Sin un documento de funcionalidades, cada proveedor asume algo distinto y las cotizaciones no son comparables. Revisa trabajos publicados, solicita pruebas y acuerda quién mantendrá la app. Los cambios de los sistemas operativos y de las tiendas pueden exigir actualizaciones; no hay un plazo universal en el que una app deje de funcionar."
      },
      {
        "type": "h2",
        "text": "MVP vs app completa: por dónde empezar"
      },
      {
        "type": "p",
        "text": "Si es tu primera app, no arranques con todas las funciones que imaginaste. Un MVP (producto mínimo viable) con lo esencial te permite validar que la gente realmente la usa antes de invertir en funciones avanzadas. Esto reduce el costo inicial y te da datos reales para decidir qué construir después, en vez de adivinar."
      },
      {
        "type": "h2",
        "text": "Cómo elegir con quién trabajar"
      },
      {
        "type": "ul",
        "items": [
          "Pide ver apps publicadas de verdad en App Store o Play Store, no solo mockups en Figma",
          "Pregunta quién queda con el código fuente y las cuentas de desarrollador al terminar",
          "Confirma si el precio incluye publicación en tiendas o es un costo aparte",
          "Verifica que tengan experiencia con el tipo específico de app que necesitas (no es lo mismo un catálogo que un marketplace con pagos)"
        ]
      },
      {
        "type": "p",
        "text": "En 1bite Studio desarrollamos apps móviles a la medida del negocio, desde el MVP hasta la publicación en las tiendas. Si tienes una idea y quieres saber qué alcance tiene sentido para tu presupuesto, escríbenos y lo revisamos juntos."
      }
    ]
  },
    {
    "slug": "cuanto-cuesta-un-community-manager-en-maracaibo",
    "modified": "2026-10-29",
    "title": "¿Cuánto cuesta un community manager en Maracaibo en 2026?",
    "metaTitle": "Cuánto cuesta un community manager en Maracaibo",
    "description": "Qué hace un community manager y cómo solicitar una propuesta: comunidad, entregables, responsabilidades y límites frente a la gestión integral de una agencia.",
    "date": "2026-09-21",
    "dateLabel": "21 de septiembre, 2026",
    "readingMin": 5,
    "body": [
      {
        "type": "p",
        "text": "Un community manager y una gestión integral de redes no son lo mismo. Un community manager se enfoca en la comunidad y la operación diaria de los canales acordados; una agencia puede sumar estrategia, contenido, producción y coordinación de especialistas. El costo se define por alcance y condiciones, no por una tarifa universal de mercado."
      },
      {
        "type": "h2",
        "text": "Define el alcance del community manager"
      },
      {
        "type": "p",
        "text": "Antes de pedir una cotización, deja claro qué parte de la operación asumirá la persona y qué aportará tu equipo. Por ejemplo:"
      },
      {
        "type": "ul",
        "items": [
          "Canales, horario de atención, idioma y protocolo para comentarios, mensajes y situaciones sensibles.",
          "Volumen de publicaciones o programación que realmente quedará bajo su responsabilidad.",
          "Escalamiento de ventas, reclamos y preguntas técnicas: quién responde y en qué plazo.",
          "Reporte: métricas, período, responsables y decisiones que se tomarán con esa información."
        ]
      },
      {
        "type": "p",
        "text": "Pide el alcance por escrito y no compares montos sin comparar responsabilidades, disponibilidad y entregables. Esta página no publica rangos de mercado ni tarifas de 1bite."
      },
      {
        "type": "h2",
        "text": "Qué incluye (y qué no) el servicio de community manager"
      },
      {
        "type": "p",
        "text": "Aquí nace el 80 % de las confusiones. Un community manager en sentido estricto gestiona la comunidad: publica, responde mensajes y comentarios, y modera. Pero muchos negocios esperan además que haga cosas que son otros oficios:"
      },
      {
        "type": "ul",
        "items": [
          "Diseño gráfico de las piezas: confirma si está dentro del alcance o si lo aporta otro rol.",
          "Fotografía y video: especifica preproducción, sesión, edición y derechos de uso si los necesitas.",
          "Pauta publicitaria: separa presupuesto de medios, configuración y gestión; no los confundas con moderación de comunidad.",
          "Estrategia y análisis: define si el rol solo ejecuta un plan existente o también lo construye y revisa."
        ]
      },
      {
        "type": "p",
        "text": "Antes de comparar propuestas, solicita por escrito cantidad de publicaciones, canales, horario de atención, protocolo de respuestas, responsables de contenido y formato de reporte. Así comparas el mismo alcance, no etiquetas parecidas."
      },
      {
        "type": "h2",
        "text": "Freelance vs. agencia: cuándo conviene cada uno"
      },
      {
        "type": "p",
        "text": "Un profesional independiente puede encargarse del alcance acordado directamente. Antes de contratar, valida disponibilidad, sustitución, acceso a cuentas, proceso de aprobación y continuidad si la persona no puede atender."
      },
      {
        "type": "p",
        "text": "Una agencia puede coordinar community management con estrategia, diseño, producción o pauta cuando esos servicios estén especificados. Pide el organigrama de trabajo, el responsable de cada entregable y los límites de cada servicio; gestión de agencia no equivale automáticamente a solo community management."
      },
      {
        "type": "h2",
        "text": "Errores comunes al contratar"
      },
      {
        "type": "ul",
        "items": [
          "Elegir solo por precio, sin comparar el alcance y la capacidad de respuesta.",
          "No definir un objetivo y una métrica que permita revisarlo con el tiempo.",
          "No pedir reportes. Si nadie te muestra números, no sabes si la inversión funciona.",
          "Entregar las cuentas sin acceso propio. Tú debes ser siempre el administrador de tus perfiles, nunca el proveedor.",
          "No acordar período de revisión, condiciones de salida y entrega de activos al terminar."
        ]
      },
      {
        "type": "h2",
        "text": "Cómo decidir cuánto invertir"
      },
      {
        "type": "p",
        "text": "Parte de un objetivo de negocio, el alcance necesario para operarlo y los recursos que tu equipo puede aportar. Luego solicita una propuesta que separe community management, contenido, producción y pauta si aplican. No hay una fórmula universal de inversión ni una promesa de resultados."
      },
      {
        "type": "p",
        "text": "Si necesitas una propuesta, 1bite puede documentar qué parte corresponde a community management y qué parte a gestión integral, con entregables y condiciones. El precio se define según las responsabilidades y los entregables acordados."
      }
    ]
  },
    {
    "slug": "cuanto-cuesta-gestion-de-redes-sociales-en-maracaibo",
    "modified": "2026-10-29",
    "title": "¿Cuánto cuesta la gestión de redes sociales en Maracaibo en 2026?",
    "metaTitle": "Gestión de redes sociales en Maracaibo: qué comparar",
    "description": "Cómo solicitar y comparar una propuesta de gestión de redes sociales: estrategia, contenido, producción, comunidad y pauta como alcances separados.",
    "date": "2026-10-19",
    "dateLabel": "19 de octubre, 2026",
    "readingMin": 6,
    "body": [
      {
        "type": "p",
        "text": "La gestión de redes sociales puede reunir estrategia, contenido, producción, community management y pauta, pero no son un paquete universal. Esta guía te ayuda a pedir una propuesta comparable según el alcance que necesitas; no presenta rangos de mercado ni tarifas de 1bite."
      },
      {
        "type": "h2",
        "text": "Qué cubre (y qué no) la gestión de redes sociales"
      },
      {
        "type": "p",
        "text": "Gestión de redes sociales no es solo publicar. La propuesta debe indicar cuáles de estos componentes incluye: estrategia de contenido, calendario editorial, diseño o edición, copy, programación, community management y reporte. La pauta y la producción audiovisual deben aparecer como alcances separados, con responsables y condiciones claras."
      },
      {
        "type": "ul",
        "items": [
          "Estrategia: objetivos, audiencias, pilares y proceso de aprobación.",
          "Contenido: piezas, formatos, copy, calendario, responsables y material que aporta cada parte.",
          "Comunidad: atención de comentarios y mensajes, horarios, respuestas aprobadas y escalamiento.",
          "Pauta y producción: presupuesto de medios, gestión, sesiones, edición, licencias y derechos de uso."
        ]
      },
      {
        "type": "h2",
        "text": "Cómo comparar propuestas sin asumir tarifas"
      },
      {
        "type": "p",
        "text": "Solicita que cada propuesta enumere entregables, frecuencia, responsables, canales, procesos de aprobación y período. Después compárala con las mismas preguntas: qué se produce, quién atiende la comunidad, qué métricas se reportan y qué costos externos quedan fuera."
      },
      {
        "type": "p",
        "text": "Separa el presupuesto que se invierte en plataformas de la gestión de campañas y del contenido orgánico. Confirma titularidad de cuentas, acceso, objetivos, reportes y condiciones de facturación antes de contratar."
      },
      {
        "type": "h2",
        "text": "Qué mueve el precio hacia arriba o hacia abajo"
      },
      {
        "type": "ul",
        "items": [
          "Cantidad de piezas, formatos y canales incluidos.",
          "Origen del material: archivos del cliente, sesión de foto, video o producción adicional.",
          "Cobertura de community management: horarios, protocolos y escalamiento.",
          "Nivel de estrategia, análisis, aprobaciones y coordinación con otros proveedores.",
          "Pauta: objetivos, presupuesto de medios, configuración, optimización y reporte."
        ]
      },
      {
        "type": "h2",
        "text": "Errores comunes al contratar"
      },
      {
        "type": "p",
        "text": "Evita comparar solo por precio o por cantidad de publicaciones. Revisa derechos de uso y acceso a archivos, titularidad de cuentas, responsables de aprobación y qué ocurrirá con los activos si cambia el proveedor. Si falta una base de marca, indícalo para decidir si forma parte del alcance o si debe resolverse antes."
      },
      {
        "type": "p",
        "text": "En 1bite podemos preparar una propuesta que separe gestión de redes, community management, producción y pauta según el alcance solicitado. Cada propuesta detalla el alcance, los entregables y las condiciones del proyecto."
      }
    ]
  },
  {
    "slug": "como-adaptar-una-campana-digital-a-pantallas-led",
    "title": "Cómo adaptar una campaña digital a pantallas LED sin perder el mensaje",
    "metaTitle": "Cómo adaptar una campaña digital a pantallas LED",
    "description": "Qué cambia cuando llevas una campaña de redes a pantallas LED en la calle: formatos horizontales, texto, segundos de lectura, sonido, contraste, qué reutilizar y cómo medir.",
    "date": "2026-10-30",
    "dateLabel": "30 de octubre, 2026",
    "readingMin": 6,
    "servicios": [
      {
        "slug": "redes-sociales",
        "anchor": "gestión de redes sociales y campañas"
      }
    ],
    "body": [
      {
        "type": "p",
        "text": "Tienes una campaña que funciona en Instagram: el reel tiene buen alcance, el carrusel genera mensajes y la promoción se entiende. El siguiente paso lógico es sacarla a la calle en pantallas LED. Y ahí aparece el error más común: subir el mismo archivo y esperar el mismo resultado. Una pantalla en una avenida no es un teléfono más grande. Cambian la distancia, el tiempo de atención, el formato y hasta la forma en que la gente mira. Esta guía resume lo que conviene ajustar para que la campaña mantenga su mensaje cuando pasa del feed a la calle."
      },
      {
        "type": "h2",
        "text": "Por qué no basta con subir el mismo post"
      },
      {
        "type": "p",
        "text": "En redes, la persona tiene el contenido en la mano. Puede pausar, volver a ver, leer el texto del carrusel y abrir el perfil. En exterior pasa lo contrario: el público va manejando, caminando o esperando un semáforo, mira la pantalla de reojo y tiene pocos segundos antes de seguir. No hay botón de pausa ni segunda oportunidad."
      },
      {
        "type": "p",
        "text": "Eso cambia la jerarquía de la pieza. En digital, una campaña puede apoyarse en el copy, en el audio de tendencia o en la explicación del carrusel. En una pantalla LED todo eso desaparece y queda lo esencial: la imagen, la marca y una idea. Si la campaña depende de leer o de escuchar, hay que rediseñarla. Si depende de una imagen fuerte y un mensaje corto, se adapta con mucho menos trabajo."
      },
      {
        "type": "h2",
        "text": "Qué cambia en el formato"
      },
      {
        "type": "p",
        "text": "Antes de abrir el archivo original, revisa estos cambios. Son los que más afectan el resultado:"
      },
      {
        "type": "ul",
        "items": [
          "Proporción. Las piezas de redes son verticales o cuadradas; muchas pantallas de exterior son horizontales o tipo banderín, mucho más anchas que altas. Un reel vertical metido en un lienzo horizontal queda con franjas vacías o con el sujeto diminuto. Lo correcto es recomponer la pieza en el formato real, no estirarla ni rellenarla.",
          "Texto. Lo que en el teléfono se lee a 30 centímetros, en la calle se mira a decenas de metros. Fuera textos legales, descripciones, listas de beneficios y letras pequeñas. Queda la marca, una frase corta y un solo dato de contacto.",
          "Segundos de lectura. La persona ve la pantalla unos pocos segundos. El mensaje principal tiene que quedarse quieto el tiempo suficiente para leerse completo, en lugar de aparecer y desaparecer con transiciones rápidas como en un reel.",
          "Sin audio. Las pantallas de exterior no reproducen sonido. Si el reel funciona por la voz en off, el chiste hablado o la canción del momento, en la calle pierde su gancho. Todo tiene que entenderse en silencio.",
          "Contraste. Una pantalla LED emite luz y se ve de día con sol fuerte y de noche. Los fondos con poco contraste, los degradados suaves y las letras finas se pierden. Colores planos, texto grueso y fondos que separen bien la figura del fondo.",
          "Código QR y enlaces. Funcionan en el teléfono, no desde un carro en movimiento. Cámbialos por un @ de Instagram, un dominio corto o un número de WhatsApp fácil de recordar."
        ]
      },
      {
        "type": "h2",
        "text": "Reutilizar o rediseñar: qué piezas se pueden aprovechar"
      },
      {
        "type": "p",
        "text": "No todo se rehace desde cero. La clave es separar los activos de la campaña de las piezas terminadas. Los activos casi siempre se reutilizan; las piezas, casi nunca."
      },
      {
        "type": "ul",
        "items": [
          "Se reutiliza: el concepto, el mensaje principal, la paleta, la tipografía, las fotos de producto en alta resolución y los clips de video originales sin texto encima.",
          "Se adapta: la frase de campaña, que suele necesitar una versión más corta; la animación del logo, que se simplifica; y el cierre, que pasa a tener un solo llamado a la acción.",
          "Se rediseña: la composición completa para el formato horizontal o de banderín, los textos sobreimpresos y cualquier pieza que dependa del audio o de que la persona lea varias líneas."
        ]
      },
      {
        "type": "p",
        "text": "Por eso conviene pedir desde el inicio de la campaña los archivos fuente: fotos sin recortar, videos sin subtítulos quemados y el logo en vector. Si solo existe el reel exportado para Instagram, la adaptación se vuelve mucho más difícil y el resultado se nota."
      },
      {
        "type": "p",
        "text": "Una buena práctica es pensar la versión de exterior en la misma sesión de producción. Si durante la grabación del reel se toman también planos abiertos y horizontales, con espacio alrededor del producto, la pieza para pantalla sale de material real y no de un recorte forzado."
      },
      {
        "type": "h2",
        "text": "Cómo preparar los archivos y coordinar con el medio"
      },
      {
        "type": "p",
        "text": "Cada red de pantallas trabaja con resoluciones y condiciones propias, así que el primer paso es pedir la ficha técnica antes de diseñar: dimensiones exactas en píxeles, duración del spot, formato de video aceptado y cada cuánto se puede cambiar el contenido. Diseñar primero y preguntar después es la forma más segura de rehacer el trabajo."
      },
      {
        "type": "p",
        "text": "En Maracaibo, la red de pantallas LED de 1PIXEL tiene galerías en zonas comerciales de alto tráfico y publica en su web cómo funcionan sus formatos y planes. Con esa información en la mano, la adaptación se diseña directamente a la medida y la campaña sale con la misma identidad que tiene en redes.",
        "link": {
          "href": "https://1pixelve.com/",
          "anchor": "la red de pantallas LED de 1PIXEL"
        }
      },
      {
        "type": "ul",
        "items": [
          "Diseña a la resolución nativa de la pantalla. Escalar un archivo más pequeño introduce pixelado visible.",
          "Deja márgenes de seguridad en los bordes para que nada importante quede cortado.",
          "Prepara una versión estática y una animada si el medio acepta ambas; te da margen para rotar.",
          "Revisa la pieza a tamaño reducido en tu monitor y a varios pasos de distancia. Si no se entiende así, tampoco se va a entender en la calle.",
          "Organiza las variantes desde el inicio: si el plan permite cambiar el arte durante la pauta, ten listas la promoción de la primera quincena y la de la segunda."
        ]
      },
      {
        "type": "h2",
        "text": "Cómo medir una campaña que mezcla digital y exterior"
      },
      {
        "type": "p",
        "text": "La pantalla no tiene clics, pero eso no significa que no se pueda medir. Lo que se hace es conectar la exposición en la calle con señales que sí se registran en digital:"
      },
      {
        "type": "ul",
        "items": [
          "Un código o palabra clave exclusiva de la pantalla, distinto al que usas en redes, para atribuir ventas o mensajes.",
          "El crecimiento de búsquedas de la marca y de visitas al perfil de Instagram durante las semanas de pauta, comparado con las semanas anteriores.",
          "El tráfico directo a la web o a una página creada solo para la campaña de exterior.",
          "Los mensajes de WhatsApp que mencionan la pantalla o la zona donde está ubicada. Pregunta siempre \"¿dónde nos viste?\".",
          "Las ventas en tiendas cercanas a las pantallas frente a las de otras zonas, si tienes varios puntos."
        ]
      },
      {
        "type": "p",
        "text": "La combinación también funciona en sentido contrario: alguien ve la pantalla, busca la marca en redes y se encuentra con el mismo mensaje. Esa coherencia entre lo que ve en la calle y lo que encuentra en el teléfono es lo que hace que la inversión en exterior no quede aislada."
      },
      {
        "type": "p",
        "text": "En 1bite trabajamos campañas que viven en redes y fuera de ellas, y adaptamos las piezas a cada formato para que la marca se vea igual en el feed y en la calle. Si tienes una campaña digital que quieres llevar a pantallas, escríbenos y revisamos qué se puede aprovechar."
      }
    ],
    "faqs": [
      {
        "q": "¿Puedo usar el mismo reel de Instagram en una pantalla LED?",
        "a": "Rara vez funciona tal cual. El reel es vertical, suele depender del audio y lleva texto pequeño. Puedes reutilizar los clips originales, la paleta y el mensaje, pero la pieza para la pantalla conviene recomponerla en el formato horizontal o de banderín que use el medio."
      },
      {
        "q": "¿Cuánto texto debe llevar un anuncio en pantalla LED?",
        "a": "El mínimo posible: la marca, una frase corta y un solo dato de contacto. Todo lo que obligue a leer varias líneas se pierde, porque la persona ve la pantalla apenas unos segundos y a distancia."
      },
      {
        "q": "¿Qué hago si mi campaña depende del audio?",
        "a": "Hay que traducir la idea a imagen y texto corto, porque las pantallas de exterior no reproducen sonido. Si el gancho era una frase hablada, conviértela en el mensaje principal sobreimpreso y deja que la imagen haga el resto."
      },
      {
        "q": "¿Cómo sé qué tamaño debe tener el archivo?",
        "a": "Pídele la ficha técnica a la red de pantallas antes de diseñar: dimensiones en píxeles, duración del spot y formato de video. Cada red trabaja con medidas propias y diseñar a la resolución exacta evita pixelado y recortes."
      },
      {
        "q": "¿Se puede medir una campaña en pantallas LED?",
        "a": "Sí, de forma indirecta: con un código exclusivo de la pantalla, el aumento de búsquedas de la marca y de visitas al perfil durante la pauta, el tráfico directo a la web y la pregunta \"¿dónde nos viste?\" en cada conversación de venta."
      }
    ]
  },
  {
    "slug": "como-organizar-una-jornada-de-contenido-para-tu-catalogo",
    "title": "Cómo organizar una jornada de contenido para el catálogo de tu marca",
    "metaTitle": "Cómo organizar una jornada de contenido para tu catálogo",
    "description": "Guía para planificar un día de producción de fotos y reels para tu catálogo: shot list, productos por familia, vestuario, props, fondos, fotos vs. reels y entrega del material.",
    "date": "2026-10-30",
    "dateLabel": "30 de octubre, 2026",
    "readingMin": 7,
    "servicios": [
      {
        "slug": "produccion-audiovisual",
        "anchor": "producción audiovisual en Maracaibo"
      }
    ],
    "body": [
      {
        "type": "p",
        "text": "Fotografiar un catálogo completo en un día es posible, pero no sale de improvisar. Las jornadas que terminan a tiempo y con material útil tienen algo en común: se planificaron antes de llegar al set. Las que se alargan hasta la noche, con productos que faltaron y tomas repetidas, casi siempre fallaron en la preparación, no en la cámara. Esta guía te ayuda a organizar una jornada de contenido para tu catálogo, ya sea de ropa, calzado, accesorios, cosmética o cualquier línea con muchos productos."
      },
      {
        "type": "h2",
        "text": "Por qué planificar la jornada antes de reservar el espacio"
      },
      {
        "type": "p",
        "text": "Un día de producción reúne a varias personas al mismo tiempo: fotógrafo, camarógrafo, modelos, quien maquilla, quien produce y alguien de la marca que aprueba. Cada hora perdida buscando un producto o decidiendo un fondo se multiplica por todo ese equipo. Además, el espacio y el equipo suelen contratarse por horas, así que la improvisación se paga."
      },
      {
        "type": "p",
        "text": "Planificar también protege la coherencia del catálogo. Si las fotos de la mañana tienen una luz y las de la tarde otra, o si cada familia de productos se fotografió con un fondo distinto sin razón, el catálogo se ve armado a pedazos. Cuando las decisiones se toman antes, el día se dedica a ejecutar."
      },
      {
        "type": "h2",
        "text": "Ordena el catálogo por familias y arma el shot list"
      },
      {
        "type": "p",
        "text": "El primer documento de la jornada es el inventario de lo que se va a fotografiar. No basta con saber que son \"unos cuarenta productos\": hay que tenerlos listados, agrupados y con lo que necesita cada uno."
      },
      {
        "type": "ul",
        "items": [
          "Agrupa por familias: vestidos, blusas, pantalones; o labiales, cremas, perfumes. Cada familia comparte fondo, luz y encuadre, y eso permite fotografiarla seguida sin mover el set.",
          "Ordena las familias por complejidad del montaje, no por importancia. Lo que usa el mismo fondo va junto; los cambios grandes de set se hacen una sola vez.",
          "Define qué tomas necesita cada producto: frente, espalda, detalle, producto en uso, con modelo o sin modelo.",
          "Marca las prioridades. Si el día se complica, tienes que saber qué piezas no pueden quedar fuera: lanzamientos, productos estrella o los que más se venden."
        ]
      },
      {
        "type": "p",
        "text": "Con eso se arma el shot list: una tabla con cada toma, el producto, el tipo de plano, si es foto o video, quién aparece y en qué bloque del día se hace. Es la herramienta que permite saber a las once de la mañana si vas adelantado o atrasado, y decidir a tiempo qué recortar."
      },
      {
        "type": "p",
        "text": "Un consejo práctico: etiqueta cada producto con un código que coincida con el shot list. Al final del día ese mismo código sirve para nombrar los archivos y evita confundir dos piezas parecidas."
      },
      {
        "type": "h2",
        "text": "Vestuario, props y fondos"
      },
      {
        "type": "p",
        "text": "La segunda lista es la de todo lo que acompaña al producto. Aquí es donde más se improvisa y donde más tiempo se pierde."
      },
      {
        "type": "ul",
        "items": [
          "Vestuario: si hay modelos, define los looks por adelantado, con tallas confirmadas. Plancha o vaporiza todo antes de la jornada; una prenda arrugada obliga a retocar cada foto.",
          "Props: objetos que dan contexto sin robar protagonismo. Flores, libros, bandejas, telas. Escógelos con la paleta de la marca y llévalos en una caja aparte, ya revisados.",
          "Fondos: decide cuáles vas a usar por familia. Un fondo neutro para fichas de producto en la tienda online y uno o dos fondos con más carácter para redes y campañas suelen bastar.",
          "Kit de set: cinta doble faz, alfileres, pinzas, quitapelusas, paños para limpiar huellas, plancha a vapor, baterías y tarjetas de memoria de repuesto."
        ]
      },
      {
        "type": "p",
        "text": "Si tu marca tiene manual de identidad, el estilismo tiene que respetarlo. El catálogo es una de las piezas donde más se nota si la marca es coherente o si cada sesión parece de una empresa distinta."
      },
      {
        "type": "h2",
        "text": "Fotos y reels: cómo repartir el día"
      },
      {
        "type": "p",
        "text": "Hoy un catálogo no vive solo en fotos. La misma jornada suele tener que producir imágenes para la tienda online, piezas para redes y videos cortos. Mezclarlo todo sin orden es la manera más rápida de quedarse sin tiempo."
      },
      {
        "type": "ul",
        "items": [
          "Separa bloques: primero las fotos de producto con fondo fijo, que son repetitivas y rápidas una vez que la luz está montada; después las fotos con modelo; al final los reels, que necesitan más movimiento y libertad.",
          "Graba planos para varios formatos: verticales para reels e historias, y algunos horizontales para web, presentaciones o pantallas. Es más fácil grabar un plano extra en el set que recortar después.",
          "Pide clips limpios, sin texto ni efectos, además de las versiones editadas. Te van a servir para futuras campañas.",
          "Reserva tiempo para el contenido detrás de cámara. Suele ser de lo que mejor funciona en redes y casi no cuesta producirlo si alguien lo graba con el teléfono."
        ]
      },
      {
        "type": "h2",
        "text": "Dónde producir: estudio, locación o tu propia tienda"
      },
      {
        "type": "p",
        "text": "El lugar define buena parte del resultado. Fotografiar en la tienda tiene la ventaja de mostrar el espacio real, pero rara vez ofrece control de luz ni fondos limpios. Una locación exterior da ambiente, aunque depende del clima y de la hora. Para un catálogo con muchas piezas, un estudio suele ser la opción más predecible: luz controlada, fondos disponibles y espacio para trabajar varias familias sin desarmar todo."
      },
      {
        "type": "p",
        "text": "En Maracaibo, The Studio 4 es un estudio de fotografía y video que se alquila por horas: ofrece el espacio y el equipo, y tú llegas con tu propio fotógrafo o con el equipo de producción que contrates. Saber eso cambia la planificación, porque la jornada se diseña alrededor de las horas reservadas y de lo que ya está en el estudio, y el equipo creativo lo pones tú.",
        "link": {
          "href": "https://thestudio4.io/",
          "anchor": "The Studio 4"
        }
      },
      {
        "type": "p",
        "text": "Sea cual sea el lugar, visítalo o pide fotos y medidas antes de la jornada. Confirma tomas de corriente, espacio para cambiarse, dónde se guardan los productos y cuánto tiempo toma montar y desmontar."
      },
      {
        "type": "h2",
        "text": "Entrega: formatos, nombres de archivo y plazos"
      },
      {
        "type": "p",
        "text": "La jornada no termina cuando se apaga la última luz. Para que el material sea útil, la entrega también tiene que estar acordada antes de empezar."
      },
      {
        "type": "ul",
        "items": [
          "Formatos: define qué necesitas para cada canal. Fotos en alta resolución para la web y la imprenta, versiones livianas para redes, y videos editados en vertical y en horizontal si los vas a usar en ambos.",
          "Nombres de archivo: usa el código del shot list y la variante. Así cualquiera del equipo encuentra la foto correcta sin abrir cien archivos.",
          "Selección y retoque: acuerda cuántas fotos se retocan por producto y quién hace la selección. Es una de las causas más comunes de retrasos.",
          "Plazos y respaldo: fecha de entrega de una primera selección, fecha de la entrega final y dónde queda guardado el material original."
        ]
      },
      {
        "type": "p",
        "text": "En 1bite organizamos jornadas de contenido de principio a fin: shot list, estilismo, fotografía, reels y edición, para que tu catálogo salga en un solo día con una línea visual coherente. Si estás preparando una colección o una tienda online, escríbenos y planificamos la producción contigo."
      }
    ],
    "faqs": [
      {
        "q": "¿Cuántos productos se pueden fotografiar en un día?",
        "a": "Depende de cuántas tomas necesita cada producto, de si hay modelos y de cuántos cambios de fondo exige el catálogo. Por eso el shot list va primero: al listar cada toma y estimar su tiempo sabes si el catálogo cabe en una jornada o conviene dividirlo."
      },
      {
        "q": "¿Qué es un shot list y por qué lo necesito?",
        "a": "Es la lista de todas las tomas de la jornada, con el producto, el tipo de plano, si es foto o video y en qué bloque del día se hace. Permite trabajar en orden, controlar el tiempo y no olvidar piezas importantes."
      },
      {
        "q": "¿Conviene hacer fotos y reels el mismo día?",
        "a": "Sí, si se separan por bloques. Lo habitual es hacer primero las fotos de producto con el set fijo, después las tomas con modelo y al final los reels, que necesitan más movimiento. Así se aprovecha la misma producción para varios canales."
      },
      {
        "q": "¿Es mejor fotografiar el catálogo en un estudio o en mi tienda?",
        "a": "Para catálogos con muchas piezas, un estudio da más control de luz y fondos, y eso hace que todas las fotos se vean consistentes. La tienda funciona para contenido de ambiente o para mostrar el espacio, pero suele exigir más trabajo de retoque."
      },
      {
        "q": "¿Qué debo pedir en la entrega del material?",
        "a": "Fotos en alta resolución y versiones para redes, videos en los formatos que vas a usar, archivos nombrados con un código claro, la cantidad de fotos retocadas acordada y una fecha de entrega final con respaldo del material original."
      }
    ]
  },
    {
    "slug": "cuanto-cuesta-social-media-management-maracaibo",
    "title": "¿Cuánto cuesta contratar una agencia de redes sociales en Maracaibo en 2026?",
    "metaTitle": "Cuánto cuesta agencia de redes sociales Maracaibo 2026",
    "description": "Precios reales de manejo de redes sociales en Maracaibo: qué incluye cada rango, qué factores suben el costo y errores al contratar un freelance o agencia.",
    "date": "2026-11-30",
    "dateLabel": "30 de noviembre, 2026",
    "readingMin": 6,
    "body": [
      {
        "type": "p",
        "text": "Negocio pide cotización de redes sociales, recibe números de 15 dólares mensuales hasta 800. Confusión normal: nadie explica qué compra ese rango. Aquí precios reales de mercado en Maracaibo y qué mirar antes de firmar."
      },
      {
        "type": "h2",
        "text": "Rangos de precio según nivel de servicio"
      },
      {
        "type": "ul",
        "items": [
          "Freelance básico (1 red, 8-12 piezas/mes, sin estrategia): 40-120 USD/mes",
          "Freelance con diseño + copy + calendario: 120-250 USD/mes",
          "Agencia chica, 2 redes, community management + reporte: 250-500 USD/mes",
          "Agencia con estrategia, pauta incluida, producción propia (foto/video), 2-3 redes: 500-1.200 USD/mes",
          "Paquete premium con influencer management o campañas recurrentes: 1.200 USD/mes en adelante"
        ]
      },
      {
        "type": "p",
        "text": "Freelance barato suena atractivo pero casi siempre no incluye estrategia: publica por publicar, sin objetivo de negocio detrás. Negocio que vende servicio o producto con ticket alto necesita contenido que convierta, no solo que se vea bonito."
      },
      {
        "type": "h2",
        "text": "Qué factores suben el precio real"
      },
      {
        "type": "ul",
        "items": [
          "Número de redes activas: Instagram + TikTok + Facebook no es 3x el trabajo de una, pero sí sube 40-60% por formato distinto en cada plataforma",
          "Producción propia vs. contenido genérico: fotos/video grabado en tu local cuesta más que templates de Canva, pero convierte más",
          "Community management real (responder DMs, comentarios, atención al cliente) vs. solo publicar y desaparecer",
          "Pauta paga gestionada: manejar presupuesto de ads es trabajo aparte, normalmente 15-20% del presupuesto de pauta como fee",
          "Reportes con métricas de negocio (leads, ventas) vs. solo likes y alcance — esto último no sirve para decidir nada"
        ]
      },
      {
        "type": "h2",
        "text": "Errores comunes al contratar en Maracaibo"
      },
      {
        "type": "ul",
        "items": [
          "Contratar por precio sin ver portafolio real de resultados (no solo piezas bonitas, sino crecimiento o ventas)",
          "No pedir contrato con entregables claros: cuántas piezas, qué redes, qué incluye y qué no",
          "Pagar por 'viralidad' garantizada — nadie puede prometer eso de forma honesta",
          "Dejar pauta paga en manos de alguien sin experiencia comprobada en Meta/TikTok Ads — plata quemada sin retorno",
          "Cambiar de proveedor cada 2 meses: redes sociales necesitan consistencia mínima de 3-4 meses para mostrar resultado"
        ]
      },
      {
        "type": "h2",
        "text": "Cómo elegir según tamaño de tu negocio"
      },
      {
        "type": "p",
        "text": "Negocio chico o que recién arranca: freelance con diseño y copy decente alcanza, mientras exista calendario de contenido y no solo publicaciones sueltas. Negocio con ticket alto, varias sucursales o que depende de redes para generar leads (clínicas, inmobiliarias, restaurantes con delivery): agencia con estrategia y producción propia justifica el costo porque cada publicación trabaja para vender, no solo para existir."
      },
      {
        "type": "p",
        "text": "Pregunta clave antes de firmar cualquier contrato: ¿qué métrica de negocio van a reportar, además de likes? Si la respuesta es solo 'alcance e interacciones', falta la mitad del trabajo."
      },
      {
        "type": "p",
        "text": "Si quieres una cotización real para tu negocio en Maracaibo, con estrategia y producción propia incluida, escríbele a 1bite Studio y te armamos un plan a la medida."
      }
    ]
  },
    {
    "slug": "cuanto-cuesta-gestion-redes-sociales-agencia-maracaibo",
    "title": "¿Cuánto cuesta contratar una agencia de redes sociales en Maracaibo en 2026?",
    "metaTitle": "Agencia de redes sociales en Maracaibo: precios 2026",
    "description": "Cuánto cobra una agencia de redes sociales en Maracaibo en 2026: rangos de mercado, qué incluye cada nivel y qué negocios lo necesitan de verdad.",
    "date": "2026-12-14",
    "dateLabel": "14 de diciembre, 2026",
    "readingMin": 5,
    "body": [
      {
        "type": "p",
        "text": "Tienes negocio en Maracaibo, publicas de vez en cuando desde tu teléfono y los resultados no aparecen. Preguntas precio a una agencia y la respuesta te deja igual de perdido: 'depende'. Aquí van números reales del mercado venezolano y qué determina que pagues poco o bastante."
      },
      {
        "type": "h2",
        "text": "Rangos de precio en el mercado venezolano"
      },
      {
        "type": "p",
        "text": "El manejo de redes sociales en Venezuela se cobra casi siempre en dólares, mensual, por contrato mínimo de 1 a 3 meses. Para un negocio pequeño en Maracaibo (una sola marca, 1-2 plataformas, contenido básico tipo fotos + copy), el rango de mercado va de 150 a 400 USD/mes. Para un negocio mediano con producción de contenido más cuidada (reels editados, fotografía de producto, calendario estratégico, 3+ plataformas), el rango sube a 400-900 USD/mes. Agencias con servicio full (estrategia, pauta paga gestionada, community management diario, reportes de métricas) cobran de 900 a 2.000+ USD/mes. Fuera de esos rangos, sospecha: muy barato suele ser una sola persona sin estrategia, y muy caro sin resultados comprobables es sobreprecio de marca."
      },
      {
        "type": "h2",
        "text": "Qué determina el precio real"
      },
      {
        "type": "ul",
        "items": [
          "Cantidad de piezas por mes: no es lo mismo 8 publicaciones que 20 con reels incluidos.",
          "Producción propia vs. contenido genérico: fotos y video grabados en tu negocio cuestan más que plantillas.",
          "Número de plataformas: Instagram solo vs. Instagram + TikTok + Facebook cambia el presupuesto.",
          "Gestión de pauta paga: administrar presupuesto de ads es un servicio aparte, no viene incluido por defecto.",
          "Community management: responder mensajes y comentarios a diario suma horas, y horas se cobran.",
          "Reportes y estrategia: un informe mensual con métricas reales no es lo mismo que 'subimos fotos lindas'."
        ]
      },
      {
        "type": "h2",
        "text": "Errores comunes al contratar"
      },
      {
        "type": "p",
        "text": "El más caro: contratar por precio sin pedir ver resultados de clientes anteriores del mismo rubro. Una agencia que trabajó para un restaurante no necesariamente sabe vender una clínica o una ferretería. Segundo error: firmar sin definir qué significa 'resultados' — si no acuerdas si la meta es alcance, seguidores, mensajes o ventas, en tres meses discutes sobre algo que nunca se definió. Tercer error: pagar por volumen de publicaciones en vez de calidad. Veinte posts mediocres rinden menos que ocho bien pensados. Y el error que más duele: dejar que la agencia tenga control total de contraseñas y assets sin un acuerdo claro de propiedad del contenido generado."
      },
      {
        "type": "h2",
        "text": "Qué negocios en Maracaibo lo necesitan de verdad"
      },
      {
        "type": "p",
        "text": "Si tu negocio depende de que la gente te encuentre y confíe antes de comprar — restaurantes, clínicas, ferreterías, tiendas, servicios profesionales — redes sociales mal cuidadas cuestan clientes que ni te enteras que perdiste. No lo necesitas con urgencia si vendes solo B2B con ciclo de venta largo y relación directa, ahí el presupuesto rinde más en otro canal. Para todo lo demás, en un mercado como Maracaibo donde la decisión de compra pasa por Instagram o WhatsApp antes que por buscar en Google, es inversión, no gasto."
      },
      {
        "type": "h2",
        "text": "Qué preguntar antes de firmar"
      },
      {
        "type": "ul",
        "items": [
          "¿Cuántas piezas exactas entregan al mes y en qué formatos?",
          "¿Quién graba y edita el contenido: ustedes o yo debo producirlo?",
          "¿Incluye gestión de pauta paga o es servicio aparte?",
          "¿Qué reporte recibo y con qué frecuencia?",
          "¿Qué pasa con el contenido y las contraseñas si termino el contrato?"
        ]
      },
      {
        "type": "p",
        "text": "Si quieres que tus redes dejen de ser un gasto de tiempo sin rumbo y pasen a traerte clientes reales, escríbele a 1bite y te armamos una propuesta clara, con precios de verdad y sin letra pequeña."
      }
    ]
  },
  // __CRON_BLOG_INSERT__ — el cron de macgia (~/blog-1bite) inserta posts nuevos
  // encima de esta línea. No borrar ni mover este marcador.
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}
