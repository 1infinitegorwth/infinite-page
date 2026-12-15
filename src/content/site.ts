export type Locale = "es" | "en";

export const routes = {
  home: { es: "/es/", en: "/" },
  services: { es: "/nuestros-servicios/", en: "/en/our-services/" },
  network: { es: "/nuestra-red/", en: "/en/our-network/" },
  about: { es: "/sobre-nosotros/", en: "/en/about-us/" },
  contact: { es: "/contactanos/", en: "/en/contact-us/" },
  privacy: { es: "/politica-de-privacidad/", en: "/en/privacy-policy/" },
  terms: { es: "/terminos-y-condiciones/", en: "/en/terms-and-conditions/" },
  clients: { es: "/area-clientes/", en: "/client-area/" },
} as const;

export type RouteKey = keyof typeof routes;

export const SITE_URL = "https://infinitegrowthagency.com";
export const CONTACT_EMAIL = "info@infinitegrowthagency.com";

export const offices = [
  {
    region: { es: "USA", en: "USA" },
    address: { es: "442 5th Avenida, Manhattan, 10018 Nueva York", en: "442 5th Avenue, Manhattan, 10018 New York" },
  },
  {
    region: { es: "LATAM", en: "LATAM" },
    address: { es: "Plaza del Libertador 8620, CABA, Argentina", en: "Plaza del Libertador 8620, CABA, Argentina" },
  },
  {
    region: { es: "EUROPA", en: "EUROPE" },
    address: { es: "Avenida Diagonal 640, Alta Diagonal, 6º A, 08017 Barcelona, España", en: "Avenida Diagonal 640, Alta Diagonal, 6º A, 08017 Barcelona, Spain" },
  },
  {
    region: { es: "ASIA", en: "ASIA" },
    address: { es: "Autoway Tower. Seúl, 06182, Corea del Sur", en: "Autoway Tower. Seoul, 06182, South Korea" },
  },
];

export const network = [
  { name: "Immoral", logo: "/img/immoral_logo.png", role: { es: "Marketing Digital en Estados Unidos, Europa y Latinoamérica", en: "Digital Marketing in the United States, Europe and Latin America" } },
  { name: "AdvertPR", logo: "/img/adverpr_logo.png", role: { es: "Relaciones Públicas en Estados Unidos", en: "Public Relations in the United States" } },
  { name: "OsLatam", logo: "/img/os_latam_logo.png", role: { es: "Relaciones Públicas en Latinoamérica", en: "Public Relations in Latin America" } },
  { name: "Intersect", logo: "/img/intersect_logo1.png", role: { es: "Publicidad Exterior en Latinoamérica", en: "Out of Home advertising in Latin America" } },
  { name: "AdQuick", logo: "/img/adquick_logo.png", role: { es: "Publicidad Exterior en Estados Unidos", en: "Out of Home advertising in the United States" } },
  { name: "Admetrics", logo: "/img/admetrics_logo.png", role: { es: "Tecnología y Análisis Publicitario", en: "Advertising Technology and Analytics" } },
];

const es = {
  nav: { home: "Home", services: "Nuestros servicios", network: "Nuestra red", about: "Sobre nosotros", contact: "Contáctanos", clients: "Área de clientes", menu: "Menú", close: "Cerrar" },
  meta: {
    home: { title: "Infinite Growth Agency | Soluciones publicitarias 360º", description: "Colectivo internacional de agencias especializadas en marketing digital, relaciones públicas, publicidad exterior y medición publicitaria." },
    services: { title: "Nuestros servicios", description: "Redes sociales, programática, SEM, SEO, relaciones públicas, influencers, publicidad exterior y analítica bajo un mismo punto de contacto." },
    network: { title: "Nuestra red", description: "Conoce las empresas especializadas que forman la red global de Infinite Growth Agency." },
    about: { title: "Sobre nosotros", description: "Nuestros orígenes, propósito y valores: innovación, colaboración y crecimiento." },
    contact: { title: "Contáctanos", description: "Habla con Infinite Growth Agency. Oficinas en Nueva York, Buenos Aires, Barcelona y Seúl." },
    privacy: { title: "Política de privacidad", description: "Política de privacidad de Infinite Growth Agency." },
    terms: { title: "Términos y condiciones", description: "Términos y condiciones de uso de infinitegrowthagency.com." },
    clients: { title: "Área de clientes", description: "Acceso privado para clientes de Infinite Growth Agency." },
  },
  clientArea: {
    title: "Área de clientes",
    lead: "Accede a tus campañas, informes y documentación.",
    user: "Usuario o e-mail",
    password: "Contraseña",
    remember: "Recordarme",
    submit: "Acceder",
    checking: "Verificando…",
    invalid: "Usuario o contraseña incorrectos. Si no recuerdas tus credenciales, contacta con tu gestor de cuenta.",
    noSignup: "El acceso es solo por invitación. Las credenciales las facilita tu gestor de cuenta.",
    secure: "Conexión cifrada",
  },
  hero: { line1: "Impulsando negocios", line2a: "hacia", line2b: "el futuro", scroll: "Scroll" },
  intro: {
    title: "Innovación y Colaboración",
    text: "Somos un colectivo de líderes especializados en publicidad, unidos para proporcionar soluciones completas de principio a fin. Nuestra estrecha colaboración con cada socio asegura un abanico integral de servicios publicitarios de alto calibre.",
    cta: "Nuestros servicios",
    statement: "Ofrecemos una experiencia publicitaria integral, desde innovadoras estrategias digitales hasta efectivas gestiones de relaciones públicas.",
    statement2: "Con nuestra red de expertos, aseguramos una ejecución impecable de tu estrategia de marketing.",
  },
  pillars: [
    { title: "Marketing Digital", text: "Estrategias digitales personalizadas para maximizar visibilidad, tráfico y conversiones." },
    { title: "Relaciones Públicas", text: "Gestionamos tu reputación y relaciones para fortalecer tu imagen pública." },
    { title: "Publicidad Exterior", text: "Campañas exteriores creativas que capturan atención y dominan espacios urbanos." },
    { title: "Medición Publicitaria", text: "Soluciones tecnológicas y análisis para optimizar y medir impacto publicitario." },
  ],
  process: {
    title: "¿Cómo trabajamos?",
    titleAlt: "Confía en el proceso y haz crecer tu negocio",
    steps: [
      { title: "Descubrimiento", text: "Analizamos tus necesidades para ofrecer estrategias adaptadas y efectivas." },
      { title: "Estrategia", text: "Diseñamos un plan de acción detallado alineado con tus objetivos." },
      { title: "Implementación", text: "Ejecutamos las iniciativas publicitarias utilizando nuestra red de expertos para garantizar resultados óptimos." },
      { title: "Evaluación", text: "Medimos el rendimiento de cada campaña para obtener insights y optimizar continuamente." },
      { title: "Crecimiento", text: "Ajustamos y escalamos las estrategias para fomentar un avance y expansión sostenidos de tu negocio." },
    ],
  },
  stats: [
    { value: 10, suffix: "", label: "Países" },
    { value: 618, suffix: "", label: "Clientes satisfechos" },
    { value: 5, suffix: "MM", label: "Inversión publicitaria" },
  ],
  testimonials: {
    title: "¿Qué dicen de nosotros?",
    items: [
      { quote: "Innovación y resultados superaron expectativas. Nuestro ROI nunca había sido tan alto.", name: "Emily Johnson", role: "Directora de Marketing" },
      { quote: "La estrategia de PR transformó nuestra imagen pública, amplificando nuestro alcance de manera significativa.", name: "Carlos Hernández", role: "CEO" },
      { quote: "Sus soluciones de marketing digital impulsaron nuestro crecimiento online de forma espectacular.", name: "Daniel Gómez", role: "Gerente de Desarrollo de Negocios" },
    ],
  },
  services: {
    title: "Nuestros servicios",
    lead: "Ofrecemos una gama completa de servicios publicitarios",
    text: "Nuestro enfoque integral garantiza que cada aspecto de tu estrategia publicitaria sea manejado por expertos en su campo.",
    items: [
      { title: "Redes Sociales", text: "Estrategias personalizadas para captar y comprometer audiencias digitales." },
      { title: "Programática", text: "Publicidad automatizada, segmentada y efectiva en tiempo real." },
      { title: "SEM", text: "Campañas publicitarias pagadas precisas para un tráfico web cualificado." },
      { title: "SEO avanzado", text: "Optimizamos tu presencia online para máxima visibilidad y ranking." },
      { title: "Reputación y PR", text: "Gestión experta de reputación y percepción de marca." },
      { title: "Comunicados de prensa", text: "Redacción y distribución estratégica para máxima cobertura mediática." },
      { title: "Influencers", text: "Gestionamos campañas con influencers que fortalecen la visibilidad de tu marca." },
      { title: "Publicidad exterior", text: "Publicidad exterior creativa y omnipresente en ubicaciones clave." },
      { title: "Analítica", text: "Datos y métricas para estrategias publicitarias informadas y efectivas." },
    ],
  },
  networkPage: {
    title: "Nuestra red",
    lead: "Una red global de expertos",
    text: "Conoce a las empresas que forman parte de nuestra red y cómo su especialización contribuye a nuestro enfoque integral.",
  },
  about: {
    title: "Sobre nosotros",
    originsTitle: "Nuestros orígenes",
    origins: "Infinite Growth Agency nació de la visión de un grupo de empresarios y expertos en marketing que identificaron una brecha en el mercado de servicios publicitarios. Observaron que muchas empresas ofrecían soluciones aisladas, pero faltaba una entidad que pudiera integrar estos servicios de manera cohesiva y eficiente.",
    purposeTitle: "Nuestro propósito",
    purpose: [
      "El propósito detrás de la creación de Infinite Growth Agency fue ofrecer a los clientes una solución publicitaria 360º, donde pudieran acceder a un espectro completo de servicios de alta calidad bajo un mismo techo. La idea era simplificar el proceso para los clientes, proporcionando un punto de contacto único para todas sus necesidades publicitarias, desde la estrategia digital hasta la analítica de marketing y las relaciones públicas.",
      "Desde su inicio, el grupo se ha enfocado en construir relaciones a largo plazo con sus clientes y en adaptarse continuamente a las cambiantes dinámicas del mercado. La visión a largo plazo incluye la expansión continua de la red de empresas colaboradoras, la adaptación a nuevas tecnologías y tendencias en publicidad, y el fortalecimiento de su presencia en mercados internacionales.",
    ],
    valuesTitle: "Nuestros valores",
    values: [
      { title: "Innovación", text: "Impulsamos creatividad y soluciones vanguardistas en cada proyecto para adelantarnos al futuro." },
      { title: "Colaboración", text: "Fomentamos alianzas estratégicas y trabajo en equipo para alcanzar resultados excepcionales juntos." },
      { title: "Crecimiento", text: "Nos dedicamos a generar progreso sostenible y éxito a largo plazo para cada cliente." },
    ],
  },
  contact: {
    title: "Contáctanos",
    officesTitle: "Nuestras oficinas",
    name: "Nombre",
    email: "E-mail",
    company: "Empresa",
    message: "Mensaje",
    consentA: "He leído y acepto la",
    consentB: "política de privacidad",
    send: "Enviar",
    sending: "Enviando…",
    ok: "Gracias. Hemos recibido tu mensaje y te responderemos pronto.",
    error: "No se ha podido enviar el mensaje. Escríbenos a",
    notConfigured: "El formulario aún no está configurado. Escríbenos a",
  },
  footer: {
    claim: "Potenciamos marcas con estrategias innovadoras, impulsando crecimiento y éxito sostenido.",
    terms: "Términos y condiciones",
    privacy: "Política de privacidad",
    rights: "Todos los derechos reservados.",
  },
  legal: {
    privacyPending: "Estamos actualizando nuestra política de privacidad. Para cualquier consulta sobre el tratamiento de tus datos personales escríbenos a",
  },
  notFound: { title: "Página no encontrada", cta: "Volver al inicio" },
};

export type Dict = typeof es;

const en: Dict = {
  nav: { home: "Home", services: "Our services", network: "Our network", about: "About us", contact: "Contact us", clients: "Client area", menu: "Menu", close: "Close" },
  meta: {
    home: { title: "Infinite Growth Agency | 360º advertising solutions", description: "An international collective of agencies specialised in digital marketing, public relations, out of home and advertising measurement." },
    services: { title: "Our services", description: "Social media, programmatic, SEM, SEO, PR, influencers, out of home and analytics through a single point of contact." },
    network: { title: "Our network", description: "Meet the specialised companies that make up the Infinite Growth Agency global network." },
    about: { title: "About us", description: "Our origins, purpose and values: innovation, collaboration and growth." },
    contact: { title: "Contact us", description: "Talk to Infinite Growth Agency. Offices in New York, Buenos Aires, Barcelona and Seoul." },
    privacy: { title: "Privacy policy", description: "Infinite Growth Agency privacy policy." },
    terms: { title: "Terms and conditions", description: "Terms and conditions of use of infinitegrowthagency.com." },
    clients: { title: "Client area", description: "Private access for Infinite Growth Agency clients." },
  },
  clientArea: {
    title: "Client area",
    lead: "Access your campaigns, reports and documentation.",
    user: "Username or e-mail",
    password: "Password",
    remember: "Remember me",
    submit: "Sign in",
    checking: "Verifying…",
    invalid: "Incorrect username or password. If you do not remember your credentials, please contact your account manager.",
    noSignup: "Access is by invitation only. Credentials are provided by your account manager.",
    secure: "Encrypted connection",
  },
  hero: { line1: "Driving businesses", line2a: "towards", line2b: "the future", scroll: "Scroll" },
  intro: {
    title: "Innovation and Collaboration",
    text: "We are a collective of advertising leaders, united to provide complete end-to-end solutions. Our close collaboration with each partner ensures a comprehensive range of high-calibre advertising services.",
    cta: "Our services",
    statement: "We offer a comprehensive advertising experience, from innovative digital strategies to effective public relations.",
    statement2: "With our network of experts, we ensure flawless execution of your marketing strategy.",
  },
  pillars: [
    { title: "Digital Marketing", text: "Personalised digital strategies to maximise visibility, traffic and conversions." },
    { title: "Public Relations", text: "We manage your reputation and relationships to strengthen your public image." },
    { title: "Out of Home", text: "Creative outdoor campaigns that capture attention and own urban spaces." },
    { title: "Advertising Measurement", text: "Technology and analytics to optimise and measure advertising impact." },
  ],
  process: {
    title: "How do we work?",
    titleAlt: "Trust the process and grow your business",
    steps: [
      { title: "Discovery", text: "We analyse your needs to offer tailored, effective strategies." },
      { title: "Strategy", text: "We design a detailed action plan aligned with your goals." },
      { title: "Implementation", text: "We run advertising initiatives through our network of experts to ensure optimal results." },
      { title: "Evaluation", text: "We measure the performance of every campaign to gain insights and optimise continuously." },
      { title: "Growth", text: "We adjust and scale strategies to drive sustained progress and expansion of your business." },
    ],
  },
  stats: [
    { value: 10, suffix: "", label: "Countries" },
    { value: 618, suffix: "", label: "Satisfied clients" },
    { value: 5, suffix: "MM", label: "Advertising investment" },
  ],
  testimonials: {
    title: "What do they say about us?",
    items: [
      { quote: "Innovation and results exceeded expectations. Our ROI has never been higher.", name: "Emily Johnson", role: "Marketing Director" },
      { quote: "The PR strategy transformed our public image, significantly amplifying our reach.", name: "Carlos Hernández", role: "CEO" },
      { quote: "Their digital marketing solutions boosted our online growth spectacularly.", name: "Daniel Gómez", role: "Business Development Manager" },
    ],
  },
  services: {
    title: "Our services",
    lead: "We offer a full range of advertising services",
    text: "Our comprehensive approach ensures every aspect of your advertising strategy is handled by experts in their field.",
    items: [
      { title: "Social Media", text: "Tailored strategies to capture and engage digital audiences." },
      { title: "Programmatic", text: "Automated, targeted and effective real-time advertising." },
      { title: "SEM", text: "Precise paid campaigns that drive qualified web traffic." },
      { title: "Advanced SEO", text: "We optimise your online presence for maximum visibility and ranking." },
      { title: "Reputation & PR", text: "Expert management of reputation and brand perception." },
      { title: "Press releases", text: "Strategic writing and distribution for maximum media coverage." },
      { title: "Influencers", text: "We run influencer campaigns that strengthen your brand visibility." },
      { title: "Out of Home", text: "Creative, ubiquitous outdoor advertising in key locations." },
      { title: "Analytics", text: "Data and metrics for informed, effective advertising strategies." },
    ],
  },
  networkPage: {
    title: "Our network",
    lead: "A global network of experts",
    text: "Get to know the companies in our network and how their specialisation contributes to our comprehensive approach.",
  },
  about: {
    title: "About us",
    originsTitle: "Our origins",
    origins: "Infinite Growth Agency was born from the vision of a group of entrepreneurs and marketing experts who identified a gap in the advertising services market. Many companies offered isolated solutions, but there was no entity able to integrate those services in a cohesive and efficient way.",
    purposeTitle: "Our purpose",
    purpose: [
      "Infinite Growth Agency was created to offer clients a 360º advertising solution: a full spectrum of high-quality services under one roof. The idea was to simplify the process, providing a single point of contact for every advertising need, from digital strategy to marketing analytics and public relations.",
      "Since its inception, the group has focused on building long-term relationships with its clients and continuously adapting to changing market dynamics. The long-term vision includes the continued expansion of the partner network, the adoption of new technologies and advertising trends, and a stronger presence in international markets.",
    ],
    valuesTitle: "Our values",
    values: [
      { title: "Innovation", text: "We drive creativity and cutting-edge solutions in every project to stay ahead of the future." },
      { title: "Collaboration", text: "We foster strategic alliances and teamwork to achieve exceptional results together." },
      { title: "Growth", text: "We are committed to sustainable progress and long-term success for every client." },
    ],
  },
  contact: {
    title: "Contact us",
    officesTitle: "Our offices",
    name: "Name",
    email: "E-mail",
    company: "Company",
    message: "Message",
    consentA: "I have read and accept the",
    consentB: "privacy policy",
    send: "Send",
    sending: "Sending…",
    ok: "Thank you. We have received your message and will get back to you soon.",
    error: "Your message could not be sent. Write to us at",
    notConfigured: "The form is not configured yet. Write to us at",
  },
  footer: {
    claim: "We empower brands with innovative strategies, driving growth and sustained success.",
    terms: "Terms and conditions",
    privacy: "Privacy policy",
    rights: "All rights reserved.",
  },
  legal: {
    privacyPending: "We are updating our privacy policy. For any question about how we process your personal data, write to us at",
  },
  notFound: { title: "Page not found", cta: "Back to home" },
};

export const dict: Record<Locale, Dict> = { es, en };
