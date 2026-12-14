// Pantalla de video de la isla (HU-18). Guarda tu video en public/media/ y escribe su ruta, p. ej.
// video: `${import.meta.env.BASE_URL}media/demo.mp4`. Si queda vacío se muestra una pantalla animada de ejemplo.
export const media = {
  title: 'Demo 444',
  video: `${import.meta.env.BASE_URL}media/portfolio-demo.mp4`,
}

// Cada clave coincide con una zona interactiva de la isla.
export const zonesEs = {
  about: {
    label: 'Sobre mí',
    icon: '💄',
    title: 'Hola, soy Ana Sofia',
    subtitle: 'Ingeniería de Sistemas y Computación · IA y visión por computador',
    paragraphs: [
      'Soy estudiante de décimo semestre de Ingeniería de Sistemas y Computación en la Universidad del Valle, en Cali. Me interesa crear soluciones digitales útiles y explorar cómo la inteligencia artificial puede resolver problemas del mundo real.',
      'Actualmente desarrollo mi trabajo de grado en deep learning y visión por computador para clasificar especies arbóreas del campus. También he trabajado en Essity, donde participé en el desarrollo de herramientas web para procesos operativos.',
      'Busco seguir creciendo en investigación aplicada en inteligencia artificial y visión por computador, con la meta de fortalecer mi perfil para estudios de posgrado.',
    ],
    chips: ['IA aplicada', 'Visión por computador', 'Desarrollo web', 'Cali, Colombia'],
    groups: [
      { name: 'Formación', items: ['Ingeniería de Sistemas y Computación · Universidad del Valle · En curso', 'Bachiller Académico · I.E.T.I. José María Carbonell'] },
      { name: 'Idiomas', items: ['Español · Nativo', 'Inglés · B1'] },
      { name: 'Cursos seleccionados', items: ['Análisis de Datos con Google · En curso', 'Construcción de Bases de Datos con MySQL', 'Pruebas de Software', 'Cybersecurity Essentials · Cisco', 'Introducción a la Ciencia de Datos', 'Power BI', 'Excel Avanzado', 'HTML y CSS · Coursera', 'Liderazgo'] },
    ],
  },
  experience: {
    label: 'Experiencia',
    icon: '🦇',
    title: 'Experiencia profesional',
    subtitle: 'Tecnología aplicada a necesidades reales',
    timeline: [
      { period: 'Actualidad · contrato hasta feb. de 2027', role: 'Auxiliar de Ingeniería (contratista)', place: 'Essity · Planta Cauca', text: 'Diseño y desarrollo de una aplicación web para gestionar las citas de descargue de materia prima. También apoyo el análisis de datos para indicadores, la documentación técnica, las pruebas y el trabajo colaborativo con metodologías ágiles.' },
      { period: 'Práctica profesional · 6 meses', role: 'Practicante de Ingeniería de Sistemas', place: 'Essity Familia · Planta Cauca', text: 'Levanté y analicé requerimientos, desarrollé y optimicé interfaces e implementé funcionalidades de registro, autenticación y gestión de perfiles conectadas a bases de datos. Participé en pruebas funcionales, solución de incidencias, documentación y reportes.' },
    ],
  },
  skills: {
    label: 'Habilidades',
    icon: '🏋️',
    title: 'Mi caja de herramientas',
    subtitle: 'Tecnología, datos y aprendizaje continuo',
    groups: [
      { name: 'Lenguajes', items: ['Python', 'Java', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3'] },
      { name: 'Frameworks y desarrollo', items: ['React', 'FastAPI', 'Node.js', 'Express', 'Tailwind CSS', 'Spring Boot'] },
      { name: 'IA y visión por computador', items: ['Deep learning', 'CNN', 'Transfer learning', 'Aumento de datos', 'TensorFlow', 'Clasificación de imágenes'] },
      { name: 'Bases de datos', items: ['PostgreSQL', 'MySQL', 'SQLite', 'SQL Server', 'Oracle', 'MongoDB'] },
      { name: 'Datos y analítica', items: ['Power BI', 'Pandas', 'NumPy', 'Visualización de datos', 'Reportes', 'Indicadores KPI'] },
      { name: 'Cloud y DevOps', items: ['Microsoft Azure', 'Docker', 'Azure DevOps', 'GitHub Actions'] },
      { name: 'Herramientas y trabajo en equipo', items: ['Git', 'GitHub', 'Figma', 'Scrum', 'Kanban', 'Jira', 'Trello', 'Notion', 'Microsoft Teams', 'Slack'] },
      { name: 'Otros conocimientos', items: ['Pruebas de software', 'Ciberseguridad', 'Fundamentos de redes y telemática', 'Seguridad de la información'] },
    ],
  },
  projects: {
    label: 'Proyectos',
    icon: '🎧',
    title: 'Proyectos',
    subtitle: 'Ideas que conectan software, datos e inteligencia artificial',
    projects: [
      { name: 'Clasificación de especies arbóreas con deep learning', description: 'Trabajo de grado en desarrollo en la Universidad del Valle, dirigido por Oscar Fernando Bedoya Leiva, Ph.D., y Deisy Chaves Sánchez, Ph.D. Propongo clasificar 10 especies del campus Meléndez con un dataset que combina fuentes públicas, fotografías reales del campus e imágenes sintéticas documentadas. Compararé CNN con transfer learning y aumento de datos, validaré los modelos con imágenes reales e integraré el mejor en una app Android con fichas de las especies.', tags: ['Investigación', 'Python', 'CNN', 'Transfer learning', 'TensorFlow', 'Android'] },
      { name: 'Gestión de citas de descargue de materia prima', description: 'Aplicación web en desarrollo para Essity que reemplaza la programación manual por un calendario en tiempo real organizado por almacén y muelle. Incluye acceso por roles y reportes para apoyar la operación.', tags: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'JWT', 'Power BI'] },
      { name: 'FinanzApp', description: 'Aplicación personal de finanzas multiusuario en desarrollo. Incluye autenticación, soporte para nueve monedas, dashboard con gráficas, reportes mensuales y anuales, metas de ahorro y presupuestos con alertas.', tags: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'SQLite'] },
    ],
  },
  contact: {
    label: 'Contacto',
    icon: '🍹',
    title: 'Hablemos',
    subtitle: 'Abierta a oportunidades de investigación y desarrollo',
    paragraphs: ['Si tienes una oportunidad, una idea o un proyecto en el que podamos colaborar, puedes escribirme o encontrarme en GitHub.'],
    links: [
      { label: 'Correo · Gmail', url: 'mailto:annamezu65@gmail.com' },
      { label: 'Correo · Universidad del Valle', url: 'mailto:ana.mezu@correounivalle.edu.co' },
      { label: 'Teléfono · +57 311 506 6594', url: 'tel:+573115066594' },
      { label: 'GitHub', url: 'https://github.com/444sofM' },
    ],
  },
}

export const zonesEn = {
  about: {
    label: 'About me',
    icon: '💄',
    title: 'Hi, I’m Ana Sofia',
    subtitle: 'Systems and Computer Engineering · AI and computer vision',
    paragraphs: [
      'I am a tenth-semester Systems and Computer Engineering student at Universidad del Valle in Cali. I enjoy building useful digital solutions and exploring how artificial intelligence can solve real-world problems.',
      'I am currently developing my graduation project in deep learning and computer vision to classify tree species on campus. I have also worked at Essity, contributing to web tools for operational processes.',
      'I want to keep growing in applied artificial intelligence and computer vision research, strengthening my profile for graduate studies.',
    ],
    chips: ['Applied AI', 'Computer vision', 'Web development', 'Cali, Colombia'],
    groups: [
      { name: 'Education', items: ['Systems and Computer Engineering · Universidad del Valle · In progress', 'Academic High School Diploma · I.E.T.I. José María Carbonell'] },
      { name: 'Languages', items: ['Spanish · Native', 'English · B1'] },
      { name: 'Selected courses', items: ['Google Data Analytics · In progress', 'Database Design with MySQL', 'Software Testing', 'Cybersecurity Essentials · Cisco', 'Introduction to Data Science', 'Power BI', 'Advanced Excel', 'HTML and CSS · Coursera', 'Leadership'] },
    ],
  },
  experience: {
    label: 'Experience',
    icon: '🦇',
    title: 'Professional experience',
    subtitle: 'Technology applied to real needs',
    timeline: [
      { period: 'Current · contract through Feb. 2027', role: 'Engineering Assistant (contractor)', place: 'Essity · Cauca Plant', text: 'I design and develop a web application to manage raw-material unloading appointments. I also support data analysis for KPIs, technical documentation, testing, and collaborative work with agile methodologies.' },
      { period: 'Professional internship · 6 months', role: 'Systems Engineering Intern', place: 'Essity Familia · Cauca Plant', text: 'I gathered and analyzed requirements, developed and optimized interfaces, and implemented registration, authentication, and profile-management features connected to databases. I also took part in functional testing, incident resolution, documentation, and reporting.' },
    ],
  },
  skills: {
    label: 'Skills',
    icon: '🏋️',
    title: 'My toolbox',
    subtitle: 'Technology, data, and continuous learning',
    groups: [
      { name: 'Languages', items: ['Python', 'Java', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3'] },
      { name: 'Frameworks and development', items: ['React', 'FastAPI', 'Node.js', 'Express', 'Tailwind CSS', 'Spring Boot'] },
      { name: 'AI and computer vision', items: ['Deep learning', 'CNN', 'Transfer learning', 'Data augmentation', 'TensorFlow', 'Image classification'] },
      { name: 'Databases', items: ['PostgreSQL', 'MySQL', 'SQLite', 'SQL Server', 'Oracle', 'MongoDB'] },
      { name: 'Data and analytics', items: ['Power BI', 'Pandas', 'NumPy', 'Data visualization', 'Reporting', 'KPI indicators'] },
      { name: 'Cloud and DevOps', items: ['Microsoft Azure', 'Docker', 'Azure DevOps', 'GitHub Actions'] },
      { name: 'Tools and teamwork', items: ['Git', 'GitHub', 'Figma', 'Scrum', 'Kanban', 'Jira', 'Trello', 'Notion', 'Microsoft Teams', 'Slack'] },
      { name: 'Other knowledge', items: ['Software testing', 'Cybersecurity', 'Networking and telematics fundamentals', 'Information security'] },
    ],
  },
  projects: {
    label: 'Projects',
    icon: '🎧',
    title: 'Projects',
    subtitle: 'Ideas connecting software, data, and artificial intelligence',
    projects: [
      { name: 'Tree species classification with deep learning', description: 'A graduation project in progress at Universidad del Valle, supervised by Oscar Fernando Bedoya Leiva, Ph.D., and Deisy Chaves Sánchez, Ph.D. I am classifying 10 species on the Meléndez campus with a dataset combining public sources, real campus photographs, and documented synthetic images. I will compare CNNs with transfer learning and data augmentation, validate the models with real images, and integrate the best model into an Android app with species cards.', tags: ['Research', 'Python', 'CNN', 'Transfer learning', 'TensorFlow', 'Android'] },
      { name: 'Raw-material unloading appointment management', description: 'A web application in development for Essity that replaces manual scheduling with a real-time calendar organized by warehouse and dock. It includes role-based access and reports to support operations.', tags: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'JWT', 'Power BI'] },
      { name: 'FinanzApp', description: 'A personal, multi-user finance application in development. It includes authentication, support for nine currencies, a chart dashboard, monthly and annual reports, savings goals, and budgets with alerts.', tags: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'SQLite'] },
    ],
  },
  contact: {
    label: 'Contact',
    icon: '🍹',
    title: 'Let’s talk',
    subtitle: 'Open to research and development opportunities',
    paragraphs: ['If you have an opportunity, an idea, or a project we could collaborate on, you can email me or find me on GitHub.'],
    links: [
      { label: 'Email · Gmail', url: 'mailto:annamezu65@gmail.com' },
      { label: 'Email · Universidad del Valle', url: 'mailto:ana.mezu@correounivalle.edu.co' },
      { label: 'Phone · +57 311 506 6594', url: 'tel:+573115066594' },
      { label: 'GitHub', url: 'https://github.com/444sofM' },
    ],
  },
}

export const localizedZones = { es: zonesEs, en: zonesEn }