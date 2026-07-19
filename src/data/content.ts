export const HLS_VIDEO_SRC =
  'https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8'

export const ROLES = ['Full Stack Developer', 'React.js Developer', 'Node.js Developer', 'Problem Solver'] as const

export const NAV_LINKS = [
  { label: 'Home', href: '/', section: 'home' },
  { label: 'Work', href: '/work', section: 'work' },
  { label: 'Resume', href: '/resume', section: 'resume' },
] as const

export const PROJECTS = [
  {
    title: 'Noor Al Amal',
    image: '/Noor-Al-Amal.jpeg',
    span: 'md:col-span-4',
    aspect: 'aspect-[4/5]',
  },
  {
    title: 'Eatsee',
    image: '/Eatsee.png',
    span: 'md:col-span-4',
    aspect: 'aspect-[4/5]',
  },
  {
    title: 'ogDoc',
    image: '/og-doc.png',
    span: 'md:col-span-4',
    aspect: 'aspect-[4/5]',
  },
  {
    title: 'Idle-Shark',
    image: '/idle-shark.png',
    span: 'md:col-span-4',
    aspect: 'aspect-[4/5]',
  },
  {
    title: 'Debt Tracker',
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&q=80',
    span: 'md:col-span-7',
    aspect: 'aspect-[16/10]',
  },
  {
    title: 'Blogify',
    image: '/blogify.png',
    span: 'md:col-span-5',
    aspect: 'aspect-[4/5]',
  },
  {
    title: 'SKYLARK',
    image: '/skylark.png',
    span: 'md:col-span-12',
    aspect: 'aspect-[16/9]',
  }
] as const

export const PROJECT_MODALS: Record<string, {
  projectType: string;
  subtitle: string;
  description: string;
  tech: string[];
  features: { icon: string; text: string }[];
  liveLink: string;
  githubLink: string;
}> = {
  'Eatsee': {
    projectType: 'Client Work',
    subtitle: 'Food Production Showcase',
    description: 'Architected and deployed a complete web solution utilizing React.js on the frontend and a Node.js/Express.js REST API backend for handling gallery updates and customer reviews.',
    tech: ['React.js', 'Tailwind CSS', 'Framer Motion', 'Node.js'],
    features: [
      { icon: '📖', text: 'Storytelling UI' },
      { icon: '🚀', text: 'GSAP ScrollTrigger' }
    ],
    liveLink: 'https://eatseefoods.com/',
    githubLink: 'https://github.com/sinanrahman/eatsee-frontend'
  },
  'Noor Al Amal': {
    projectType: 'Client Work',
    subtitle: 'Automotive Corporate Website',
    description: 'Developed a high-end, responsive corporate website for a GCC automotive group, focusing on institutional polish, a cinematic user experience, and modern aesthetics like glassmorphism and custom cursors.',
    tech: ['Node.js', 'GSAP', 'Three.js', 'Lenis'],
    features: [
      { icon: '🌐', text: 'Interactive 3D Elements' },
      { icon: '✨', text: 'Cinematic UX' }
    ],
    liveLink: 'https://sinanrahman.github.io/Noor-Al-Amal/',
    githubLink: 'https://github.com/sinanrahman/Noor-Al-Amal'
  },
  'Idle-Shark': {
    projectType: 'Client Work',
    subtitle: 'Digital Consultancy Showcase',
    description: 'Designed and developed a high-end agency website using React.js, combining GSAP, Framer Motion, Three.js, and Lenis to create a fluid, interactive, and premium digital experience.',
    tech: ['React.js', 'Tailwind CSS', 'GSAP', 'Three.js', 'Lenis'],
    features: [
      { icon: '🎬', text: 'Immersive Motion UI' },
      { icon: '🖱️', text: 'Magnetic Interactions' }
    ],
    liveLink: 'https://idle-shark.vercel.app/',
    githubLink: 'https://github.com/sinanrahman/idle-shark.git'
  },
  'Debt Tracker': {
    projectType: 'Client Work',
    subtitle: 'Retail Shop Debt Management System',
    description: 'Led end-to-end development replacing manual bookkeeping with a digital workflow; designed architecture for daily credit sales and customer tracking.',
    tech: ['Node.js', 'Express.js', 'EJS', 'MongoDB', 'Puppeteer', 'Meta WhatsApp Business API'],
    features: [
      { icon: '📱', text: 'WhatsApp Automation' },
      { icon: '📄', text: 'PDF Generation' }
    ],
    liveLink: '#',
    githubLink: '#'
  },
  'ogDoc': {
    projectType: 'Personal Project',
    subtitle: 'Real-Time Collaborative Document Editor',
    description: 'Built conflict-free multi-user document editing using Yjs CRDTs and WebSockets (sub-100ms latency); integrated WebRTC video calling and role-based permissions.',
    tech: ['React.js', 'Node.js', 'WebSockets', 'Yjs CRDTs', 'WebRTC', 'Google OAuth 2.0'],
    features: [
      { icon: '⚡', text: 'Sub-100ms Latency' },
      { icon: '🔒', text: 'Role-Based Access' }
    ],
    liveLink: '#',
    githubLink: 'https://github.com/sinanrahman/ogDoc'
  },
  'Blogify': {
    projectType: 'Personal Project',
    subtitle: 'Secure Blogging Platform',
    description: 'Engineered OWASP-compliant platform with XSS, CSRF, NoSQL injection protections and a custom rich-text parser with multiple themes and Google OAuth.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Helmet.js'],
    features: [
      { icon: '🔒', text: 'OWASP Compliant' },
      { icon: '🎨', text: 'Custom Themes' }
    ],
    liveLink: 'https://blogify-7mdx.vercel.app/',
    githubLink: 'https://github.com/shamil-tp/Blogify'
  },
  'SKYLARK': {
    projectType: 'Personal Project',
    subtitle: 'Luxury Vehicle Reservation System',
    description: 'Built a responsive vehicle reservation system with real-time booking, Razorpay payment integration, and a live admin dashboard using Chart.js and MongoDB Aggregations.',
    tech: ['Vue.js', 'Node.js', 'Express.js', 'MongoDB', 'Razorpay', 'Chart.js'],
    features: [
      { icon: '📊', text: 'Live Admin Dashboard' },
      { icon: '💳', text: 'Razorpay Payments' }
    ],
    liveLink: 'https://skylark-frontend-eqdt.onrender.com/',
    githubLink: 'https://github.com/sinanrahman/skylark'
  }
}

export const JOURNAL_ENTRIES = [
  {
    title: 'Immersive Interfaces',
    image: '/interface.jpg',
    description: 'Exploring the intersection of motion, 3D, and interactive digital experiences.',
    tags: 'GSAP · Three.js · WebGL',
  },
  {
    title: 'System Architecture',
    image: '/system.jpg',
    description: 'Going deeper into the logic, structure, and scalability behind modern applications.',
    tags: 'Node.js · MongoDB · APIs',
  },
  {
    title: 'Real-Time Experiences',
    image: '/real-time.jpg',
    description: 'Building applications that feel connected, responsive, and alive.',
    tags: 'WebSockets · Socket.io · Distributed Systems',
  },
  {
    title: 'AI-Assisted Development',
    image: '/Ai.jpg',
    description: 'Exploring how intelligent tools can improve the way software is designed and built.',
    tags: 'AI · Automation · Developer Tools',
  },
] as const

export const EXPLORATIONS = [
  {
    image: '/noor-vid.mov',
    rotation: -6,
  },
  {
    image: '/eatsee-vid.mov',
    rotation: 4,
  },
  {
    image: '/idle-vid.mov',
    rotation: -3,
  },
  {
    image: '/game-vid.mp4',
    rotation: 8,
  },
  {
    image: '/wedding-vid.mov',
    rotation: -5,
  },
] as const

export const STATS = [
  { value: '1+', label: 'Years Experience' },
  { value: '10+', label: 'Projects Done' },
  { value: '100%', label: 'Satisfied Clients' },
] as const

export const SOCIAL_LINKS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sinan-k-rahman' },
  { label: 'GitHub', href: 'https://github.com/sinanrahman/' },
] as const

export const LOADING_WORDS = ['Design', 'Create', 'Inspire'] as const

export const RESUME_DATA = {
  summary: "Full Stack Web Developer with hands-on experience building and deploying production-grade applications. Proficient in React.js, Node.js, and MongoDB, with a strong foundation in backend architecture, RESTful API design, and third-party integrations. Adept at translating realworld business requirements into scalable digital solutions.",
  education: [
    {
      degree: "Bachelor of Science in Computer Science",
      institution: "University Of Calicut, Kerala, India",
      years: "2022-2025"
    }
  ],
  skills: [
    { category: "Languages", technologies: "JavaScript, HTML5, CSS3" },
    { category: "Frameworks & Libraries", technologies: "React.js, Vue.js, Node.js, Express.js, Tailwind CSS, Bootstrap, EJS" },
    { category: "Database", technologies: "MongoDB, Mongoose" },
    { category: "Tools & Integrations", technologies: "Git, GitHub, Razorpay, WebRTC, WebSockets, Puppeteer, Google OAuth 2.0, Meta WhatsApp Business API" }
  ],
  experience: [
    {
      role: "Full Stack Developer Intern",
      company: "Fugipie Technologies",
      years: "Dec 2025 – Feb 2026",
      points: [
        "Developed responsive user interfaces using React.js and Vue.js; designed and optimized MongoDB schemas with secure Google OAuth authentication.",
        "Implemented Razorpay payment gateway with webhook verification and Meta WhatsApp Business API for automated customer messaging workflows.",
        "Applied EJS server-side rendering to enhance SEO and page load performance; maintained codebase via structured Git branching."
      ]
    }
  ],
  clientProjects: [
    {
      title: "Debt Tracker - Retail Shop Debt Management System",
      tech: "Node.js · Express.js · EJS · MongoDB · Puppeteer · Meta WhatsApp Business API",
      points: [
        "Led end-to-end development replacing manual bookkeeping with a digital workflow; designed architecture for daily credit sales and customer tracking.",
        "Automated WhatsApp debt statement delivery via Meta API, generated PDF account statements using Puppeteer, and handled complete production deployment."
      ]
    },
    {
      title: "Noor Al Amal - Auto Motive Live",
      tech: "Node.js · Gsap · Three.js · Lenis",
      points: [
        "Developed a high-end, responsive corporate website for a GCC automotive group, focusing on institutional polish, a cinematic user experience, and modern aesthetics like glassmorphism and custom cursors.",
        "Interactive 3D Elements: Integrated an undulating, interactive 3D particle network background using Three.js that dynamically responds to real-time user mouse coordinates to increase user engagement"
      ]
    },
    {
      title: "Eatsee – Food Production Live",
      tech: "React.js · Tailwind CSS · Framer Motion · Node.js",
      points: [
        "Architected and deployed a complete web solution utilizing React.js (Vite) on the frontend and a Node.js/Express.js REST API backend for handling gallery updates and customer reviews.",
        "Advanced UI & Storytelling: Engineered a unique, storytelling-driven scroll showcase to highlight signature food products using GSAP and ScrollTrigger, significantly enhancing user engagement."
      ]
    }
  ],
  personalProjects: [
    {
      title: "ogDoc - Real-Time Collaborative Document Editor",
      tech: "React.js · Node.js · WebSockets · Yjs CRDTs · WebRTC · Google OAuth 2.0",
      points: [
        "Built conflict-free multi-user document editing using Yjs CRDTs and WebSockets (sub-100ms latency); integrated WebRTC video calling and role-based permissions."
      ]
    },
    {
      title: "Blogify - Secure Blogging Platform",
      tech: "React.js · Node.js · Express.js · MongoDB · Google OAuth 2.0 · Zod · Helmet.js",
      points: [
        "Engineered OWASP-compliant platform with XSS, CSRF, NoSQL injection protections and a custom rich-text parser with multiple themes and Google OAuth."
      ]
    }
  ],
  certifications: [
    {
      title: "Full Stack Web Development",
      issuer: "TSX Labs",
      date: "December 2025",
      details: "6-month intensive programme covering modern frontend frameworks, backend development, and database systems."
    }
  ],
  languages: ["English", "Hindi", "Malayalam", "Tamil"]
}
