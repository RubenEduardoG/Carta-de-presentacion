// Contenido de la landing. Todo el texto comercial vive acá para editarlo sin tocar componentes.

export const PROJECT_TYPES = ['Landing Page', 'Web institucional', 'App para tu negocio', 'E-commerce', 'Automatización', 'Web + automatizaciones', 'Otro'];

export const SERVICES = [
  { number: '01', name: 'Landing pages', detail: 'Páginas enfocadas en presentar una oferta y generar consultas o registros.', type: 'Landing Page', glyph: '↗' },
  { number: '02', name: 'Sitios web', detail: 'Webs profesionales, responsive y adaptadas a la identidad de cada negocio.', type: 'Web institucional', glyph: '⌘' },
  { number: '03', name: 'Apps para negocios', detail: 'Apps que se instalan en el celular para turnos, reservas, torneos o pedidos, publicadas en Google Play.', type: 'App para tu negocio', glyph: '◇' },
  { number: '04', name: 'Automatizaciones', detail: 'Integraciones, formularios, seguimiento de contactos y procesos automatizados.', type: 'Automatización', glyph: '∞' },
];

export const PROCESS = [
  { n: '01', title: 'Entendemos tu proyecto', text: 'Conversamos sobre el negocio, sus objetivos y lo que necesita la web.' },
  { n: '02', title: 'Diseñamos la solución', text: 'Definimos estructura, contenido, diseño y funcionalidades.' },
  { n: '03', title: 'Desarrollamos', text: 'Construyo la web y comparto avances durante el proceso.' },
  { n: '04', title: 'Revisamos y publicamos', text: 'Probamos la experiencia, realizamos ajustes acordados y preparamos la publicación.' },
];

export const REASONS = [
  { title: 'Desarrollo personalizado', text: 'Cada web se construye a medida del negocio, no desde una plantilla genérica.' },
  { title: 'Comunicación directa', text: 'Hablás conmigo durante todo el proyecto, sin intermediarios.' },
  { title: 'Diseño responsive', text: 'Pensado para verse y funcionar bien en celular, tablet y escritorio.' },
  { title: 'Atención al rendimiento', text: 'Priorizo que la web cargue rápido y se sienta fluida.' },
  { title: 'Herramientas integradas', text: 'Formularios, WhatsApp, agendas y otras funciones conectadas a tu web.' },
  { title: 'Enfoque en tu negocio', text: 'Cada decisión de diseño y desarrollo parte de lo que querés lograr.' },
];

export const CATEGORIES = [
  { id: 'all', label: 'Todos' },
  { id: 'negocios', label: 'Negocios y servicios' },
  { id: 'landings', label: 'Landing pages y embudos' },
  { id: 'apps', label: 'Apps' },
];

/**
 * PROYECTOS. Cada proyecto acepta:
 *   category: 'negocios' | 'landings' | 'apps'
 *   name, business (tipo de negocio), problem (qué buscaba resolver), built (qué desarrollé)
 *   tech: ['React', ...]
 *   image: '/projects/nombre.webp' → captura o poster del video (archivos en /public/projects/)
 *   imageAlt: texto alternativo (describí lo que realmente muestra la imagen)
 *   fit: 'contain' para logos o imágenes que no deben recortarse (opcional)
 *   video: '/projects/nombre.mp4' → grabación de pantalla corta (opcional; se carga solo al reproducir)
 *   url / repo: enlaces al sitio en vivo y al código (opcionales)
 *   placeholder: true → marca un proyecto de relleno (quitar al cargar uno real)
 * No agregar métricas ni resultados que no estén comprobados (los testimonios aprobados van en TESTIMONIALS).
 */
export const PROJECTS = [
  {
    id: 'k-len', category: 'apps',
    name: 'K-len',
    business: 'Plataforma de turnos online para barberías, estética, masajes y consultorios',
    problem: 'Dejar de coordinar turnos por mensajes: que cada cliente reserve solo desde la página del negocio y que el dueño maneje agenda, equipo y cobros en un solo lugar.',
    built: 'Página, enlace y QR propios por negocio, reserva en 4 pasos sin crear cuenta y enlace privado para mover o cancelar el turno. Panel del dueño con agenda por profesional, lista de espera automática, confirmaciones por WhatsApp, avisos push y reportes de ingresos, más un panel para administrar la plataforma y los abonos. Supabase con PostgreSQL, Row Level Security por negocio y una regla que impide turnos superpuestos, con 142 pruebas de base de datos y 52 con Playwright.',
    tech: ['Supabase', 'PostgreSQL', 'JavaScript', 'PWA', 'Cloudflare Pages', 'Playwright'],
    image: '/projects/k-len.webp', imageAlt: 'Tres pantallas de K-len en el celular: la página de una barbería, la elección de día y horario, y la agenda del negocio',
    url: 'https://k-len.pages.dev', repo: 'https://github.com/RubenEduardoG/turnos-peluqueria',
  },
  {
    id: 'canchita', category: 'apps',
    name: 'Canchita',
    business: 'App para torneos de fútbol amateur · en producción con La Esquina Torneo Femenino',
    problem: 'Los torneos amateur se organizan por WhatsApp: la tabla circula como foto, los resultados se pierden y el organizador arma las planillas a mano cada fecha.',
    built: 'App web y Android donde el organizador carga equipos y resultados, y el fixture, la tabla, los playoffs, las estadísticas y el perfil de cada jugadora se actualizan solos. Importación de planteles desde Excel, CSV o WhatsApp, planillas de partido para imprimir e inscripciones online. Multi-torneo sobre PostgreSQL (Supabase) con seguridad por fila y el DNI protegido, probado con Playwright.',
    tech: ['JavaScript', 'PostgreSQL', 'Supabase', 'Cloudflare Pages', 'PWA', 'Playwright'],
    image: '/projects/canchita.webp', imageAlt: 'Portada de Canchita con el logo y el buscador de torneos',
    url: 'https://canchitatorneos.com.ar',
  },
  {
    id: 'invierte-merida', category: 'landings',
    name: 'Invierte Mérida',
    business: 'Asesora de inversión inmobiliaria en preventa (Mérida, México)',
    problem: 'Convertir el tráfico de Meta Ads en citas por videollamada, con seguimiento automático de cada lead y sin perder los contactos que ya tenía en otra plataforma.',
    built: 'Landing con video de ventas, encuesta de calificación y agenda con Google Meet en GoHighLevel. Medición con Google Tag Manager y Pixel de Meta, WhatsApp Business API con 13 plantillas aprobadas por Meta, 5 automatizaciones de seguimiento, migración de 370 contactos al CRM y un panel de seguimiento en Dashboards de GoHighLevel para que el equipo consulte sus métricas sin ayuda técnica.',
    tech: ['GoHighLevel', 'WhatsApp Business API', 'Meta Ads', 'Google Tag Manager'],
    image: '/projects/invierte-merida.webp', imageAlt: 'Captura de la landing Invierte en el norte de Mérida, de BOSCO Departamentos, con el video de ventas',
    url: 'https://inviertemerida.com/',
  },
  {
    id: 'bosco-departamentos', category: 'landings',
    name: 'BOSCO Departamentos',
    business: 'Asesora de inversión inmobiliaria en preventa (Mérida, México)',
    problem: 'Convertir el tráfico de anuncios en sesiones agendadas con inversores calificados y hacer el seguimiento sin mensajes manuales.',
    built: 'Embudo en GoHighLevel con video de ventas, cuestionario de calificación, agenda con Google Calendar y Meet, pipeline de 6 etapas y WhatsApp Business API en coexistencia con 15 plantillas y 5 automatizaciones.',
    tech: ['GoHighLevel', 'WhatsApp Business API', 'HTML', 'CSS', 'JavaScript'],
    image: '/projects/bosco-departamentos.webp', imageAlt: 'Captura de la landing de Marisol Caro para BOSCO Departamentos con el video de ventas',
    url: 'https://marisolcaro.eslivin.com/bosco',
  },
  {
    id: 'bnb390', category: 'landings',
    name: 'BNB390',
    business: 'Programa de mentoría para propietarios y gestores de Airbnb',
    problem: 'Captar prospectos y dejar reservar la llamada solo a quienes encajan con el programa.',
    built: 'Landing con video de ventas, testimonios y formulario de calificación de 7 pasos validado también en el servidor. Backend con Vercel Functions preparado para GoHighLevel, API protegida y tests.',
    tech: ['React', 'Vite', 'Node.js', 'Vercel Functions'],
    image: '/projects/bnb390.webp', imageAlt: 'Captura de la landing de BNB390 con el título principal',
    url: 'https://landing-1-silk.vercel.app', repo: 'https://github.com/RubenEduardoG/Landing-1',
  },
  {
    id: 'ferreteria-vimas', category: 'negocios',
    name: 'Ferretería Vimas',
    business: 'Demo de tienda online para una ferretería industrial · proyecto propio (negocio ficticio)',
    problem: 'Mostrar cómo una ferretería de barrio o industrial puede tener su catálogo online, recibir consultas por WhatsApp y vender a empresas, sin depender de un sistema cerrado.',
    built: 'Tema de bloques para WordPress hecho a medida y tienda WooCommerce con catálogo por categorías, buscador de productos, botón de consulta por WhatsApp en cada producto, sección para empresas y textos en español. Demo funcional que se puede recorrer en el navegador gracias a WordPress Playground, con el código público en GitHub. Desarrollado con Claude Code.',
    tech: ['WordPress', 'WooCommerce', 'PHP', 'CSS', 'Claude Code'],
    image: '/projects/ferreteria-vimas.webp', imageAlt: 'Portada de la demo Ferretería Vimas con el título Todo lo que tu planta necesita, en un solo mostrador',
    url: 'https://ferreteria-vimas.vercel.app', repo: 'https://github.com/RubenEduardoG/ferreteria-vimas-wordpress',
  },
  {
    id: 'lo-de-martita', category: 'negocios',
    name: 'Lo de Martita',
    business: 'Rotisería con delivery y take away',
    problem: 'Que los clientes vean los productos por categoría, armen su pedido y se contacten fácil con el comercio.',
    built: 'Aplicación web con productos organizados por categorías, armado de pedidos y contacto directo con el comercio.',
    tech: [],
    image: '/projects/lo-de-martita.webp', imageAlt: 'Captura del sitio de Lo de Martita con el menú por categorías',
    url: 'https://rotiseria-lo-de-martita.vercel.app/',
  },
  {
    id: 'lisi-carpinteria', category: 'negocios',
    name: 'Lisi Carpintería',
    business: 'Carpintería artesanal y restauración de muebles',
    problem: 'Mostrar el trabajo del negocio y facilitar que los clientes pidan cotizaciones.',
    built: 'Landing con galería interactiva de transformación de muebles, imágenes en alta resolución con lightbox y formulario directo para cotizaciones.',
    tech: ['React', 'Vite'],
    image: '/projects/lisi-carpinteria.webp', imageAlt: 'Captura de la landing de Lisi Carpintería',
    url: 'https://lisi-carpinteria.vercel.app/', repo: 'https://github.com/RubenEduardoG/lisi-carpinteria',
  },
  {
    id: 'coconutbliss', category: 'negocios',
    name: 'Coconutbliss',
    business: 'Tienda de productos naturales',
    problem: 'Presentar la marca con una imagen limpia y una navegación clara.',
    built: 'Sitio visual con diseño minimalista y estética orientada a la marca.',
    tech: ['HTML', 'CSS'],
    image: '/projects/coconutbliss.webp', imageAlt: 'Logo de Coconutbliss Natural Soap', fit: 'contain',
    url: 'https://coconutblis.vercel.app/', repo: 'https://github.com/RubenEduardoG/coconup',
  },
  {
    id: 've-english-teacher', category: 'landings',
    name: 'VE English Teacher',
    business: 'Profesora de inglés',
    problem: 'Captar alumnos y facilitar la consulta de modalidades y niveles.',
    built: 'Landing enfocada en captación, con agendamiento de entrevistas sin cargo y formulario de contacto.',
    tech: ['React', 'Tailwind CSS', 'Formspree'],
    image: '/projects/ve-english-teacher.webp', imageAlt: 'Captura de la landing de VE English Teacher',
    url: 'https://victeacherve.vercel.app/', repo: 'https://github.com/RubenEduardoG/proyecto-idiomas-clases',
  },
  {
    id: 'dyd-plegados', category: 'negocios',
    name: 'DyD Plegados',
    business: 'Metalúrgica de José León Suárez, Buenos Aires',
    problem: 'Mostrar sus servicios de corte, plegado, cilindrado y punzonado de chapas, y recibir pedidos de presupuesto de particulares y empresas.',
    built: 'Sitio institucional con secciones de empresa, servicios, trabajos a medida y galería de trabajos, con pedido de presupuesto directo por WhatsApp.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    image: '/projects/dyd-plegados.webp', imageAlt: 'Captura de la portada del sitio de DyD Plegados con una pieza metálica a medida',
    url: 'https://dydplegados.vercel.app/',
  },
];

// TESTIMONIOS. Textos aprobados por cada cliente para publicarse con su nombre y el de su negocio.
// Solo agregar testimonios que el cliente haya aprobado. Los contactos se pasan a pedido, no se publican.
export const TESTIMONIALS = [
  {
    quote: 'Rubén nos armó la web completa de BOSCO Departamentos en GoHighLevel, con las automatizaciones de WhatsApp y seguimiento, conectada a Meta. Cuando GoHighLevel tuvo algún problema, él se encargó de gestionarlo con soporte hasta que quedó resuelto, sin que nosotros tuviéramos que ocuparnos. Además nos dejó un panel de control para ver todo en un solo lugar y un PDF explicando cómo usarlo. Muy responsable y siempre atento. Lo recomiendo.',
    name: 'Gabriel', business: 'BOSCO Departamentos', place: 'México',
  },
  {
    quote: 'Trabajamos con Rubén en BOSCO Agencia y nos armó todo: la página, las automatizaciones en GoHighLevel y la conexión con Meta para que las consultas entren directo al CRM. Lo que más valoro es que no nos dejó solos: cada vez que hubo un error de la plataforma, lo gestionó con el soporte de GoHighLevel hasta solucionarlo. Nos entregó un dashboard completo para manejarlo nosotros y un manual en PDF. Muy recomendable.',
    name: 'Daniel', business: 'BOSCO Agencia', place: 'México',
  },
  {
    quote: 'Rubén construyó la web de bnb390 entera en GoHighLevel, con el embudo de ventas, el CRM, las automatizaciones y la conexión con Meta, y la tuvo lista en menos de una semana. Si aparecía algún error de la plataforma, él mismo lo resolvía con el soporte de GoHighLevel. Nos dejó un panel de control para seguir los resultados y un PDF con instrucciones claras para usarlo. Rápido, prolijo y comprometido.',
    name: 'Aaron', business: 'bnb390', place: 'España',
  },
];

// Tecnologías con las que trabajo (íconos en /public/icons).
export const STACK = [
  { name: 'HTML', icon: '/icons/html.svg' },
  { name: 'CSS', icon: '/icons/css.svg' },
  { name: 'JavaScript', icon: '/icons/javascript.svg' },
  { name: 'TypeScript', icon: '/icons/typescript.svg' },
  { name: 'React', icon: '/icons/react.svg' },
  { name: 'Vite', icon: '/icons/vitejs.svg' },
  { name: 'Node.js', icon: '/icons/nodejs.svg' },
  { name: 'Express', icon: '/icons/express.svg' },
  { name: 'Git', icon: '/icons/git.svg' },
  { name: 'GitHub', icon: '/icons/github-light.svg' },
  { name: 'Vercel', icon: '/icons/vercel.svg' },
  { name: 'Postman', icon: '/icons/postman.svg' },
  { name: 'GoHighLevel', icon: '/icons/gohighlevel.svg' },
  { name: 'WhatsApp Business API', icon: '/icons/whatsapp.svg' },
  { name: 'Meta Pixel', icon: '/icons/meta.svg' },
  { name: 'Google Tag Manager', icon: '/icons/google-tag-manager.svg' },
  { name: 'WordPress', icon: '/icons/wordpress.svg' },
  { name: 'WooCommerce', icon: '/icons/woocommerce.svg' },
  { name: 'Supabase', icon: '/icons/supabase.svg' },
  { name: 'PostgreSQL', icon: '/icons/postgresql.svg' },
  { name: 'MongoDB', icon: '/icons/mongodb.svg' },
  { name: 'Tailwind CSS', icon: '/icons/tailwindcss.svg' },
  { name: 'Three.js', icon: '/icons/threejs.svg' },
  { name: 'PWA', icon: '/icons/pwa.svg' },
  { name: 'Python', icon: '/icons/python.svg' },
  { name: 'Playwright', icon: '/icons/playwright.svg' },
  { name: 'GitHub Actions', icon: '/icons/githubactions.svg' },
  { name: 'Cloudflare Pages', icon: '/icons/cloudflare-pages.svg' },
  { name: 'Netlify', icon: '/icons/netlify.svg' },
];
