const ICONS = {
  book: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
  star: '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="#FACC15" stroke="#FACC15" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  chevronLeft: '‹',
  chevronRight: '›',
  bell: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>',
  calendar: '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>',
  clock: '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  monitor: '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/></svg>',
  mapPin: '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
  users: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  upload: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>',
  user: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
};



const courses = [
  { 
    id: "1", 
    title: "Advanced React & TypeScript Development", 
    description: "Learn advanced patterns, hooks, and TypeScript integration for building scalable web applications.", 
    category: "Development", 
    topic: "React", 
    price: 299, 
    rating: 4.9, 
    instructor: "Martin Mango", 
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=250&fit=crop" 
  },
  { 
    id: "2", 
    title: "TypeScript Fundamentals for Web Developers", 
    description: "Master TypeScript from basics to advanced concepts for type-safe JavaScript development.", 
    category: "Development", 
    topic: "TypeScript", 
    price: 249, 
    rating: 4.8, 
    instructor: "Ryan Dricetti", 
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=250&fit=crop" 
  },
  { 
    id: "3", 
    title: "Python for Data Science", 
    description: "Learn Python programming with a focus on data analysis and machine learning applications.", 
    category: "Data Science", 
    topic: "Python", 
    price: 329, 
    rating: 4.7, 
    instructor: "Roger Calzoni", 
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=250&fit=crop" 
  },
  { 
    id: "4", 
    title: "UI/UX Design with Figma", 
    description: "Create stunning user interfaces and experiences using Figma design tools.", 
    category: "Design", 
    topic: "Figma", 
    price: 199, 
    rating: 4.9, 
    instructor: "Dan Philips", 
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=250&fit=crop" 
  },
  { 
    id: "5", 
    title: "JavaScript for Business Applications", 
    description: "Build business tools and applications using modern JavaScript techniques.", 
    category: "Business", 
    topic: "JavaScript", 
    price: 279, 
    rating: 4.6, 
    instructor: "Martin Mango", 
    image: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=400&h=250&fit=crop" 
  },
  { 
    id: "6", 
    title: "Machine Learning Fundamentals", 
    description: "Introduction to machine learning algorithms and practical implementations.", 
    category: "Data Science", 
    topic: "Machine Learning", 
    price: 399, 
    rating: 4.9, 
    instructor: "Ryan Dricetti", 
    image: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400&h=250&fit=crop" 
  },
  { 
    id: "7", 
    title: "Node.js Backend Development", 
    description: "Build scalable server-side applications with Node.js and Express.", 
    category: "Development", 
    topic: "Node.js", 
    price: 299, 
    rating: 4.8, 
    instructor: "Roger Calzoni", 
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=250&fit=crop" 
  },
  { 
    id: "8", 
    title: "Digital Marketing Analytics", 
    description: "Learn to analyze marketing data and make data-driven business decisions.", 
    category: "Marketing", 
    topic: "Analytics", 
    price: 229, 
    rating: 4.5, 
    instructor: "Dan Philips", 
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=250&fit=crop" 
  },
  { 
    id: "9", 
    title: "Complete UI/UX Design Course", 
    description: "Comprehensive course covering all aspects of user interface and user experience design.", 
    category: "Design", 
    topic: "UIUX", 
    price: 349, 
    rating: 4.9, 
    instructor: "Martin Mango", 
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=250&fit=crop" 
  },
  { 
    id: "10", 
    title: "Digital Marketing Strategy", 
    description: "Build powerful campaigns with real data and master digital marketing fundamentals.", 
    category: "Marketing", 
    topic: "Digital Marketing", 
    price: 269, 
    rating: 4.7, 
    instructor: "Dan Philips", 
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=250&fit=crop" 
  }
];

const heroSlides = [
  { 
    title: "Start learning something new today", 
    subtitle: "Explore a wide range of expert-led courses in design, development, TypeScript, and more. Find the skills you need to grow your career and learn at your own pace.", 
    cta: "Browse Courses", 
    gradient: "gradient-1" 
  },
  { 
    title: "Pick up where you left off", 
    subtitle: "Your learning journey is already in progress. Continue your enrolled courses, track your progress, and stay on course toward completing your goals.", 
    cta: "Start Learning", 
    gradient: "gradient-2" 
  },
  { 
    title: "Learn together, grow faster", 
    subtitle: "Join a community of learners and grow together.", 
    cta: "Learn More", 
    gradient: "gradient-3" 
  },
];


const categories = ["Development", "Design", "Business", "Data Science", "Marketing"];

const topicCategoryMap = {
  "React": "Development",
  "TypeScript": "Development",
  "Python": "Data Science",
  "UIUX": "Design",
  "Figma": "Design",
  "JavaScript": "Business",
  "Node.js": "Development",
  "Machine Learning": "Data Science",
  "Analytics": "Marketing",
  "Digital Marketing": "Marketing"
};

const topics = Object.keys(topicCategoryMap);
