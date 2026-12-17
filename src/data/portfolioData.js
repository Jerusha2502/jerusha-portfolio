export const PROFILE = {
  name: 'N. Jerusha',
  monogram: 'NJ',
  location: 'Bengaluru, India',
  email: 'jerushan635@gmail.com',
  linkedin: 'https://linkedin.com/in/jerusha-n-338b98321',
  roleTitle: 'Aspiring Software Developer | BCA Student',
  heroGreeting: "Hello, I'm N. Jerusha.",
  heroIntro:
    "I'm a final-year BCA student passionate about building meaningful technology solutions. I enjoy exploring software development, working with different technologies and integrating AI into applications. Through my academic projects, I've gained practical exposure to Android development and full-stack web development. I'm always eager to learn, experiment and turn ideas into useful applications.",
  summary:
    'Final-year BCA student with hands-on project experience in Android and full-stack web development; experience integrating AI (LLM) APIs; seeking an entry-level software developer role.',
  traits: ['Loyal', 'Curious', 'Adaptable', 'Detail-Oriented'],
  aboutParagraphs: [
    "I'm a final-year Bachelor of Computer Applications (BCA) student at Mount Carmel College in Bengaluru, India (2024–2027), maintaining an SGPA of 8.67 while seeking an entry-level software developer role.",
    "Known as loyal, curious, adaptable, and detail-oriented, I love turning ideas into reliable software—whether that means shaping accessible Android screens in XML or validating full-stack web transactions backed by MySQL.",
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    title: 'Languages',
    tone: 'purple',
    items: [
      { name: 'Java', icon: 'java' },
      { name: 'C', icon: 'c' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'PHP', icon: 'php' },
      { name: 'SQL', icon: 'sql' },
    ],
  },
  {
    id: 'web',
    title: 'Web',
    tone: 'blue',
    items: [
      { name: 'HTML', icon: 'html5' },
      { name: 'CSS', icon: 'css3' },
      { name: 'XML', icon: 'xml' },
    ],
  },
  {
    id: 'mobile',
    title: 'Mobile',
    tone: 'mint',
    items: [
      { name: 'Android App Development', sublabel: 'Java, XML layouts', icon: 'android' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Database',
    tone: 'coral',
    items: [
      { name: 'Node.js', icon: 'nodejs' },
      { name: 'PHP', icon: 'php' },
      { name: 'MySQL', icon: 'mysql' },
      { name: 'REST API integration', icon: null },
    ],
  },
  {
    id: 'ai',
    title: 'AI Integration',
    tone: 'lavender',
    items: [
      { name: 'Groq API (LLM API)', icon: null },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    tone: 'peach',
    items: [
      { name: 'Android Studio', icon: 'androidstudio' },
      { name: 'VS Code', icon: 'vscode' },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'orbit',
    theme: 'violet-blue',
    title: 'ORBIT – Accessibility Application',
    label: 'Academic Team Project',
    category: 'Android & AI Integration',
    tech: ['Java', 'XML', 'Android Studio', 'Groq API'],
    description:
      'An Android accessibility application helping visually impaired and cognitively challenged users access essential smartphone features.',
    highlightLabel: 'Accessibility & AI Integration',
    highlight:
      'Pairs simplified smartphone navigation with Groq LLM API-powered search responses to reduce everyday friction for users with visual or cognitive challenges.',
    contributions: [
      'Built search functionality to help users reach essential features quickly',
      'Integrated the Groq API into the search module for AI-powered responses and assistance',
      'Supported clear navigation flows to simplify everyday smartphone interactions',
    ],
    stackNotes: [
      { name: 'Java & XML', detail: 'Android activity logic and accessible UI layouts' },
      { name: 'Groq API', detail: 'LLM-powered contextual answers inside the search module' },
      { name: 'Android Studio', detail: 'Mobile development, layout inspection, and testing' },
    ],
    visualType: 'orbit',
    visualCaption: 'Concept illustration, not an actual screenshot.',
  },
  {
    id: 'donation',
    theme: 'blue-coral',
    title: 'Donation Management Website',
    label: 'Academic Team Project',
    category: 'Full-Stack Web',
    tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Node.js', 'MySQL'],
    description:
      'A full-stack donation website with donation functionality and transaction handling backed by MySQL.',
    highlightLabel: 'Fraud Detection & Transactions',
    highlight:
      'Protects donation records through a PHP-based fraud detection mechanism that flags repeated payments and unusually high donation amounts.',
    contributions: [
      'Built a PHP-based fraud detection mechanism that flags suspicious transactions',
      'Detected patterns including repeated payments and unusually high donation amounts',
      'Collaborated with teammates across design, development, and testing',
    ],
    stackNotes: [
      { name: 'HTML, CSS, JavaScript', detail: 'Responsive donor interface and client interaction' },
      { name: 'PHP & Node.js', detail: 'Server-side donation processing and fraud checks' },
      { name: 'MySQL', detail: 'Structured storage for donations and transaction history' },
    ],
    visualType: 'donation',
    visualCaption: 'Concept illustration, not an actual screenshot.',
  },
];

export const EDUCATION = [
  {
    institution: 'Mount Carmel College, Bengaluru',
    degree: 'Bachelor of Computer Applications (BCA)',
    period: '2024–2027',
    score: 'SGPA: 8.67',
    focus:
      'Building a strong foundation in programming, relational databases, full-stack web development, Android engineering, and AI coursework.',
  },
];

export const EXPERIENCE = [
  {
    role: 'Part-Time Home Tutor',
    duration: '2 Years',
    audience: 'Individual academic guidance to school students up to Grade 7',
    skills: [
      'Communication',
      'Patience',
      'Time management',
      'Concept explanation',
      'Adaptability',
    ],
    transferableNote:
      'While this is tutoring rather than corporate software experience, explaining concepts clearly, staying patient when someone is stuck, managing schedules, and adapting to each learner directly strengthen how I collaborate with teammates, debug problems, and design approachable user experiences.',
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Artificial Intelligence Course',
    issuer: 'Mount Carmel College',
  },
];

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];
