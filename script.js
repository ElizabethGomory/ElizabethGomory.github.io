const translations = {
  es: {
    navAbout: "Sobre mí",
    navSkills: "Competencias",
    navProjects: "Proyectos",
    navExperience: "Experiencia",
    navEducation: "Formación",
    navContact: "Contacto",
    heroClaim: "Diseño, tecnología y análisis para transformar ideas en soluciones.",
    heroIntro: "Profesional multidisciplinaria que combina ciencia de datos, desarrollo de software, diseño y gestión de proyectos. Experiencia vinculada con NASA, Open Science, Grupos Bayesianos y competencias Game Jam.",
    pillarBayes: "Grupos Bayesianos",
    pillarProduct: "Producto & Branding",
    seeProjects: "Explorar proyectos <span>↗</span>",
    contactMe: "Contactarme",
    openToWork: "Abierta a oportunidades",
    remoteSalta: "Salta, Argentina · Remoto / Híbrido",
    portraitLabel: "Ciencia de Datos · Software · Diseño · Estrategia",
    stripText: "CIENCIA ABIERTA · PENSAMIENTO BAYESIANO · DESARROLLO DE PRODUCTO · DISEÑO INTEGRAL",
    aboutTitle: "Diseño, tecnología y análisis para <em>transformar ideas en soluciones.</em>",
    aboutLead: "Soy una profesional multidisciplinaria que combina ciencia de datos, desarrollo de software, diseño y gestión de proyectos. Me interesa comprender los problemas desde distintas perspectivas, conectar información, detectar oportunidades y convertir ideas en soluciones funcionales.",
    aboutBody1: "Mi recorrido integra el pensamiento analítico con la creatividad: desde el análisis de datos y el desarrollo de aplicaciones hasta el diseño de experiencias digitales, videojuegos e identidades visuales.",
    aboutBody2: "Participo en iniciativas de ciencia abierta, comunidades tecnológicas y espacios de creación colaborativa. Mi experiencia también incluye proyectos vinculados con NASA, Open Science, Grupos Bayesianos y distintas competencias Game Jam.",
    aboutBody3: "Me caracterizo por una mirada detallista, autonomía para aprender, capacidad de organización y una visión integral que conecta tecnología, negocio, diseño y creatividad.",
    tagBayes: "Grupos Bayesianos",
    tagPm: "Branding & Product Management",
    skillsTitle: "Herramientas para <em>crear, analizar y gestionar.</em>",
    dataSkills: "Análisis y preparación de datos, modelado estadístico, enfoque bayesiano, visualización y prácticas de ciencia abierta.",
    webSkills: "Arquitectura e implementación de interfaces responsivas, aplicaciones web y desarrollo interactivo.",
    designTitle: "Branding, UX/UI &amp; Videojuegos",
    designSkills: "Identidad visual, sistemas gráficos, prototipado de experiencias digitales y diseño de arte y narrativa lúdica.",
    toolsTitle: "Producto, Gestión &amp; Colaboración",
    toolsSkills: "Planificación integral de productos, campañas de comunicación, documentación técnica y coordinación de equipos.",
    skillsNote: "Las herramientas se presentan como áreas de conocimiento; el alcance aplicado se detalla en cada proyecto y experiencia.",
    projectsTitle: "Proyectos en los que <em>estoy trabajando.</em>",
    projectsIntro: "Una selección de iniciativas de datos, desarrollo y diseño integral. Cada ficha indica su estado actual y el alcance verificable.",
    statusProgress: "En desarrollo",
    statusIntegral: "Desarrollo integral",
    statusPrototype: "Prototipo / desarrollo",
    priaDesc: "Proyecto de análisis de eventos naturales e industriales en América, integrando información geoespacial, climática y satelital para explorar patrones y variables asociadas al riesgo.",
    priaFoot: "Estado: investigación y desarrollo de datos y variables. No se presenta como un modelo predictivo final.",
    wblCategory: "FRONTEND · BRANDING · PM",
    wblTitle: "WBL — Identidad, Producto Digital y Gestión",
    wblDesc: "Desarrollo integral de marca y presencia digital: diseño de logotipo, sistema de iconografía, definición de paleta cromática, desarrollo frontend, campaña publicitaria y project management de punta a punta.",
    wblFoot: "Alcance: dirección visual, diseño de sistema de marca, implementación web y coordinación integral.",
    bitacoraDesc: "Aplicación de gestión construida con Next.js y React, con integración de Supabase y exploración de persistencia, autenticación y arquitectura de datos.",
    bitacoraFoot: "Estado: desarrollo activo; funcionalidades y backend sujetos a validación.",
    fisioTitle: "Plataforma autogestionable para fisioterapia",
    fisioDesc: "Concepto de plataforma para un profesional independiente: sitio público, portal de pacientes, reservas, pagos y panel profesional de gestión.",
    fisioFoot: "Estado: prototipo y definición progresiva de la experiencia y arquitectura.",
    projectDisclaimer: "Los proyectos se irán ampliando con repositorios, capturas, documentación, decisiones técnicas y demostraciones a medida que cada entrega esté lista.",
    experienceTitle: "Experiencia y comunidades que aportan <em>perspectiva.</em>",
    commNasaTitle: "Ciencia Abierta &amp; Colaboración Científica",
    commNasaDesc: "Participación activa en iniciativas de NASA Open Science y comunidades de ciencia abierta, promoviendo flujos reproducibles, datos accesibles y colaboración interdisciplinaria.",
    commBayesBadge: "ESTADÍSTICA · MODELADO",
    commBayesTitle: "Grupos Bayesianos",
    commBayesDesc: "Intercambio técnico y estudio aplicado en comunidades de estadística bayesiana, análisis de incertidumbre y modelado probabilístico orientado a problemas complejos.",
    commJamTitle: "Creación Lúdica &amp; Mentoría",
    commJamDesc: "Cofundación, organización y mentoría internacional en arte, diseño UI, narrativa y producción colaborativa en eventos Game Jam.",
    gamejamRole: "Cofundadora · Mentora · Diseño UI y gráfico",
    gamejamDesc: "Participación en la organización, mentoría en arte, diseño y narrativa, y creación de materiales y programas para mentores.",
    ggjRole: "Mentoría en diseño de arte y animación",
    ggjDesc: "Acompañamiento y mentoría en el contexto de una competencia internacional de desarrollo de videojuegos.",
    lizzRole: "Emprendimiento · Diseño gráfico, branding, UX/UI y administración",
    lizzDesc: "Desarrollo integral de identidades visuales, piezas de comunicación, interfaces web y gestión de proyectos para clientes y emprendimientos.",
    trainingJob: "Capacitación en Robótica",
    trainingRole: "Asistente de capacitación",
    trainingDesc: "Asistencia en capacitaciones en establecimientos educativos secundarios y universitarios de la provincia de Salta.",
    guemesRole: "Diseño, publicidad y marketing · Gerencia y capacitación comercial",
    guemesDesc: "Diseño de planos y piezas de comunicación; gerencia y capacitación del departamento de ventas.",
    experienceNote: "La trayectoria anterior incluye también tareas de diseño gráfico, administración, ventas y experiencia en hotelería.",
    educationTitle: "Aprendizaje <em>continuo.</em>",
    degreeType: "TÍTULO FINALIZADO",
    degreeTitle: "Técnico Superior en Ciencia de Datos",
    intermediateType: "TÍTULO INTERMEDIO",
    intermediateTitle: "Asistente de Análisis de Datos",
    nasaDesc: "Formación, taller y comunidad de ciencia abierta.",
    incompleteType: "FORMACIÓN TERCIARIA · 3.er AÑO NO FINALIZADO",
    hotelTitle: "Técnico Superior en Hotelería",
    extraLearningLabel: "FORMACIÓN COMPLEMENTARIA",
    extraLearning: "Grupos Bayesianos y Comunidades de Ciencia Abierta · Global Game Jam: Narrativa Lúdica, Game Design y Transmedia (2025) · Operador de Informática para la Administración y Gestión (2016) · Diseño Web con WordPress (2016) · Marketing Web (2017) · Cursos de gestión, administración e inglés turístico.",
    contactTitle: "¿Trabajamos<br><em>en algo interesante?</em>",
    contactText: "Estoy abierta a oportunidades laborales, colaboraciones y proyectos donde pueda aportar desde la ciencia de datos, el desarrollo de software, el diseño y la gestión.",
    footerText: "Portfolio profesional · Analía Elizabeth Gomory",
    backTop: "Volver arriba ↑",
    viewImages: "Ver imágenes",
    galleryEmpty: "Aún no hay imágenes disponibles para este proyecto. Añádelas a su lista images en projectGalleries, dentro de script.js.",
    galleryImage: "Imagen",
    galleryPrevious: "Imagen anterior",
    galleryNext: "Imagen siguiente",
    galleryClose: "Cerrar galería"
  },
  en: {
    navAbout: "About",
    navSkills: "Capabilities",
    navProjects: "Projects",
    navExperience: "Experience",
    navEducation: "Education",
    navContact: "Contact",
    heroClaim: "Design, technology, and analysis to turn ideas into solutions.",
    heroIntro: "Multidisciplinary professional combining data science, software development, design, and project management. Experience spanning NASA, Open Science, Bayesian Groups, and Game Jam competitions.",
    pillarBayes: "Bayesian Groups",
    pillarProduct: "Product & Branding",
    seeProjects: "Explore projects <span>↗</span>",
    contactMe: "Get in touch",
    openToWork: "Open to opportunities",
    remoteSalta: "Salta, Argentina · Remote / Hybrid",
    portraitLabel: "Data Science · Software · Design · Strategy",
    stripText: "OPEN SCIENCE · BAYESIAN THINKING · PRODUCT DEVELOPMENT · END-TO-END DESIGN",
    aboutTitle: "Design, technology, and analysis to <em>turn ideas into solutions.</em>",
    aboutLead: "I am a multidisciplinary professional combining data science, software development, design, and project management. I focus on understanding problems from multiple perspectives, connecting information, identifying opportunities, and turning ideas into functional solutions.",
    aboutBody1: "My background integrates analytical thinking with creativity—from data analysis and application development to designing digital experiences, video games, and visual identities.",
    aboutBody2: "I participate in open science initiatives, technology communities, and collaborative creation spaces. My experience also includes projects connected with NASA, Open Science, Bayesian Groups, and various Game Jam competitions.",
    aboutBody3: "I bring a detail-oriented mindset, self-directed learning, strong organizational skills, and a holistic vision connecting technology, business, design, and creativity.",
    tagBayes: "Bayesian Groups",
    tagPm: "Branding & Product Management",
    skillsTitle: "Tools to <em>build, analyze, and manage.</em>",
    dataSkills: "Data preparation and analysis, statistical modeling, Bayesian inference, visualization, and open science workflows.",
    webSkills: "Responsive interface architecture and implementation, web applications, and interactive development.",
    designTitle: "Branding, UX/UI &amp; Game Design",
    designSkills: "Visual identity, graphic systems, digital experience prototyping, and game art and narrative design.",
    toolsTitle: "Product, Management &amp; Collaboration",
    toolsSkills: "End-to-end product planning, advertising campaigns, technical documentation, and cross-functional coordination.",
    skillsNote: "Tools are presented as areas of expertise; applied scope is detailed within each project and role.",
    projectsTitle: "Projects I am <em>working on.</em>",
    projectsIntro: "A selection of data, software, and end-to-end product initiatives. Each entry states its current stage and verifiable scope.",
    statusProgress: "In progress",
    statusIntegral: "End-to-end delivery",
    statusPrototype: "Prototype / in progress",
    priaDesc: "An initiative analyzing natural and industrial events across the Americas, integrating geospatial, climate, and satellite data to explore risk-related patterns and variables.",
    priaFoot: "Stage: data and variable research and development. Not presented as a finalized predictive model.",
    wblCategory: "FRONTEND · BRANDING · PM",
    wblTitle: "WBL — Brand Identity, Digital Product & Management",
    wblDesc: "Comprehensive brand and digital product development: logo design, iconography system, color palette definition, frontend implementation, advertising campaign, and end-to-end project management.",
    wblFoot: "Scope: visual direction, brand system design, web implementation, and full project coordination.",
    bitacoraDesc: "Management application built with Next.js and React, integrating Supabase while exploring persistence, authentication, and data architecture.",
    bitacoraFoot: "Stage: active development; features and backend are subject to validation.",
    fisioTitle: "Self-managed physiotherapy platform",
    fisioDesc: "Platform concept for an independent practitioner: public website, patient portal, bookings, payments, and a professional management dashboard.",
    fisioFoot: "Stage: prototype and progressive definition of user experience and architecture.",
    projectDisclaimer: "Projects will be expanded with repositories, screenshots, documentation, technical decisions, and demos as each milestone is completed.",
    experienceTitle: "Experience and communities that bring <em>perspective.</em>",
    commNasaTitle: "Open Science &amp; Scientific Collaboration",
    commNasaDesc: "Active participation in NASA Open Science initiatives and open science communities, championing reproducible workflows, accessible data, and interdisciplinary collaboration.",
    commBayesBadge: "STATISTICS · MODELING",
    commBayesTitle: "Bayesian Groups",
    commBayesDesc: "Technical exchange and applied study within Bayesian statistics communities, focusing on uncertainty analysis and probabilistic modeling for complex problems.",
    commJamTitle: "Game Creation &amp; Mentorship",
    commJamDesc: "Co-founding, organizing, and providing international mentorship in art, UI design, narrative, and collaborative production across Game Jam events.",
    gamejamRole: "Co-founder · Mentor · UI and graphic design",
    gamejamDesc: "Event organization, mentoring in art, design, and narrative, and creating mentorship materials and programs.",
    ggjRole: "Art and animation design mentor",
    ggjDesc: "Mentoring and guidance within an international game development competition.",
    lizzRole: "Venture · Graphic design, branding, UX/UI, and administration",
    lizzDesc: "End-to-end visual identities, communication assets, web interfaces, and project management for clients and ventures.",
    trainingJob: "Robotics Training",
    trainingRole: "Training assistant",
    trainingDesc: "Assisted with robotics training programs at secondary schools and universities in Salta Province.",
    guemesRole: "Design, advertising, and marketing · Commercial management and training",
    guemesDesc: "Designed architectural plans and communication assets; managed and trained the sales team.",
    experienceNote: "Earlier background also includes graphic design, administration, sales, and hospitality operations.",
    educationTitle: "Continuous <em>learning.</em>",
    degreeType: "COMPLETED DEGREE",
    degreeTitle: "Higher Technician in Data Science",
    intermediateType: "INTERMEDIATE QUALIFICATION",
    intermediateTitle: "Data Analysis Assistant",
    nasaDesc: "Open Science training, workshop, and community.",
    incompleteType: "TERTIARY STUDIES · THIRD YEAR NOT COMPLETED",
    hotelTitle: "Higher Technician in Hospitality",
    extraLearningLabel: "ADDITIONAL TRAINING",
    extraLearning: "Bayesian Groups & Open Science Communities · Global Game Jam: Ludic Narrative, Game Design & Transmedia (2025) · IT Operator for Administration & Management (2016) · WordPress Web Design (2016) · Web Marketing (2017) · Management, administration, and tourism English courses.",
    contactTitle: "Shall we work<br><em>on something meaningful?</em>",
    contactText: "I am open to job opportunities, collaborations, and projects where I can contribute through data science, software development, design, and project management.",
    footerText: "Professional portfolio · Analía Elizabeth Gomory",
    backTop: "Back to top ↑",
    viewImages: "View images",
    galleryEmpty: "There are no images available for this project yet. Add them to its images list in projectGalleries in script.js.",
    galleryImage: "Image",
    galleryPrevious: "Previous image",
    galleryNext: "Next image",
    galleryClose: "Close gallery"
  }
};

let currentLang = "es";
const langToggle = document.getElementById("langToggle");

function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (translations[lang][key]) {
      el.innerHTML = translations[lang][key];
    }
  });
  if (langToggle) {
    langToggle.textContent = lang === "es" ? "EN" : "ES";
    langToggle.setAttribute("aria-label", lang === "es" ? "Switch to English" : "Cambiar a español");
  }
}

langToggle?.addEventListener("click", () => {
  setLanguage(currentLang === "es" ? "en" : "es");
});

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle?.addEventListener("click", () => {
  const open = mainNav.classList.toggle("menu-open");
  menuToggle.setAttribute("aria-expanded", String(open));
});

mainNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("menu-open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const projectGalleries = {
  "proyecto-1": {
    title: "Análisis Ambiental Predictivo",
    images: [
      { src: "assets/img/proyecto1-1.png", caption: "Panel principal con métricas satelitales" },
      { src: "assets/img/proyecto1-2.png", caption: "Mapa de riesgo y zonas críticas" },
      { src: "assets/img/proyecto1-3.png", caption: "Modelo predictivo y resultados" }
    ]
  },
  "proyecto-2": {
    title: "Plataforma Web Responsiva",
    images: [
      { src: "assets/img/proyecto2-1.png", caption: "Vista de inicio en escritorio" },
      { src: "assets/img/proyecto2-2.png", caption: "Adaptación a tablet y móvil" }
    ]
  },
  "proyecto-3": {
    title: "BitácoraStudio — Bitácora de Gestión",
    images: []
  },
  "proyecto-4": {
    title: "Plataforma autogestionable para fisioterapia",
    images: []
  }
};

const galleryModal = document.getElementById("galleryModal");
const modalTitle = document.getElementById("modalTitle");
const modalCounter = document.getElementById("modalCounter");
const modalImage = document.getElementById("modalImage");
const modalCaption = document.getElementById("modalCaption");
const modalThumbs = document.getElementById("modalThumbs");
const galleryEmptyState = document.getElementById("galleryEmptyState");
const closeModalBtn = document.getElementById("closeModalBtn");
const prevImgBtn = document.getElementById("prevImgBtn");
const nextImgBtn = document.getElementById("nextImgBtn");
let currentImages = [];
let currentIndex = 0;
let galleryOpener = null;

function renderSlide(index) {
  modalThumbs.replaceChildren();

  if (!currentImages.length) {
    modalCounter.textContent = "";
    modalImage.removeAttribute("src");
    modalImage.alt = "";
    modalCaption.textContent = "";
    modalImage.closest("figure").hidden = true;
    galleryEmptyState.textContent = translations[currentLang].galleryEmpty;
    galleryEmptyState.hidden = false;
    prevImgBtn.hidden = true;
    nextImgBtn.hidden = true;
    return;
  }

  currentIndex = (index + currentImages.length) % currentImages.length;
  const item = currentImages[currentIndex];
  modalImage.src = item.src;
  modalImage.alt = item.caption || modalTitle.textContent;
  modalCaption.textContent = item.caption || "";
  modalCounter.textContent = `${currentIndex + 1} / ${currentImages.length}`;
  modalImage.closest("figure").hidden = false;
  galleryEmptyState.hidden = true;
  prevImgBtn.hidden = currentImages.length < 2;
  nextImgBtn.hidden = currentImages.length < 2;

  currentImages.forEach((image, index) => {
    const thumbnail = document.createElement("button");
    thumbnail.type = "button";
    thumbnail.className = "gallery-thumbnail";
    thumbnail.setAttribute("aria-label", image.caption || `${translations[currentLang].galleryImage} ${index + 1}`);
    thumbnail.setAttribute("aria-pressed", String(index === currentIndex));

    const thumbnailImage = document.createElement("img");
    thumbnailImage.src = image.src;
    thumbnailImage.alt = "";
    thumbnail.append(thumbnailImage);
    thumbnail.addEventListener("click", () => renderSlide(index));
    modalThumbs.append(thumbnail);
  });
}

function openGallery(projectKey, button) {
  const project = projectGalleries[projectKey];
  if (!project) return;

  modalTitle.textContent = project.title;
  currentImages = project.images;
  galleryOpener = button;
  closeModalBtn.setAttribute("aria-label", translations[currentLang].galleryClose);
  prevImgBtn.setAttribute("aria-label", translations[currentLang].galleryPrevious);
  nextImgBtn.setAttribute("aria-label", translations[currentLang].galleryNext);
  renderSlide(0);
  galleryModal.hidden = false;
  galleryModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("gallery-open");
  closeModalBtn.focus();
}

function closeGallery() {
  galleryModal.hidden = true;
  galleryModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("gallery-open");
  galleryOpener?.focus();
}

document.querySelectorAll("[data-open-gallery]").forEach((button) => {
  button.addEventListener("click", () => {
    openGallery(button.dataset.openGallery, button);
  });
});

closeModalBtn.addEventListener("click", closeGallery);
prevImgBtn.addEventListener("click", () => renderSlide(currentIndex - 1));
nextImgBtn.addEventListener("click", () => renderSlide(currentIndex + 1));
galleryModal.addEventListener("click", (event) => {
  if (event.target === galleryModal) closeGallery();
});
document.addEventListener("keydown", (event) => {
  if (galleryModal.hidden) return;
  if (event.key === "Escape") closeGallery();
  if (event.key === "ArrowLeft") renderSlide(currentIndex - 1);
  if (event.key === "ArrowRight") renderSlide(currentIndex + 1);
});
