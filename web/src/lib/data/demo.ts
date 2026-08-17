// Demo data for Path of Raga Music School - used when Supabase is not configured

export const SCHOOL = {
  name: "Path of Raga",
  tagline: "Sitar & Sarod \u00b7 Bay Area \u00b7 Fremont",
  description:
    "A Bay Area Indian classical music school based in Fremont, California, offering instruction in Sitar and Sarod rooted in the guru-shishya tradition.",
  address: "Fremont, CA",
  phone: "(510) 555-0123",
  email: "info@pathofraga.com",
  social: {
    youtube: "https://youtube.com/@pathofraga",
    instagram: "https://instagram.com/pathofraga",
    facebook: "https://facebook.com/pathofraga",
  },
} as const;

/**
 * The lineage is a property of the school, not of one teacher — both teachers
 * and the /teachers page render it from here.
 */
export const LINEAGE = [
  "Ustad Allauddin Khan",
  "Pandit Nikhil Banerjee",
  "Pandit Partho Chatterjee",
  "Guruji (Path of Raga)",
];

export interface TeacherProfile {
  slug: string;
  name: string;
  title: string;
  instrument: "Sitar" | "Sarod" | "Sitar & Sarod";
  bio: string[];
  credentials: { label: string; value: string }[];
  lineage: string[];
  /** True while awaiting real details from the school — renders a notice. */
  isPlaceholder?: boolean;
}

export const TEACHERS: TeacherProfile[] = [
  {
  slug: "guruji",
  name: "Guruji",
  title: "Founder & Head Instructor",
  instrument: "Sitar & Sarod",
  bio: [
    "With over three decades of dedication to the sitar and the rich Hindustani classical tradition, our Guruji brings the depth of the guru-shishya parampara to the Bay Area. Trained under the legendary masters of the Maihar gharana, his journey spans intimate gurukul sessions in India to concert stages across the world.",
    "His approach blends the rigor of traditional talim with modern pedagogical insight, ensuring each student \u2014 whether a complete beginner or an advancing performer \u2014 receives personalized guidance rooted in centuries of musical wisdom.",
    "Beyond performance, Guruji is committed to preserving and transmitting the living heritage of Indian classical music. Every lesson at Path of Raga is a link in an unbroken chain of knowledge that stretches back through generations of master musicians.",
  ],
  credentials: [
    { label: "Years Teaching", value: "30+" },
    { label: "Tradition", value: "Maihar Gharana" },
    { label: "Training", value: "Traditional Gurukul" },
    { label: "Performances", value: "500+" },
    { label: "Students Taught", value: "200+" },
    { label: "Countries", value: "12" },
  ],
  lineage: LINEAGE,
  },
  {
    slug: "teacher-two",
    name: "Second Teacher",
    title: "Instructor",
    instrument: "Sarod",
    // PLACEHOLDER — awaiting real details from the school.
    bio: [
      "This profile is a placeholder. Biography, training, and lineage details for our second instructor will be published here shortly.",
    ],
    credentials: [],
    lineage: LINEAGE,
    isPlaceholder: true,
  },
];

/** The lead teacher — used by the homepage feature strip. */
export const TEACHER = TEACHERS[0];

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
      "Learning sitar at Path of Raga has been transformative. Guruji's patience and deep knowledge of ragas opened a world I never knew existed. Every lesson feels like a meditation.",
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
      "Five years in, and I\u2019m still discovering new depths. The emphasis on composition and performance preparation sets Path of Raga apart from any other school I\u2019ve seen.",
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
      "I grew up listening to sitar music but never imagined I\u2019d play it myself. Path of Raga made that dream real. The trial lesson convinced me on day one.",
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

export const DEMO_CONCERTS = [
  {
    id: "c1",
    title: "Evening of Ragas \u2014 Raga Yaman & Raga Bhairav",
    date: "2026-04-18",
    time: "7:00 PM",
    venue: "Fremont Community Hall",
    address: "3375 Country Dr, Fremont, CA 94536",
    performer: "Guruji",
    instrument: "Sitar" as const,
    description: "An intimate evening concert exploring the contrasting moods of Raga Yaman (evening serenity) and Raga Bhairav (morning devotion). Accompanied by tabla.",
    ticketPrice: 25,
    isFree: false,
    status: "upcoming" as const,
  },
  {
    id: "c2",
    title: "Spring Recital \u2014 Path of Raga Students Perform",
    date: "2026-05-10",
    time: "3:00 PM",
    venue: "Niles Discovery Church",
    address: "36600 Niles Blvd, Fremont, CA 94536",
    performer: "Path of Raga Students",
    instrument: "Sitar & Sarod" as const,
    description: "Annual spring recital showcasing student progress across all levels. Beginner to advanced performances followed by a group jugalbandi.",
    ticketPrice: 0,
    isFree: true,
    status: "upcoming" as const,
  },
  {
    id: "c3",
    title: "Sarod Night \u2014 Raga Marwa at Sunset",
    date: "2026-06-21",
    time: "6:30 PM",
    venue: "Bay Area Indian Cultural Center",
    address: "1281 Lakeside Dr, Sunnyvale, CA 94085",
    performer: "Guruji",
    instrument: "Sarod" as const,
    description: "A special summer solstice concert featuring Raga Marwa, the raga of the setting sun. Deep listening in an intimate acoustic setting.",
    ticketPrice: 30,
    isFree: false,
    status: "upcoming" as const,
  },
  {
    id: "c4",
    title: "Guru Purnima Celebration",
    date: "2026-07-11",
    time: "5:00 PM",
    venue: "Path of Raga Studio, Fremont",
    address: "Fremont, CA",
    performer: "Guruji & Students",
    instrument: "Sitar & Sarod" as const,
    description: "A sacred celebration honoring the guru-shishya tradition. Performances, offerings, and community gathering to mark this auspicious day.",
    ticketPrice: 0,
    isFree: true,
    status: "upcoming" as const,
  },
  {
    id: "c5",
    title: "Winter Solstice Sitar Recital",
    date: "2025-12-21",
    time: "6:00 PM",
    venue: "Fremont Community Hall",
    address: "3375 Country Dr, Fremont, CA 94536",
    performer: "Guruji",
    instrument: "Sitar" as const,
    description: "An evening of introspective ragas marking the longest night. Featured Raga Darbari Kanada and Raga Malkauns.",
    ticketPrice: 20,
    isFree: false,
    status: "past" as const,
  },
  {
    id: "c6",
    title: "Annual Concert 2025 \u2014 A Year in Ragas",
    date: "2025-11-15",
    time: "4:00 PM",
    venue: "Smith Center, Ohlone College",
    address: "43600 Mission Blvd, Fremont, CA 94539",
    performer: "Guruji & Students",
    instrument: "Sitar & Sarod" as const,
    description: "The flagship annual concert celebrating a year of learning. Full program with student and guru performances.",
    ticketPrice: 15,
    isFree: false,
    status: "past" as const,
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

// `photoCategory` maps onto PhotoCategory in lib/types.ts and decides where an
// image surfaces: Student -> /students montage, Event -> hero carousel.
export const GALLERY_IMAGES = [
  { id: "g1", caption: "Sitar resting against jali lattice wall", category: "Instruments" as const, photoCategory: "General" as const, isAiGenerated: true, src: "/images/hero-bg.svg" },
  { id: "g2", caption: "Morning raga session", category: "Teaching" as const, photoCategory: "General" as const, isAiGenerated: true, src: "/images/teacher-bg.svg" },
  // g3/g6 are abstract background art, NOT event photography. They were tagged
  // Event and so won the hero carousel ahead of the real performance images —
  // the reason the homepage looked like a dark gradient. Now unplaced.
  { id: "g3", caption: "Annual concert at Fremont community hall", category: "Performance" as const, photoCategory: "General" as const, isAiGenerated: true, src: "/images/gallery-performance.svg" },
  { id: "g4", caption: "Sarod close-up with morning light", category: "Instruments" as const, photoCategory: "General" as const, isAiGenerated: true, src: "/images/gallery-sarod.svg" },
  { id: "g5", caption: "Hand-written swar notation", category: "Teaching" as const, photoCategory: "General" as const, isAiGenerated: true, src: "/images/approach-bg.svg" },
  { id: "g6", caption: "Tanpura in California light", category: "Events" as const, photoCategory: "General" as const, isAiGenerated: true, src: "/images/cta-bg.svg" },
  { id: "g7", caption: "Student recital, spring showcase", category: "Performance" as const, photoCategory: "Student" as const, isAiGenerated: true, src: "/images/carousel/student-recital.webp" },
  { id: "g8", caption: "Ensemble on stage under the lamps", category: "Performance" as const, photoCategory: "Event" as const, isAiGenerated: true, src: "/images/carousel/stage-ensemble.webp" },
  { id: "g9", caption: "Evening concert, full hall", category: "Events" as const, photoCategory: "Event" as const, isAiGenerated: true, src: "/images/carousel/concert-hall.webp" },
  { id: "g10", caption: "Practice circle with the teacher", category: "Teaching" as const, photoCategory: "Student" as const, isAiGenerated: true, src: "/images/carousel/practice-circle.webp" },
];

/**
 * Fallback slides for the homepage hero carousel, used until an admin uploads
 * photos tagged `Event`. Generated with Nano Banana Pro; the prompts that
 * produced them live alongside in /images/carousel/carousel-prompts.json so
 * they can be regenerated or restyled.
 */
export const CAROUSEL_SLIDES = [
  { id: "c1", src: "/images/carousel/stage-ensemble.webp", alt: "Musicians performing together on a lamp-lit stage" },
  { id: "c2", src: "/images/carousel/practice-circle.webp", alt: "Students practising with their teacher" },
  { id: "c3", src: "/images/carousel/student-recital.webp", alt: "A student performing at a recital" },
  { id: "c4", src: "/images/carousel/concert-hall.webp", alt: "An evening concert before a full hall" },
];

/**
 * Glossary of Hindustani classical terms. Intentionally empty — the school
 * will supply authoritative definitions; the page renders its empty state.
 */
export const GLOSSARY_TERMS: { term: string; definition: string; letter: string }[] = [];

/**
 * Instrument reference. Descriptions and histories are awaiting the school's
 * own copy rather than invented text; the page renders empty states.
 */
export const INSTRUMENTS = [
  {
    slug: "sitar",
    name: "Sitar",
    tagline: "The long-necked lute of Hindustani classical music",
    image: "/images/instruments/sitar-plate.webp",
    description: "",
    history: "",
  },
  {
    slug: "sarod",
    name: "Sarod",
    tagline: "Fretless, resonant, and deeply vocal in character",
    image: "/images/instruments/sarod-plate.webp",
    description: "",
    history: "",
  },
];

/** Mission statement — lifted onto the homepage from the retired /vision tab. */
export const MISSION = {
  heading: "Our Mission",
  statement:
    "To carry the guru-shishya parampara forward in the Bay Area — teaching sitar and sarod not as a syllabus to be completed, but as a living tradition to be inhabited.",
  body: [
    "Path of Raga exists to give serious students a genuine path into Hindustani classical music. We teach in the traditional manner — one student, one teacher, listening before playing — while meeting people where they are: beginners, returning players, and performers alike.",
    "Every lesson is a link in an unbroken chain that reaches back through generations of master musicians. Our commitment is to pass that chain on intact.",
  ],
};
