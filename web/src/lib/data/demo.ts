// Demo data for Kalpanik Music School - used when Supabase is not configured

export const SCHOOL = {
  name: "Kalpanik",
  tagline: "Sitar & Sarod \u00b7 Bay Area \u00b7 Fremont",
  description:
    "A Bay Area Indian classical music school based in Fremont, California, offering instruction in Sitar and Sarod rooted in the guru-shishya tradition.",
  address: "Fremont, CA",
  phone: "(510) 555-0123",
  email: "info@kalpanik.com",
  social: {
    youtube: "https://youtube.com/@kalpanik",
    instagram: "https://instagram.com/kalpanik",
    facebook: "https://facebook.com/kalpanik",
  },
} as const;

export const TEACHER = {
  name: "Guruji",
  title: "Founder & Head Instructor",
  bio: [
    "With over three decades of dedication to the sitar and the rich Hindustani classical tradition, our Guruji brings the depth of the guru-shishya parampara to the Bay Area. Trained under the legendary masters of the Maihar gharana, his journey spans intimate gurukul sessions in India to concert stages across the world.",
    "His approach blends the rigor of traditional talim with modern pedagogical insight, ensuring each student \u2014 whether a complete beginner or an advancing performer \u2014 receives personalized guidance rooted in centuries of musical wisdom.",
    "Beyond performance, Guruji is committed to preserving and transmitting the living heritage of Indian classical music. Every lesson at Kalpanik is a link in an unbroken chain of knowledge that stretches back through generations of master musicians.",
  ],
  credentials: [
    { label: "Years Teaching", value: "30+" },
    { label: "Tradition", value: "Maihar Gharana" },
    { label: "Training", value: "Traditional Gurukul" },
    { label: "Performances", value: "500+" },
    { label: "Students Taught", value: "200+" },
    { label: "Countries", value: "12" },
  ],
  lineage: [
    "Ustad Allauddin Khan",
    "Pt. Ravi Shankar / Ustad Ali Akbar Khan",
    "Guruji's Guru",
    "Guruji (Kalpanik)",
  ],
};

export const DEMO_STUDENTS = [
  { initial: "A", instrument: "Sitar", level: "Intermediate", city: "Fremont", years: 3 },
  { initial: "P", instrument: "Sarod", level: "Beginner", city: "San Jose", years: 1 },
  { initial: "M", instrument: "Sitar", level: "Advanced", city: "Palo Alto", years: 5 },
  { initial: "D", instrument: "Sarod", level: "Intermediate", city: "Sunnyvale", years: 2 },
  { initial: "F", instrument: "Sitar", level: "Beginner", city: "Fremont", years: 1 },
  { initial: "R", instrument: "Sitar", level: "Intermediate", city: "Oakland", years: 4 },
  { initial: "S", instrument: "Sarod", level: "Advanced", city: "Berkeley", years: 6 },
  { initial: "K", instrument: "Sitar", level: "Beginner", city: "Milpitas", years: 1 },
];

export const DEMO_TESTIMONIALS = [
  {
    name: "Arjun",
    instrument: "Sitar" as const,
    level: "Intermediate",
    city: "Fremont",
    years: 3,
    quote:
      "Learning sitar at Kalpanik has been transformative. Guruji's patience and deep knowledge of ragas opened a world I never knew existed. Every lesson feels like a meditation.",
    rating: 5,
  },
  {
    name: "Priya",
    instrument: "Sarod" as const,
    level: "Beginner",
    city: "San Jose",
    years: 1,
    quote:
      "As a complete beginner, I was nervous about starting sarod. But the structured approach \u2014 from shruti to swara to raga \u2014 made the journey feel natural and rewarding.",
    rating: 5,
  },
  {
    name: "Mei",
    instrument: "Sitar" as const,
    level: "Advanced",
    city: "Palo Alto",
    years: 5,
    quote:
      "Five years in, and I\u2019m still discovering new depths. The emphasis on composition and performance preparation sets Kalpanik apart from any other school I\u2019ve seen.",
    rating: 5,
  },
  {
    name: "David",
    instrument: "Sarod" as const,
    level: "Intermediate",
    city: "Sunnyvale",
    years: 2,
    quote:
      "A software engineer in Fremont who found stillness through Raga Yaman. The evening sessions are the highlight of my week \u2014 pure mindfulness through music.",
    rating: 5,
  },
  {
    name: "Fatima",
    instrument: "Sitar" as const,
    level: "Beginner",
    city: "Fremont",
    years: 1,
    quote:
      "My daughter and I both take lessons. The community here is warm, diverse, and genuinely passionate about keeping this tradition alive.",
    rating: 5,
  },
  {
    name: "Ravi",
    instrument: "Sitar" as const,
    level: "Advanced",
    city: "Oakland",
    years: 6,
    quote:
      "Guruji doesn\u2019t just teach notes \u2014 he teaches the soul of the music. His lineage chart on the wall reminds us we\u2019re part of something much bigger.",
    rating: 5,
  },
  {
    name: "Sunita",
    instrument: "Sarod" as const,
    level: "Intermediate",
    city: "Berkeley",
    years: 3,
    quote:
      "The online lessons work surprisingly well. Guruji\u2019s ear catches every subtle nuance, even through a screen. Flexible scheduling made it possible for me.",
    rating: 4,
  },
  {
    name: "Kiran",
    instrument: "Sitar" as const,
    level: "Beginner",
    city: "Milpitas",
    years: 1,
    quote:
      "I grew up listening to sitar music but never imagined I\u2019d play it myself. Kalpanik made that dream real. The trial lesson convinced me on day one.",
    rating: 5,
  },
];

export const DEMO_CLASS_SLOTS = [
  {
    id: "1",
    instrument: "Sitar" as const,
    level: "Beginner",
    day: "Monday",
    time: "6:00 PM",
    duration: 60,
    format: "In-Person" as const,
    maxStudents: 4,
    enrolled: 3,
  },
  {
    id: "2",
    instrument: "Sarod" as const,
    level: "Intermediate",
    day: "Wednesday",
    time: "7:00 PM",
    duration: 60,
    format: "Online" as const,
    maxStudents: 3,
    enrolled: 2,
  },
  {
    id: "3",
    instrument: "Sitar" as const,
    level: "Advanced",
    day: "Friday",
    time: "5:30 PM",
    duration: 90,
    format: "In-Person" as const,
    maxStudents: 2,
    enrolled: 2,
  },
  {
    id: "4",
    instrument: "Sitar" as const,
    level: "Intermediate",
    day: "Tuesday",
    time: "6:30 PM",
    duration: 60,
    format: "Online" as const,
    maxStudents: 4,
    enrolled: 1,
  },
  {
    id: "5",
    instrument: "Sarod" as const,
    level: "Beginner",
    day: "Thursday",
    time: "7:00 PM",
    duration: 60,
    format: "In-Person" as const,
    maxStudents: 4,
    enrolled: 2,
  },
  {
    id: "6",
    instrument: "Sitar" as const,
    level: "Beginner",
    day: "Saturday",
    time: "10:00 AM",
    duration: 60,
    format: "In-Person" as const,
    maxStudents: 5,
    enrolled: 4,
  },
];

export const DEMO_VIDEOS = [
  {
    id: "v1",
    title: "Raga Yaman - Evening Meditation",
    thumbnail: "/images/placeholder-video.svg",
    duration: "12:34",
    views: "2.3K",
    date: "2024-01-15",
    category: "Performance" as const,
    featured: true,
  },
  {
    id: "v2",
    title: "Beginner Sitar - First Lesson Preview",
    thumbnail: "/images/placeholder-video.svg",
    duration: "8:22",
    views: "5.1K",
    date: "2024-02-10",
    category: "Lesson Preview" as const,
    featured: false,
  },
  {
    id: "v3",
    title: "Annual Concert Highlights 2024",
    thumbnail: "/images/placeholder-video.svg",
    duration: "45:10",
    views: "1.8K",
    date: "2024-03-22",
    category: "Concert" as const,
    featured: false,
  },
  {
    id: "v4",
    title: "Understanding Raga Bhairav",
    thumbnail: "/images/placeholder-video.svg",
    duration: "15:45",
    views: "3.2K",
    date: "2024-04-05",
    category: "Raga" as const,
    featured: false,
  },
  {
    id: "v5",
    title: "Sarod Basics - Holding & Posture",
    thumbnail: "/images/placeholder-video.svg",
    duration: "10:11",
    views: "4.5K",
    date: "2024-05-18",
    category: "Lesson Preview" as const,
    featured: false,
  },
];

export const PRICING_TIERS = [
  {
    name: "Trial Lesson",
    price: 30,
    period: "",
    description: "Experience a one-on-one session to discover your musical path",
    features: ["60-minute private session", "Instrument orientation", "Level assessment", "No commitment"],
    highlighted: false,
  },
  {
    name: "Monthly Plan",
    price: 200,
    period: "/mo",
    description: "Weekly lessons with consistent progress tracking",
    features: ["4 lessons per month", "Personalized curriculum", "Practice recordings", "Email support"],
    highlighted: true,
  },
  {
    name: "Quarterly Plan",
    price: 540,
    period: "/quarter",
    description: "Commit to your raga journey with savings",
    features: [
      "12 lessons over 3 months",
      "Save $60 vs monthly",
      "Priority scheduling",
      "Performance opportunity",
    ],
    highlighted: false,
  },
  {
    name: "Annual Plan",
    price: 1920,
    period: "/year",
    description: "The deepest immersion for dedicated students",
    features: [
      "48 lessons per year",
      "Save $480 vs monthly",
      "Concert participation",
      "Recording session included",
    ],
    highlighted: false,
  },
];

export const CURRICULUM_LEVELS = [
  {
    level: "Beginner",
    subtitle: "Shruti & Swara Foundation",
    duration: "6\u201312 months",
    topics: [
      "Instrument holding, posture, and tuning",
      "Shruti (microtonal awareness) exercises",
      "Basic swara patterns (Sa Re Ga Ma Pa Dha Ni)",
      "Simple alaap in Raga Yaman and Bhupali",
      "Rhythm fundamentals \u2014 Teentaal (16 beats)",
      "Introduction to the guru-shishya tradition",
    ],
  },
  {
    level: "Intermediate",
    subtitle: "Raga & Composition",
    duration: "1\u20133 years",
    topics: [
      "Detailed raga exploration (Yaman, Bhairav, Todi, Marwa)",
      "Alaap development \u2014 slow, medium, and fast passages",
      "Jod and Jhala techniques",
      "Composition (Gat) in Vilambit and Drut laya",
      "Taan patterns and ornamental techniques",
      "Multiple taal cycles (Ektaal, Jhaptaal, Rupak)",
    ],
  },
  {
    level: "Advanced",
    subtitle: "Composition & Performance",
    duration: "3+ years",
    topics: [
      "Advanced raga grammar and rare ragas",
      "Original composition and improvisation",
      "Jugalbandi (duet) practice",
      "Stage performance preparation",
      "Recording techniques and presentation",
      "Teaching methodology for passing the tradition forward",
    ],
  },
];

export const JOURNEY_STAGES = [
  { name: "Shruti", description: "Developing the ear \u2014 learning to hear and feel microtonal intervals" },
  { name: "Swara", description: "Mastering the notes \u2014 building technical fluency on your instrument" },
  { name: "Raga", description: "Understanding melodic frameworks \u2014 the soul of Indian classical music" },
  { name: "Composition", description: "Creating within tradition \u2014 composing gats and developing personal voice" },
  { name: "Performance", description: "Sharing the music \u2014 stage presence, improvisation, and audience connection" },
];

export const COMMUNITY_STATS = {
  countries: 8,
  ageGroups: "12\u201368",
  yearsExperience: "0\u201315",
  activeStudents: 45,
};

export const GALLERY_IMAGES = [
  { id: "g1", caption: "Sitar resting against jali lattice wall", category: "Instruments" as const, isAiGenerated: true, src: "/images/hero-bg.svg" },
  { id: "g2", caption: "Morning raga session", category: "Teaching" as const, isAiGenerated: true, src: "/images/teacher-bg.svg" },
  { id: "g3", caption: "Annual concert at Fremont community hall", category: "Performance" as const, isAiGenerated: true, src: "/images/gallery-performance.svg" },
  { id: "g4", caption: "Sarod close-up with morning light", category: "Instruments" as const, isAiGenerated: true, src: "/images/gallery-sarod.svg" },
  { id: "g5", caption: "Hand-written swar notation", category: "Teaching" as const, isAiGenerated: true, src: "/images/approach-bg.svg" },
  { id: "g6", caption: "Tanpura in California light", category: "Events" as const, isAiGenerated: true, src: "/images/cta-bg.svg" },
];
