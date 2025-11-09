export interface Workshop {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  duration: string;
  price: string;
  capacity: string;
  level: string;
  image: string;
  outcomes: string[];
  includes: string[];
  category: string;
}

export interface VideoContent {
  id: string;
  title: string;
  description: string;
  youtubeId: string;
  thumbnail: string;
  category: string;
  publishedAt: string;
  featured?: boolean;
}

export interface MediaFeature {
  id: string;
  title: string;
  outlet: string;
  url: string;
  date: string;
  description: string;
  featured?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  image: string;
}

export const workshops: Workshop[] = [
  {
    id: "science-for-the-people",
    title: "Science for the People",
    description: "A creative workshop developing entry points for mass engagement with global issues through science-informed artistic formats.",
    fullDescription: "This innovative transdisciplinary workshop bridges science communication and artistic expression, creating culturally resonant formats that make environmental and scientific knowledge accessible to diverse audiences. Based on award-winning methodologies including the 'Kangaroo Time' project, participants learn to translate complex research into compelling narratives through music, dance, and visual storytelling. Perfect for scientists, educators, artists, and communicators seeking to amplify their impact. Shortlisted as one of the Top 30 international engagement initiatives at Falling Walls Engage 2025.",
    duration: "2 days",
    price: "Contact for pricing",
    capacity: "15 participants",
    level: "All Levels",
    image: "https://placehold.co/600x400?text=Scientists+and+artists+collaborating+in+modern+creative+workspace+with+instruments",
    outcomes: [
      "Develop culturally resonant science communication strategies",
      "Create engaging artistic formats for complex topics",
      "Build skills in transdisciplinary collaboration",
      "Learn audience engagement through creative expression",
      "Design inclusive and critical dialogues",
      "Strengthen community-academia partnerships"
    ],
    includes: [
      "Creative toolkit and templates",
      "Access to multimedia resources",
      "Collaborative project framework",
      "Performance and presentation opportunities",
      "Certificate of participation",
      "Ongoing community network access"
    ],
    category: "Science Communication"
  },
  {
    id: "creative-research-translation",
    title: "Creative Research Translation",
    description: "Transform academic research into engaging content through music, dance, and multimedia storytelling.",
    fullDescription: "Learn the methodology behind viral science communication successes like 'Kangaroo Time' (145k+ views, 250+ media outlets). This intensive workshop teaches researchers and academics how to reinterpret their work through creative mediums, developing skills in music composition, choreography, video production, and narrative development. Participants leave with concrete strategies and tools to make their research accessible and engaging to broader audiences.",
    duration: "3 days", 
    price: "Contact for pricing",
    capacity: "12 participants",
    level: "Intermediate",
    image: "https://placehold.co/600x400?text=Researcher+creating+music+video+with+professional+recording+equipment+and+dance+choreography",
    outcomes: [
      "Master creative translation techniques",
      "Develop multimedia storytelling skills", 
      "Create compelling research narratives",
      "Build confidence in creative expression",
      "Learn video and music production basics",
      "Establish sustainable outreach practices"
    ],
    includes: [
      "Production software access",
      "Template library for multiple mediums",
      "Individual project mentorship",
      "Media distribution guidance",
      "Certificate of completion",
      "Alumni network participation"
    ],
    category: "Creative Practice"
  },
  {
    id: "transdisciplinary-collaboration",
    title: "Transdisciplinary Innovation",
    description: "Foster meaningful collaboration between academia, arts, and community through structured co-creation processes.",
    fullDescription: "Based on successful partnerships with institutions like ANU and community organizations, this workshop provides frameworks for building effective transdisciplinary teams. Participants learn to navigate different disciplinary languages, establish shared goals, and create sustainable collaboration models. The program includes case studies from real projects, hands-on team-building exercises, and development of concrete collaboration agreements.",
    duration: "1 day",
    price: "Contact for pricing", 
    capacity: "20 participants",
    level: "All Levels",
    image: "https://placehold.co/600x400?text=Diverse+team+of+academics+artists+and+community+members+in+collaborative+brainstorming+session",
    outcomes: [
      "Build effective transdisciplinary teams",
      "Navigate interdisciplinary communication",
      "Create sustainable partnership models",
      "Develop shared project frameworks", 
      "Learn conflict resolution in diverse teams",
      "Establish ongoing collaboration systems"
    ],
    includes: [
      "Collaboration toolkit and templates",
      "Partnership agreement templates",
      "Communication strategy guides",
      "Follow-up partnership development", 
      "Certificate of participation",
      "Access to collaboration network"
    ],
    category: "Collaboration"
  }
];

export const videoContent: VideoContent[] = [
  {
    id: "kangaroo-time",
    title: "Kangaroo Time - Dance Your PhD Winner",
    description: "Award-winning science communication through dance and music, translating kangaroo behavior research.",
    youtubeId: "RoSYO3fApEc",
    thumbnail: "https://placehold.co/400x300?text=Kangaroo+Time+dance+video+thumbnail+with+researcher+in+creative+performance",
    category: "Science Communication",
    publishedAt: "2024",
    featured: true
  },
  {
    id: "anu-commencement",
    title: "ANU Commencement Address - Emcee",
    description: "Serving as emcee for the 2025 ANU Commencement ceremony, celebrating academic achievement.",
    youtubeId: "14Auu3wNWPE",
    thumbnail: "https://placehold.co/400x300?text=WELI+as+emcee+at+ANU+graduation+ceremony+with+academic+regalia",
    category: "Academic Events",
    publishedAt: "2025",
    featured: true
  },
  {
    id: "science-week-dance",
    title: "National Science Week Sci-Dance 2024",
    description: "Engaging public audiences with science through dance performance during National Science Week.",
    youtubeId: "ZUZkLnTioLQ",
    thumbnail: "https://placehold.co/400x300?text=Science+dance+performance+on+stage+with+colorful+lighting+and+audience",
    category: "Public Engagement",
    publishedAt: "2024",
    featured: false
  },
  {
    id: "three-minute-thesis",
    title: "3-Minute Thesis - Music Guest",
    description: "Providing musical accompaniment for the ANU 3-Minute Thesis competition.",
    youtubeId: "E4wfpJE6KHo",
    thumbnail: "https://placehold.co/400x300?text=Musical+performance+at+academic+competition+with+instruments+and+stage",
    category: "Academic Events", 
    publishedAt: "2024",
    featured: false
  },
  {
    id: "etologia-seminar",
    title: "Encontro Anual de Etologia - Opening Seminar",
    description: "Keynote presentation at the Brazilian Annual Ethology Meeting on innovative research methods.",
    youtubeId: "8LenhwNCyb4",
    thumbnail: "https://placehold.co/400x300?text=Conference+presentation+with+researcher+presenting+to+academic+audience",
    category: "Academic Presentations",
    publishedAt: "2024",
    featured: false
  }
];

export const mediaFeatures: MediaFeature[] = [
  {
    id: "science-magazine",
    title: "Kangaroo research wins Dance Your PhD contest",
    outlet: "Science Magazine",
    url: "https://www.science.org/content/article/kangaroo-research-wins-dance-phd-contest",
    date: "2024",
    description: "Coverage of the award-winning 'Kangaroo Time' project and its impact on science communication.",
    featured: true
  },
  {
    id: "the-guardian",
    title: "Australian scientist celebrates identity through dance",
    outlet: "The Guardian",
    url: "https://www.theguardian.com/science/2024/feb/27/kangaroo-time-anu-scientist-global-science-prize-aaas-dance-your-phd-competition",
    date: "2024",
    description: "Feature story on using creative expression to make science accessible and celebrate cultural identity.",
    featured: true
  },
  {
    id: "abc-news",
    title: "Academic alchemy: Kangaroo thesis turns into hip-hop dance video",
    outlet: "ABC News",
    url: "https://www.abc.net.au/news/2024-02-28/act-weli-anu-academic-dance-your-phd-kangaroo-time-socialisation/103519188",
    date: "2024",
    description: "In-depth look at the creative process behind transforming academic research into engaging content.",
    featured: true
  },
  {
    id: "npr-morning",
    title: "Kangaroo Time wins the annual Dance Your PhD contest",
    outlet: "NPR Morning Edition",
    url: "https://www.npr.org/2024/03/05/1235911164/kangaroo-time-wins-the-annual-dance-your-phd-contest-in-australia",
    date: "2024",
    description: "Radio feature discussing the intersection of science and creative expression.",
    featured: false
  },
  {
    id: "falling-walls",
    title: "Top 30 International Engagement Initiative",
    outlet: "Falling Walls Engage",
    url: "https://falling-walls.com/falling-walls-science-summit/science-summit-2025/falling-walls-engage",
    date: "2025",
    description: "Recognition as one of the world's most innovative science engagement approaches.",
    featured: true
  }
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Dr. Anna-Sophie Jürgens",
    role: "Researcher",
    company: "Popsicule-CPAS, ANU",
    content: "Working with WELI on transdisciplinary projects has opened up entirely new ways of thinking about science communication. The Science for the People workshop methodology is revolutionary.",
    rating: 5,
    image: "https://placehold.co/300x300?text=Professional+headshot+of+female+academic+researcher+in+university+setting"
  },
  {
    id: "2",
    name: "Simon Clews",
    role: "Theatre Director",
    company: "Independent Artist",
    content: "The collaborative approach WELI brings to creative projects is exceptional. The workshops provide concrete tools for bridging academic and artistic worlds.",
    rating: 5,
    image: "https://placehold.co/300x300?text=Professional+portrait+of+male+theatre+director+in+creative+studio+space"
  },
  {
    id: "3",
    name: "Workshop Participant",
    role: "PhD Researcher",
    company: "Various Universities",
    content: "The Creative Research Translation workshop completely changed how I think about sharing my work. I now have confidence and practical skills to reach beyond academic audiences.",
    rating: 5,
    image: "https://placehold.co/300x300?text=Young+researcher+in+casual+academic+setting+with+books+and+laptop"
  }
];

export const workshopCategories = [
  "All",
  "Science Communication",
  "Creative Practice", 
  "Collaboration"
];

export const videoCategories = [
  "All",
  "Science Communication",
  "Academic Events", 
  "Public Engagement",
  "Academic Presentations"
];