// Pantalla de video de la isla (HU-18). Guarda tu video en public/media/ y escribe su ruta, p. ej.
// video: `${import.meta.env.BASE_URL}media/demo.mp4`. Si queda vacío se muestra una pantalla animada de ejemplo.
export const media = {
  title: 'Demo 444',
  video: '',
}

// Cada clave coincide con una zona interactiva de la isla.
export const zones = {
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