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
}

export interface MediaFeature {
  id: string;
  title: string;
  outlet: string;
  url: string;
  date: string;
  description: string;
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
    id: "leadership-essentials",
    title: "Leadership Essentials",
    description: "Master the fundamentals of effective leadership and team management in today's dynamic workplace.",
    fullDescription: "This comprehensive leadership workshop is designed for emerging and existing leaders who want to enhance their leadership capabilities. You'll learn essential leadership principles, communication strategies, team motivation techniques, and decision-making frameworks that drive results. Our interactive approach includes real-world case studies, role-playing exercises, and personalized feedback to ensure you can immediately apply what you learn.",
    duration: "2 days",
    price: "$899",
    capacity: "12 participants",
    level: "Intermediate",
    image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/43f16a81-6bfb-43e5-b4ac-a73aa0ae2158.png",
    outcomes: [
      "Develop authentic leadership presence and confidence",
      "Master effective communication and active listening skills",
      "Learn to motivate and engage team members",
      "Create actionable strategies for conflict resolution",
      "Build decision-making frameworks for complex situations",
      "Establish clear vision and goal-setting processes"
    ],
    includes: [
      "Comprehensive leadership assessment",
      "Digital workbook and templates",
      "30-day follow-up coaching session",
      "Certificate of completion",
      "Access to exclusive leadership resources"
    ],
    category: "Leadership"
  },
  {
    id: "digital-marketing-mastery",
    title: "Digital Marketing Mastery",
    description: "Learn cutting-edge digital marketing strategies to grow your business and reach your target audience effectively.",
    fullDescription: "In this hands-on digital marketing workshop, you'll discover the latest strategies and tools that successful businesses use to dominate their markets online. From social media marketing and content creation to SEO optimization and paid advertising, you'll gain practical skills that you can implement immediately. This workshop is perfect for business owners, marketing professionals, and entrepreneurs looking to boost their online presence and drive measurable results.",
    duration: "3 days",
    price: "$1,299",
    capacity: "15 participants",
    level: "All Levels",
    image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/f5db1f9e-4c51-4ae4-9a1f-321315bf7eed.png",
    outcomes: [
      "Create compelling content strategies that engage audiences",
      "Master social media marketing across all major platforms",
      "Implement SEO strategies for higher search rankings",
      "Design and optimize paid advertising campaigns",
      "Analyze marketing data and metrics for better ROI",
      "Build automated marketing funnels that convert"
    ],
    includes: [
      "Marketing strategy template library",
      "Access to premium marketing tools (3-month trial)",
      "Personal marketing audit and recommendations",
      "Certificate of completion",
      "Lifetime access to our marketing community"
    ],
    category: "Marketing"
  },
  {
    id: "project-management-pro",
    title: "Project Management Professional",
    description: "Master advanced project management methodologies and tools to deliver successful projects on time and budget.",
    fullDescription: "This intensive project management workshop covers both traditional and agile methodologies, giving you the flexibility to manage any type of project effectively. You'll learn industry-standard tools and techniques used by top project managers worldwide. The curriculum includes risk management, stakeholder communication, resource allocation, and quality assurance. Perfect for professionals seeking to enhance their project management skills or pursue PMP certification.",
    duration: "4 days",
    price: "$1,599",
    capacity: "10 participants",
    level: "Advanced",
    image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/c81d509a-fd83-471b-8401-5ee5d12c6d1e.png",
    outcomes: [
      "Master both Waterfall and Agile project methodologies",
      "Learn advanced risk assessment and mitigation strategies",
      "Develop effective stakeholder communication plans",
      "Create realistic project timelines and budgets",
      "Implement quality assurance processes",
      "Prepare for PMP certification exam"
    ],
    includes: [
      "PMP exam prep materials",
      "Project management software licenses",
      "Template library for all project phases",
      "Individual coaching sessions",
      "Certificate with PDU credits",
      "Access to project management tools"
    ],
    category: "Management"
  },
  {
    id: "team-building-excellence",
    title: "Team Building Excellence",
    description: "Build high-performing teams through proven strategies for collaboration, communication, and trust-building.",
    fullDescription: "Transform your team's dynamics with this engaging and interactive team building workshop. Designed for teams of all sizes and industries, this program focuses on building trust, improving communication, and creating a culture of collaboration. Through team challenges, communication exercises, and trust-building activities, your team will develop stronger relationships and improved working dynamics that translate directly to better business results.",
    duration: "1 day",
    price: "$599",
    capacity: "20 participants",
    level: "All Levels",
    image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/a960a779-f74f-456c-a23b-94df1b0292d0.png",
    outcomes: [
      "Strengthen trust and communication within teams",
      "Develop effective collaboration strategies",
      "Learn conflict resolution techniques",
      "Improve team decision-making processes",
      "Create shared goals and accountability systems",
      "Build lasting professional relationships"
    ],
    includes: [
      "Team assessment and analysis",
      "Customized team building activities",
      "Communication style analysis",
      "Follow-up team development plan",
      "Certificate of participation",
      "Access to team building resources"
    ],
    category: "Team Development"
  },
  {
    id: "sales-excellence",
    title: "Sales Excellence Bootcamp",
    description: "Accelerate your sales performance with advanced techniques for prospecting, presenting, and closing deals.",
    fullDescription: "This high-energy sales workshop is designed to transform your sales approach and dramatically improve your results. You'll learn the psychology of selling, advanced prospecting techniques, compelling presentation skills, and proven closing strategies. Whether you're new to sales or a seasoned professional, this bootcamp will give you the tools and confidence to exceed your sales targets consistently.",
    duration: "2 days",
    price: "$799",
    capacity: "16 participants",
    level: "All Levels",
    image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/7b213b54-e95e-4d70-b032-ae94842b7812.png",
    outcomes: [
      "Master advanced prospecting and lead generation",
      "Develop compelling sales presentations",
      "Learn proven closing techniques and objection handling",
      "Understand customer psychology and buying behavior",
      "Create effective sales funnels and processes",
      "Build long-term customer relationships"
    ],
    includes: [
      "Sales toolkit and templates",
      "CRM setup and training",
      "Role-play exercises and feedback",
      "Sales performance tracking tools",
      "Certificate of completion",
      "90-day sales coaching support"
    ],
    category: "Sales"
  },
  {
    id: "innovation-creativity",
    title: "Innovation & Creative Problem Solving",
    description: "Unlock your creative potential and learn systematic approaches to innovation and problem-solving.",
    fullDescription: "Innovation is the key to staying competitive in today's rapidly changing business environment. This workshop will teach you proven methodologies for generating creative solutions, thinking outside the box, and implementing innovative ideas effectively. You'll learn design thinking principles, brainstorming techniques, and how to create a culture of innovation within your organization. Perfect for leaders, entrepreneurs, and anyone looking to enhance their creative problem-solving abilities.",
    duration: "2 days",
    price: "$749",
    capacity: "14 participants",
    level: "All Levels",
    image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/622cfa28-594f-4741-a3b8-0da591119a9c.png",
    outcomes: [
      "Master design thinking and innovation methodologies",
      "Develop creative problem-solving frameworks",
      "Learn to generate and evaluate innovative ideas",
      "Create systems for continuous innovation",
      "Build creative confidence and overcome mental blocks",
      "Implement innovation strategies in your organization"
    ],
    includes: [
      "Innovation toolkit and worksheets",
      "Access to creativity assessment tools",
      "Digital resource library",
      "Follow-up innovation challenge",
      "Certificate of completion",
      "Creative thinking exercises and games"
    ],
    category: "Innovation"
  }
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    role: "Operations Manager",
    company: "TechCorp Solutions",
    content: "The Leadership Essentials workshop completely transformed how I manage my team. The practical tools and strategies I learned have helped me become a more confident and effective leader. My team's productivity has increased by 40% since implementing what I learned.",
    rating: 5,
    image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/19792e31-5d78-436b-b20b-d8d8b2b64ba5.png"
  },
  {
    id: "2",
    name: "Michael Chen",
    role: "Marketing Director",
    company: "Growth Dynamics",
    content: "The Digital Marketing Mastery course exceeded all my expectations. Within 3 months of completing the workshop, we saw a 200% increase in our online leads and a 150% boost in social media engagement. The ROI was incredible!",
    rating: 5,
    image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/695b05c6-c9a7-432c-a766-318cc3a74d02.png"
  },
  {
    id: "3",
    name: "Emily Rodriguez",
    role: "Project Manager",
    company: "Innovation Labs",
    content: "As someone preparing for PMP certification, this workshop was invaluable. The instructor's real-world experience and practical approach made complex concepts easy to understand. I passed my PMP exam on the first try!",
    rating: 5,
    image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/982251d2-7049-476b-80a8-1c7ebb64b369.png"
  },
  {
    id: "4",
    name: "David Thompson",
    role: "Sales Team Lead",
    company: "Premier Solutions",
    content: "The Sales Excellence Bootcamp doubled my closing rate within 6 weeks. The psychological insights and practical techniques were game-changing. My team adopted these methods and our quarterly results exceeded targets by 180%.",
    rating: 5,
    image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/5aa8cfcb-c553-4b7a-994f-eb5aeefe0559.png"
  },
  {
    id: "5",
    name: "Lisa Park",
    role: "HR Director",
    company: "Future Enterprises",
    content: "The Team Building Excellence workshop helped us resolve long-standing communication issues. Our employee satisfaction scores improved dramatically, and we've seen a significant reduction in turnover. Highly recommended!",
    rating: 5,
    image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/6035721a-a38c-4cd8-b896-58f8c5ceb933.png"
  },
  {
    id: "6",
    name: "Robert Kim",
    role: "Innovation Manager",
    company: "Creative Solutions Inc",
    content: "The Innovation & Creative Problem Solving workshop opened up new ways of thinking for our entire team. We've implemented several breakthrough ideas that came directly from the techniques we learned. Our innovation pipeline is stronger than ever.",
    rating: 5,
    image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/f7f3ad45-6347-4e22-b580-6c373b68ca3a.png"
  }
];

export const workshopCategories = [
  "All",
  "Leadership",
  "Marketing",
  "Management",
  "Team Development",
  "Sales",
  "Innovation"
];