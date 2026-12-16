import type { HomeCopy } from '../home/copy';
import type { SiteCopy } from './en';
import type { TranslationExtra } from './extras';

export const home: HomeCopy = {
  hero: {
    tag: 'Channel manager + recepción',
    s1: '¿Reservas desde',
    s2: 'más de 300 canales?',
    s3: 'Un solo calendario',
    s4: 'los mantiene sincronizados.',
    sub: 'Zleeper conecta su alojamiento con Booking.com, Agoda, Airbnb, Expedia, Traveloka y cientos más. Entra una reserva en un canal y todos los demás se actualizan en segundos.',
    trial: 'Empezar gratis',
    demo: 'Ver una demo en vivo',
    noCard: 'Sin tarjeta de crédito · Listo en menos de 10 minutos',
    hubTitle: 'Calendario Zleeper',
    live: 'En vivo',
    newRes: 'Nueva reserva',
    synced: 'Disponibilidad enviada a {n} canales',
    tapHint: 'Toque cualquier canal para enviar una reserva de prueba',
    rooms: ['Deluxe', 'Superior', 'Familiar', 'Villa'],
    nights: '{n} noches',
    night: '1 noche',
    oneLess: '−1 habitación',
    ok: 'sincronizado',
    proof: ['Más de 2.500 alojamientos', '4,9/5 en Capterra y G2', 'Configuración y migración gratis'],
  },
  ticker: 'Conectado con',
  features: {
    k1: 'Las tareas de recepción,',
    k2: 'resueltas.',
    sub: 'Tarifas, reservas, ventas directas e informes en un solo lugar. Pruébelos aquí mismo.',
    rate: {
      tag: 'Gestor de tarifas',
      title: 'Cambie la tarifa una sola vez',
      desc: 'Fije su tarifa base y Zleeper envía el precio correcto a cada canal, con el margen que usted elija para cada uno.',
      base: 'Tarifa base',
      direct: 'Su web',
      tonight: 'por noche',
    },
    cal: {
      tag: 'Recepción',
      title: 'Todas las reservas, un calendario',
      desc: 'Clientes sin reserva, de OTA y directos, todos a la vista. Haga clic en una noche libre para añadir uno sin reserva, o en un cliente para hacer el check-in.',
      walkIn: 'Sin reserva',
      inHouse: 'Alojado',
      arriving: 'Llega hoy',
      days: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'],
    },
    direct: {
      tag: 'Motor de reservas',
      title: 'Quédese con la comisión',
      desc: 'Los clientes que reservan en su propia web le pagan directamente a usted. Sin dar un 15–20% a una OTA.',
      nights: 'Noches',
      rate: 'Precio por noche',
      viaOta: 'Por una OTA (18%)',
      viaDirect: 'En su web',
      keep: 'Usted se queda {x} más',
    },
    reports: {
      tag: 'Informes',
      title: 'Sepa qué canal le rinde más',
      desc: 'Ingresos, noches vendidas y tarifa media de cada canal, actualizados al momento.',
      tabs: ['Ingresos', 'Noches', 'Tarifa media'],
    },
  },
  night: {
    k1: 'Zleeper cubre',
    k2: 'el turno de noche.',
    sub: 'Las reservas no paran a las 6 de la tarde. Mientras usted duerme, Zleeper las acepta, cierra la habitación en los demás canales y tiene lista la lista de huéspedes antes del desayuno.',
    drag: 'Deslice para recorrer la noche',
    events: [
      { t: '22:40', ch: 'Agoda', text: 'Reserva · Deluxe, 2 noches', kind: 'new' },
      { t: '23:58', ch: 'Booking.com', text: 'Cancelación · habitación reabierta en 9 canales', kind: 'cancel' },
      { t: '01:17', ch: 'Airbnb', text: 'Reserva · Villa, 4 noches', kind: 'new' },
      { t: '02:46', ch: 'Expedia', text: 'Cambio de fecha · pasa al viernes', kind: 'change' },
      { t: '04:05', ch: 'Traveloka', text: 'Reserva · Superior, 1 noche', kind: 'new' },
      { t: '06:30', ch: 'Zleeper', text: 'Informe matutino enviado · 3 llegadas, 2 salidas', kind: 'report' },
    ],
    asleep: 'Usted: durmiendo',
    awake: 'Usted: buenos días ☀️',
    stats: ['0 reservas dobles', '9 canales actualizados', '0 extranets abiertas'],
  },
  metro: {
    k1: 'Más de 300 canales,',
    k2: 'una sola conexión.',
    sub: 'OTA, mayoristas, metabuscadores y GDS, todos en la misma línea. Conecte una vez y Zleeper mantiene cada uno al día.',
    lines: {
      ota: 'OTA',
      vr: 'Alquiler vacacional',
      whole: 'Mayoristas y bedbanks',
      meta: 'Metabuscadores',
      gds: 'GDS y empresas',
    },
    all: 'Todas las líneas',
    searchTitle: '¿Su canal ya está conectado?',
    searchPh: 'Escriba un canal, p. ej. Traveloka',
    found: 'Conectado',
    notFound: '¿Todavía no está en la lista? Añadimos conexiones nuevas cada mes. Díganos cuál necesita.',
    ask: 'Preguntar por un canal',
    browse: 'Ver todos los canales',
    hide: 'Ocultar la lista',
    hub: 'Zleeper',
  },
  zleepi: {
    "hi": "¡Hola! Soy Zleepi 👋",
    "tag": "Asistente de IA",
    "k1": "Conozca a Zleepi,",
    "k2": "su asistente de IA.",
    "sub": "Zleepi está dentro de Zleeper CRS. Pregunte con sus palabras y en su idioma: le enseña cómo hacerlo, lo hace por usted y encuentra formas de llenar más habitaciones. Siempre le consulta antes de cambiar nada.",
    "modes": [
      {
        "title": "Enséñame cómo",
        "text": "Respuestas claras sobre cualquier pantalla, de planes de tarifa al mapeo de habitaciones."
      },
      {
        "title": "Hazlo por mí",
        "text": "Fija precios especiales, detiene ventas, bloquea habitaciones y configura habitaciones y tarifas desde el chat."
      },
      {
        "title": "Dame ideas",
        "text": "Detecta las noches flojas que vienen y sugiere cómo llenarlas."
      }
    ],
    "langs": "Habla 10 idiomas",
    "chat": {
      "status": "En línea",
      "you1": "Pon un precio especial para Nochebuena en la habitación Deluxe",
      "z1": "Este es el cambio. ¿Lo guardo?",
      "cardTitle": "Tarifa personalizada",
      "cardPlan": "Deluxe · Solo alojamiento · 24 dic",
      "cardNote": "por noche",
      "from": "$85",
      "to": "$110",
      "confirm": "Guardar",
      "saved": "Guardado. Ya está en sus canales conectados.",
      "you2": "¿Quién llega mañana?",
      "z2": "Mañana llegan 3: Sari (Deluxe, 2 noches), Tom & Emma (Villa, 4 noches), Kenji (Superior, 1 noche)."
    },
    "auto": {
      "badge": "Zleepi Autopilot",
      "title": "Deje que Zleepi gestione su alojamiento mientras usted atiende a sus huéspedes.",
      "text": "Active el trabajo que quiere delegar en Zleepi. Trabaja día y noche dentro de los límites que usted fija y le muestra cada paso que da.",
      "live": "Activo",
      "soon": "Próximamente",
      "sp": {
        "name": "Precios inteligentes",
        "text": "Sube y baja sus tarifas según la demanda, el ritmo de reservas, la ocupación y el mercado, para sacar el máximo de cada noche."
      },
      "limits": {
        "bottom": "Mínimo",
        "base": "Base",
        "max": "Máximo"
      },
      "safe": [
        "Nunca por debajo de su precio mínimo ni por encima del máximo",
        "Revisa tres veces al día y cada vez que entra una reserva",
        "No toca los precios que usted fija a mano ni los cierres de venta",
        "Páuselo o apáguelo cuando quiera"
      ],
      "nextTitle": "Lo próximo en Autopilot",
      "next": [
        {
          "name": "Comunicación con huéspedes",
          "text": "Responde mensajes y envía los datos del check-in."
        },
        {
          "name": "Agente de ventas adicionales",
          "text": "Ofrece mejoras de habitación, check-in temprano y check-out tardío."
        },
        {
          "name": "Recuperación de cancelaciones",
          "text": "Revende rápido las noches canceladas, al precio adecuado."
        },
        {
          "name": "Optimización de canales",
          "text": "Coloca sus habitaciones donde más ganan tras la comisión."
        }
      ]
    },
    "cta": "Pruebe Zleepi gratis"
  },
  audience: {
    k1: '¿Para quién',
    k2: 'es Zleeper?',
    sub: 'El mismo sistema, configurado según cómo funciona su alojamiento.',
    items: [
      {
        title: 'Hoteles',
        desc: 'Tipos de habitación, planes de tarifas y calendario de recepción para 10 a 500 habitaciones.',
        perks: ['Tarifas de grupo y empresa', 'Estado de limpieza', 'Informes de auditoría nocturna'],
      },
      {
        title: 'Hostales y B&B',
        desc: 'Gestione todos los canales desde el móvil, sin necesidad de un técnico.',
        perks: ['Listo en 10 minutos', 'Vista diaria sencilla', 'Datos del huésped listos para WhatsApp'],
      },
      {
        title: 'Villas y alquiler vacacional',
        desc: 'Airbnb, Vrbo y OTA sincronizados, tenga una unidad o cincuenta.',
        perks: ['Precio por unidad', 'Estancia mínima', 'Informes para propietarios'],
      },
      {
        title: 'Grupos hoteleros',
        desc: 'Todos sus alojamientos en un solo acceso, con informes de todo el grupo.',
        perks: ['Vista multipropiedad', 'Roles de usuario', 'Informes de todo el grupo'],
      },
    ],
    cta: 'Empezar gratis',
  },
};

export const site: SiteCopy = {
  header: {
    blog: 'Blog y guías',
    language: 'Idioma',
    menu: 'Abrir menú',
    guides: '{n} guías',
  },
  lang: {
    title: 'Elija idioma',
    detected: 'Detectado:',
  },
  pricing: {
    perRoom: 'hab.',
    perUnit: 'unidad',
    unitOne: '{n} habitación / unidad',
    unitMany: '{n} habitaciones / unidades',
  },
  blog: {
    badge: 'Guías de hotelería y distribución',
    lead: 'Domine la gestión',
    pop: 'de canales y el PMS',
    sub: 'Guías completas, comparativas de tecnología, métodos de trabajo y estrategias de ingresos para hoteleros de Australia, el Sudeste Asiático y todo el mundo.',
    all: 'Ver todas las guías ({n})',
    read: 'Leer guía',
    minRead: '{n} min de lectura',
    articles: [
      {
        label: '★ Guía más reciente',
        title: '¿Dónde publicar? Regístrese en las 5 OTA principales del Sudeste Asiático y Australia',
        desc: 'Enlaces de registro directos, datos de cuota de mercado y consejos de automatización para Booking.com, Agoda, Airbnb, Traveloka y Tiket.com.',
        chip: 'Guía de las 5 OTA',
      },
      {
        label: 'Tecnología',
        title: 'Channel manager vs PMS: ¿en qué se diferencian?',
        desc: 'El PMS gestiona el día a día interno; el channel manager, la venta hacia fuera. Vea cómo Zleeper une los dos.',
        chip: 'PMS + Channel Manager',
      },
      {
        label: 'Estrategia',
        title: 'Ventajas de usar un channel manager',
        desc: 'Las 16 ventajas clave: menos overbooking, más de 60 horas ahorradas al mes, más de 300 OTA y más ingresos.',
        chip: '16 ventajas clave',
      },
      {
        label: 'Cómo funciona',
        title: '¿Cómo funciona un channel manager hotelero?',
        desc: 'Paso a paso: cómo conecta el PMS con las OTA, une el inventario y evita reservas dobles.',
        chip: 'Sincronización bidireccional',
      },
      {
        label: 'Conceptos básicos',
        title: '¿Qué es un channel manager hotelero?',
        desc: 'Entienda la diferencia entre PMS, channel manager y motor de reservas, cómo funciona la sincronización y qué revisar antes de elegir.',
        chip: 'PMS vs CM vs Motor',
      },
    ],
  },
  demo: {
    tag: '👋 Demo de 30 minutos',
    types: ['Hotel boutique', 'Alquiler vacacional', 'B&B / Hostal', 'Hotel grande'],
    openEmail: 'Abrir el correo',
    another: 'Enviar otra solicitud',
    phName: 'María García',
    phEmail: 'p. ej. maria@hotel.com',
    phLocation: 'p. ej. Barcelona, España',
    error: 'No pudimos enviar su solicitud. Inténtelo de nuevo o escriba a sales@zleeperglobal.com.',
    errorTooMany: 'Demasiadas solicitudes. Inténtelo de nuevo en unos minutos.',
  },
  footer: {
    connectivities: 'Conexiones con OTA y canales',
    modules: ['Channel manager', 'Recepción (PMS)', 'Análisis del negocio', 'Motor de reservas'],
    blogHub: 'Blog y guías ({n} guías)',
    privacy: 'Política de privacidad',
    articles: [
      '★ Regístrese en las 5 OTA principales (SE Asiático y Australia)',
      'Channel manager vs PMS',
      'Ventajas del channel manager',
      'Cómo funciona un channel manager',
      '¿Qué es un channel manager?',
      '10 razones para elegir Zleeper',
    ],
  },
  join: {
    back: 'Volver al inicio',
    h1a: 'Cree su cuenta',
    h1b: 'Gratis para empezar',
    intro: 'Su channel manager y su recepción en un solo lugar. Regístrese con su correo en menos de un minuto.',
    connecting: 'Conectando canal: {x}',
    perks: ['Gratis para empezar', 'Listo en menos de un minuto', 'Ayuda gratuita para configurar su propiedad'],
    koala: '¡Hola! Le ayudo a empezar. Solo toma un minuto.',
    steps: ['Datos', 'Verificar', 'Contraseña'],
    emailTitle: 'Cree su cuenta gratis',
    emailSub: 'Cuéntenos un poco sobre usted. Su correo será su usuario de Zleeper.',
    firstName: 'Nombre',
    lastName: 'Apellido',
    optional: 'opcional',
    phFirst: 'p. ej. María',
    phLast: 'p. ej. García',
    phone: 'Teléfono',
    phPhone: '612 34 56 78',
    searchCountry: 'Buscar país o prefijo',
    noCountry: 'No se encontró ningún país',
    countryLabel: 'Prefijo del país',
    emailLabel: 'Correo electrónico',
    phEmail: 'p. ej. manager@yourhotel.com',
    sendCode: 'Enviar código de verificación',
    sending: 'Enviando código...',
    codeTitle: 'Revise su correo',
    codeSub: 'Enviamos un código de 6 dígitos a {e}.',
    codeLabel: 'Código de verificación',
    verify: 'Verificar correo',
    verifying: 'Comprobando...',
    resend: 'Reenviar código',
    resendIn: 'Reenviar código en {s} s',
    changeEmail: 'Usar otro correo',
    codeSpam: '¿No lo encuentra? Revise la carpeta de spam.',
    pwTitle: 'Cree su contraseña',
    pwSub: 'Correo verificado: {e}',
    password: 'Contraseña',
    password2: 'Repita la contraseña',
    phPassword: 'Cree una contraseña',
    phPassword2: 'Vuelva a escribir su contraseña',
    passwordHint: 'Al menos 8 caracteres, con letras y números.',
    show: 'Mostrar',
    hide: 'Ocultar',
    match: 'Coinciden',
    mismatch: 'No coinciden',
    create: 'Crear mi cuenta gratis',
    creating: 'Creando su cuenta...',
    footer: 'Gratis para empezar · Su contraseña está cifrada',
    doneTag: 'Cuenta creada 🎉',
    doneTitle: '¡Todo listo!',
    doneTitleName: '¡Todo listo, {n}!',
    doneBody: 'Inicie sesión en Zleeper CRS con {e} y la contraseña que acaba de crear. También le enviamos los detalles por correo.',
    login: 'Iniciar sesión en Zleeper CRS',
    backHome: 'Volver al inicio',
    errors: {
      firstName: 'Introduzca su nombre.',
      phone: 'Introduzca un número de teléfono válido.',
      email: 'Introduzca un correo electrónico válido.',
      codeInvalid: 'El código no es correcto. Revíselo e inténtelo de nuevo.',
      codeExpired: 'Este código ha caducado. Solicite uno nuevo.',
      wait: 'Espere un momento antes de pedir otro código.',
      tooMany: 'Demasiados intentos. Inténtelo de nuevo en unos minutos.',
      unavailable: 'Algo ha fallado. Inténtelo de nuevo en un momento.',
      send: 'No pudimos enviar el código. Revise el correo e inténtelo de nuevo.',
      password: 'Cree una contraseña de 8 a 72 caracteres, con letras y números.',
      passwordMatch: 'Las dos contraseñas no coinciden.',
      exists: 'Este correo ya tiene una cuenta. Inicie sesión en crs.zleeperglobal.com.',
      session: 'Su sesión ha caducado. Empiece de nuevo.',
      create: 'No pudimos crear su cuenta. Inténtelo de nuevo o escriba a sales@zleeperglobal.com.',
    },
  },
  // Only the per-month suffix is still used (Pricing section).
  signup: {
    mo: '/mes',
  },
};

export const extra: TranslationExtra = {
  pricing: {
    hotelCardBadge: 'Hoteles, moteles y hostales',
    vrCardBadge: 'Villas y alquiler vacacional',
    perRoomMo: '/ mes por 1–3 hab.',
    perUnitMo: '/ mes por 1–2 unidades',
    hotelMinMax: '+$5/mes por cada habitación extra',
    vrMin: '+$6/mes por cada unidad extra',
    estSavings: 'Ahorro mensual estimado',
    coreFeaturesHeader: 'Todo incluido, sin extras:',
    coreFeatures: [
      { title: 'Todos los canales, un calendario', desc: 'Booking.com, Agoda, Airbnb, Traveloka y más de 300, sincronizados en ambos sentidos' },
      { title: 'Sin reservas duplicadas', desc: 'Una reserva en un canal cierra la habitación en todos los demás' },
      { title: 'Recepción fácil', desc: 'Clientes sin reserva, check-in, check-out y bloqueos en un calendario' },
      { title: 'Su propio Booking engine', desc: 'Reservas directas en su web, con 0% de comisión' },
      { title: 'Vea su beneficio', desc: 'Ingresos por canal, gastos y beneficio mensual' },
      { title: 'Asistente de IA Zleepi', desc: 'Pregunte en su idioma: fija precios, bloquea habitaciones y da ideas. Cuota diaria incluida' },
      { title: 'Precios inteligentes con Autopilot', desc: 'Tarifas que siguen la demanda, siempre dentro de sus límites' },
      { title: 'Ayuda gratis con la configuración, usuarios ilimitados', desc: 'Lo configuramos con usted. Todo su equipo, sin permanencia' },
    ],
  },
  faq: {
    items: [
      { question: '¿Cuánto se tarda en empezar?', answer: 'La mayoría de los alojamientos funcionan en menos de 24 horas. Nuestro equipo hace el trabajo pesado e importa sus reservas actuales de otros sistemas sin coste extra.' },
      { question: '¿Qué tan rápida es la sincronización de canales?', answer: 'Usamos conexiones XML/API bidireccionales muy rápidas. Cuando entra una reserva en Booking.com, todos los demás canales se actualizan en menos de 30 segundos, así que las reservas dobles prácticamente desaparecen.' },
      { question: '¿Puedo usar mi propia pasarela de pago?', answer: '¡Sí! Zleeper funciona con Stripe, PayPal y más de 20 pasarelas de pago. Usted mantiene el control total de su dinero y de cuándo lo cobra.' },
      { question: '¿Qué soporte ofrecen?', answer: 'Todos los planes incluyen chat en vivo y soporte por correo 24/7. Los alojamientos más grandes cuentan además con un gestor de cuenta y soporte telefónico prioritario.' },
      { question: '¿Hay que firmar un contrato largo?', answer: 'No. Zleeper es una suscripción mes a mes. Puede cancelar o cambiar de plan cuando quiera, sin penalización.' },
      { question: '¿Cobran comisión por reserva?', answer: 'Nunca. Usted paga una suscripción mensual por habitación o unidad y se queda con el 100% de sus ingresos por reservas.' },
    ],
  },
  caseStudies: {
    unitsLabel: 'unidades',
    items: [
      { type: 'Resort boutique', location: 'Bali, Indonesia', statLabel: 'Más ingresos por reservas directas', quote: 'Pasarnos a Zleeper le ahorró a nuestra recepción más de 15 horas cada semana y duplicó nuestras reservas directas.', role: 'Director general', before: 'Un PMS de escritorio antiguo, 3 extranets gestionadas a mano y overbooking frecuente en temporada alta.', after: 'Un solo calendario en Zleeper, sincronización automática con 12 OTA y motor de reservas directas integrado.' },
      { type: 'Colección de alquiler vacacional', location: 'Zermatt, Suiza', statLabel: 'Overbookings en 18 meses', quote: 'La sincronización es a prueba de todo. Airbnb, Vrbo y Booking.com van perfectamente sincronizados, sin retrasos.', role: 'Directora de operaciones', before: 'Reservas gestionadas en hojas de cálculo y 45 minutos de retraso que provocaban reservas dobles.', after: 'Actualizaciones en menos de 30 segundos en todos los canales, mensajes automáticos a huéspedes y turnos de limpieza organizados.' },
      { type: 'Hotel boutique urbano', location: 'Barcelona, España', statLabel: 'Aumento del RevPAR', quote: 'Solo con las reglas de precios automáticas, Zleeper se pagó 10 veces en el primer trimestre.', role: 'Responsable de ingresos', before: 'Tarifas fijas y precios cambiados a mano una vez por semana.', after: 'Precios que se ajustan solos según la ocupación y cambios inmediatos en las OTA según la demanda.' },
    ],
  },
  testimonials: {
    reviews: [
      { quote: '"Zleeper cambió nuestro negocio. El channel manager es muy fiable y nuestros ingresos directos han subido muchísimo."', tag: '+35% ingresos directos • Director de hotel' },
      { quote: '"Como dueño de un B&B, necesitaba algo sencillo pero potente. Zleeper es las dos cosas. Las tarifas automáticas me ahorran horas cada semana."', tag: '12 h ahorradas/semana • Dueño de B&B' },
      { quote: '"Sincronizar más de 10 propiedades en Airbnb y VRBO era una pesadilla. Zleeper lo resolvió en un día. Ahora todo está en un solo sitio."', tag: 'Cero overbookings • Anfitriona vacacional' },
    ],
  },
};
