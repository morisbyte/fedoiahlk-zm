import { Artwork, TechProject, JourneyStep, Achievement, LearningItem, Testimonial } from '../types';

export const ARTWORKS_DATA: Artwork[] = [
  {
    id: 'art-custom-1',
    title: 'Divine Calligraphy on Easel (La ilaha illallah)',
    category: 'Arabic Calligraphy',
    description: 'A magnificent textured canvas displayed on a wooden easel, featuring classical Arabic calligraphy in gold leaf and ivory impasto swirls.',
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1200&q=80',
    year: '2026',
    featured: true,
    medium: 'Gold leaf & textured impasto on canvas',
    dimensions: '30 x 40 inches',
  },
  {
    id: 'art-custom-2',
    title: 'Textured Earth & Calligraphy Masterpiece',
    category: 'Arabic Calligraphy',
    description: 'An exquisite layered abstract landscape in rich chocolate brown, warm beige, and ivory, featuring elegant Arabic calligraphy script.',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1200&q=80',
    year: '2026',
    featured: true,
    medium: 'Mixed media impasto & acrylic on canvas',
    dimensions: '36 x 48 inches',
  },
  {
    id: 'art-1',
    title: 'Surah Al-Rahman Illuminated Folio',
    category: 'Arabic Calligraphy',
    description: 'Traditional Thuluth script rendered with gold ink accents on deep textured ivory parchment, exploring sacred geometry and divine grace.',
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1200&q=80',
    year: '2026',
    featured: true,
    medium: 'Gold leaf & ink on handmade parchment',
    dimensions: '18 x 24 inches',
  },
  {
    id: 'art-2',
    title: 'Whispers of the Serene Valley',
    category: 'Paintings',
    description: 'An impressionistic acrylic landscape capturing the morning mist over the northern mountain ranges of Pakistan with muted lavender and rose tones.',
    image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1200&q=80',
    year: '2025',
    featured: true,
    medium: 'Acrylic on canvas',
    dimensions: '24 x 36 inches',
  },
  {
    id: 'art-3',
    title: 'Ayat al-Kursi Minimalist Flow',
    category: 'Arabic Calligraphy',
    description: 'A modern contemporary interpretation of Ayat al-Kursi combining fluid modern calligraphy strokes with soft charcoal and metallic gold.',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1200&q=80',
    year: '2026',
    featured: false,
    medium: 'Digital calligraphy & mixed media',
    dimensions: 'Digital HD / Print',
  },
  {
    id: 'art-4',
    title: 'The Burden of Thought (Self-Portrait)',
    category: 'Portrait Art',
    description: 'Charcoal and graphite portrait focusing on emotional depth, introspection, and the quiet dedication of a young student scientist.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80',
    year: '2025',
    featured: true,
    medium: 'Graphite and charcoal on tinted paper',
    dimensions: '16 x 20 inches',
  },
  {
    id: 'art-5',
    title: 'Botanical Line Study & Hatching',
    category: 'Sketching',
    description: 'Precision graphite and ink cross-hatching study of flora and anatomical structures, blending botanical observation with fine sketching.',
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=80',
    year: '2026',
    featured: true,
    medium: 'Graphite & fine ink on Strathmore paper',
    dimensions: 'A3 sheet',
  },
  {
    id: 'art-6',
    title: 'Ethereal Gold & Gemstone Adornments',
    category: 'Jewellery Art',
    description: 'Original jewellery design sketches and handcrafted miniature wirework concepts inspired by Mughal motifs and modern luxury minimalism.',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1200&q=80',
    year: '2026',
    featured: true,
    medium: 'Wirework, gemstones & gouache rendering',
    dimensions: 'Custom collection',
  },
  {
    id: 'art-7',
    title: 'Kun Fayakun (Be, and it is)',
    category: 'Arabic Calligraphy',
    description: 'Dynamic Diwani script study emphasizing rhythm, balance, and spiritual resonance in ink and gold gouache.',
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=80',
    year: '2026',
    featured: false,
    medium: 'Gouache and ink on canvas board',
    dimensions: '12 x 16 inches',
  },
  {
    id: 'art-8',
    title: 'Botanical Anatomy Studies',
    category: 'Creative Experiments',
    description: 'Detailed watercolor and ink studies intersecting pre-medical botanical observation with artistic expression.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
    year: '2025',
    featured: false,
    medium: 'Watercolor & fine-liner pen',
    dimensions: 'A4 sketchbook series',
  },
];

export const TECH_PROJECTS_DATA: TechProject[] = [
  {
    id: 'tech-6',
    title: 'Aurelia Company Website',
    category: 'Web Development',
    description: 'A professional business website showcasing corporate identity, services, and brand presence.',
    technologies: ['React', 'Tailwind CSS', 'Vite', 'TypeScript'],
    highlights: [
      'Responsive design ensuring optimal viewing across desktop and mobile devices',
      'Clean, professional interface highlighting brand identity',
      'Deployed on Vercel for fast, global performance'
    ],
    link: 'https://aurelia-company.vercel.app/',
    github: '#'
  },
  {
    id: 'tech-1',
    title: 'AuraScript Digital Calligraphy Hub',
    category: 'Web Development',
    description: 'A responsive web application built to showcase Arabic calligraphy tutorials, custom commission requests, and an interactive font previewer.',
    technologies: ['React', 'Tailwind CSS', 'JavaScript', 'Vite'],
    highlights: [
      'Built a fully responsive gallery with filtering and interactive modal views',
      'Integrated custom typography styling and smooth CSS layout transitions',
      'Designed mobile-first with lightning-fast load times'
    ],
    link: '#',
    github: '#'
  },
  {
    id: 'tech-2',
    title: 'Artisan Botanicals E-Commerce Concept',
    category: 'E-Commerce',
    description: 'An elegant e-commerce prototype designed for handmade art prints, calligraphy pieces, and organic stationery with clean checkout flow simulation.',
    technologies: ['React', 'Tailwind CSS', 'State Management', 'Lucide Icons'],
    highlights: [
      'Interactive shopping cart and wishlist management',
      'Refined minimal luxury UI tailored for art collectors',
      'Optimized product grid with zoom and variant selector'
    ],
    link: '#',
    github: '#'
  },
  {
    id: 'tech-3',
    title: 'Creative Growth Meta Ads Campaign Planner',
    category: 'Meta Ads',
    description: 'A marketing strategy and budget simulation dashboard designed to plan targeted digital campaigns for creative creators and digital art workshops.',
    technologies: ['Digital Marketing', 'Data Analysis', 'UI/UX Design', 'Meta Business Suite'],
    highlights: [
      'Audience segmentation models for niche art enthusiasts',
      'Ad creative angle testing framework and copy planner',
      'ROI and engagement metric projection calculator'
    ],
    link: '#'
  },
  {
    id: 'tech-4',
    title: 'NeuroLearn Study Companion App',
    category: 'Creative Technology',
    description: 'An interactive study dashboard created for pre-medical students featuring active recall flashcards, spaced repetition timers, and anatomical diagram quizzes.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'LocalStorage API'],
    highlights: [
      'Customizable biological timer and study session tracker',
      'Clean bento-grid dashboard layout for daily productivity',
      'Dark/Light aesthetic tuning for late-night study sessions'
    ],
    link: '#',
    github: '#'
  },
  {
    id: 'tech-5',
    title: 'SecureWeb Lab: Defensive Coding & Auth Best Practices',
    category: 'Cybersecurity Learning',
    description: 'A personal documentation and interactive demonstration hub exploring fundamental web security principles, OWASP Top 10 awareness, and secure password hashing.',
    technologies: ['Node.js', 'Express', 'Security Headers', 'Educational Lab'],
    highlights: [
      'Interactive XSS and SQL injection prevention demonstration guides',
      'JWT token authentication workflow visualizations',
      'Strictly educational and ethical hacking awareness notes'
    ],
    isEducational: true,
    link: '#',
    github: '#'
  },
  {
    id: 'tech-7',
    title: 'Aurelia Company Website',
    category: 'Web Development',
    description: 'A professional business website showcasing corporate identity, services, and brand presence.',
    technologies: ['React', 'Tailwind CSS', 'Vite', 'TypeScript'],
    highlights: [
      'Responsive design ensuring optimal viewing across desktop and mobile devices',
      'Clean, professional interface highlighting brand identity',
      'Deployed on Vercel for fast, global performance'
    ],
    link: 'https://aurelia-company.vercel.app/',
    github: '#'
  }
];

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    step: 1,
    title: 'Pre-Medical Student',
    subtitle: 'Scientific Inquiry & Dedication',
    description: 'Developing a rigorous analytical mindset through biology, chemistry, and scientific inquiry at school in Pakistan.',
    iconName: 'Microscope',
    year: '2024 - Present'
  },
  {
    step: 2,
    title: 'Artist',
    subtitle: 'Visual Expression & Canvas Mastery',
    description: 'Exploring acrylics, charcoal, and watercolor to capture human emotion, nature, and storytelling through traditional art.',
    iconName: 'Palette',
    year: '2022 - Present'
  },
  {
    step: 3,
    title: 'Arabic Calligraphy Artist',
    subtitle: 'Sacred Geometry & Script',
    description: 'Mastering classical Thuluth and Diwani scripts, blending traditional ink techniques with modern aesthetic harmony.',
    iconName: 'Feather',
    year: '2023 - Present'
  },
  {
    step: 4,
    title: 'Digital Creator',
    subtitle: 'Brand Building & Visual Storytelling',
    description: 'Sharing creative processes, art tutorials, and design insights with a growing online community.',
    iconName: 'Sparkles',
    year: '2024 - Present'
  },
  {
    step: 5,
    title: 'Web Developer',
    subtitle: 'Code Meets Creativity',
    description: 'Learning HTML, CSS, JavaScript, and React to build clean, performant, and beautiful digital experiences.',
    iconName: 'Code',
    year: '2025 - Present'
  },
  {
    step: 6,
    title: 'Digital Business & Technology Learner',
    subtitle: 'E-Commerce, Meta Ads & Ethical Tech',
    description: 'Expanding into digital marketing, e-commerce strategy, AI tools, and foundational cybersecurity.',
    iconName: 'Briefcase',
    year: '2025 - Present'
  }
];

export const ACHIEVEMENTS_DATA: Achievement[] = [
  {
    id: 'ach-1',
    title: 'Inter-School Arabic Calligraphy Exhibition',
    category: 'Art Exhibition',
    issuerOrOrganization: 'Regional Educational Board, Pakistan',
    date: 'November 2025',
    description: 'Featured artist showcasing large-scale traditional Thuluth script panels highlighting cultural heritage.'
  },
  {
    id: 'ach-2',
    title: 'Young Creative Excellence Award',
    category: 'Competition',
    issuerOrOrganization: 'National Youth Arts Foundation',
    date: 'August 2025',
    description: 'Recognized for exceptional realism portraiture and innovative blend of traditional calligraphy with digital presentation.'
  },
  {
    id: 'ach-3',
    title: 'Responsive Web Design & JavaScript Essentials',
    category: 'Certification',
    issuerOrOrganization: 'freeCodeCamp & Digital Skills Academy',
    date: 'January 2026',
    description: 'Completed rigorous coursework covering modern HTML5, CSS Grid/Flexbox, JavaScript ES6+, and responsive layouts.'
  },
  {
    id: 'ach-4',
    title: 'Pre-Medical Science Honors',
    category: 'Academic',
    issuerOrOrganization: 'Academic Excellence Society',
    date: 'Annual 2024 - 2025',
    description: 'Achieved top academic standing in biology and chemistry while balancing creative arts commitments.'
  },
  {
    id: 'ach-5',
    title: 'Digital Marketing & Meta Ads Fundamentals',
    category: 'Course',
    issuerOrOrganization: 'Meta Blueprint Learning',
    date: 'February 2026',
    description: 'Completed foundational courses on campaign structures, audience targeting, and ethical ad creation.'
  }
];

export const CURRENTLY_LEARNING_DATA: LearningItem[] = [
  {
    id: 'learn-1',
    title: 'Advanced Web Development & React State',
    category: 'Technology',
    progress: 85,
    description: 'Mastering hooks, custom state architectures, component composition, and interactive UI animations with Tailwind CSS and Framer Motion.',
    keyTopics: ['React Hooks', 'Tailwind Grid Systems', 'State Management', 'API Integration']
  },
  {
    id: 'learn-2',
    title: 'UI/UX Design Systems & Figma',
    category: 'Design',
    progress: 75,
    description: 'Studying modern design tokens, typography scales, accessibility standards (WCAG), and wireframing high-end web experiences.',
    keyTopics: ['Design Tokens', 'Accessibility', 'Wireframing', 'Typography Pairing']
  },
  {
    id: 'learn-3',
    title: 'Digital Marketing & E-Commerce Funnels',
    category: 'Business',
    progress: 70,
    description: 'Understanding customer acquisition funnels, conversion rate optimization (CRO), and organic brand storytelling on social media.',
    keyTopics: ['Conversion Funnels', 'Meta Ads Strategy', 'Brand Identity', 'Copywriting']
  },
  {
    id: 'learn-4',
    title: 'Ethical Hacking & Web Security Fundamentals',
    category: 'Cybersecurity',
    progress: 60,
    description: 'Studying safe coding practices, understanding web vulnerabilities (OWASP Top 10 concepts), and network security basics in a controlled lab environment.',
    keyTopics: ['OWASP Top 10', 'Secure Authentication', 'Network Basics', 'Defensive Coding']
  },
  {
    id: 'learn-5',
    title: 'AI Tools & Creative Prompt Engineering',
    category: 'Technology',
    progress: 90,
    description: 'Leveraging AI as a collaborative assistant for brainstorming, code structuring, language learning, and artistic inspiration.',
    keyTopics: ['LLM Workflows', 'Creative Prompting', 'Code Assistance', 'Workflow Optimization']
  },
  {
    id: 'learn-6',
    title: 'Classical Islamic Calligraphy Masterclasses',
    category: 'Art',
    progress: 80,
    description: 'Refining proportions of letters (Qalam measurements), ink consistency, and traditional paper preparation under classical guidelines.',
    keyTopics: ['Qalam Proportions', 'Thuluth Script', 'Gold Leafing', 'Composition Balance']
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 'test-1',
    clientName: 'Dr. Ayesha Malik',
    location: 'Lahore, Pakistan',
    purchaseType: 'Arabic Calligraphy',
    review: 'Bisma created a breathtaking custom Thuluth script canvas for our living room. The gold leaf detailing and texture are mesmerizing. Every guest who visits asks who the artist is!',
    rating: 5,
    date: 'January 2026'
  },
  {
    id: 'test-2',
    clientName: 'Hamza Khan',
    location: 'Islamabad, Pakistan',
    purchaseType: 'Custom Painting',
    review: 'Purchased the textured abstract landscape. The quality of the impasto work and the depth of colors exceeded all my expectations. Exceptional talent and wonderful communication.',
    rating: 5,
    date: 'February 2026'
  },
  {
    id: 'test-3',
    clientName: 'Zainab Tariq',
    location: 'Karachi, Pakistan',
    purchaseType: 'Artisanal Baking',
    review: 'Ordered a custom birthday cake and artisanal pastries for our family celebration. Not only did it look like a work of art, but the taste was gourmet perfection!',
    rating: 5,
    date: 'February 2026'
  },
  {
    id: 'test-4',
    clientName: 'Omer Farooq',
    location: 'Faisalabad, Pakistan',
    purchaseType: 'Portrait Art',
    review: 'The charcoal portrait sketch captured every subtle nuance and expression with astonishing precision. Bisma is an exceptionally gifted young artist with a brilliant future.',
    rating: 5,
    date: 'December 2025'
  }
];

