export type Role = "student" | "alumni" | "admin";
export type VerificationStatus = "not_attempted" | "pending" | "verified" | "gold";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar: string;
  department?: string;
  year?: number;
  username: string;
}

export interface Student {
  id: string;
  name: string;
  email: string;
  username: string;
  avatar: string;
  department: string;
  year: number;
  skills: string[];
  verificationStatus: VerificationStatus;
  verificationScore?: number;
  projects: Project[];
  github?: string;
  bio: string;
  referralsReceived: number;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  link?: string;
  image?: string;
}

export interface ScoreHistory {
  id: string;
  date: string;
  score: number;
  status: string;
}

export interface Referral {
  id: string;
  studentName: string;
  alumniName: string;
  date: string;
  status: string;
}

export const mockCurrentUser: User = {
  id: "u1",
  name: "Alex Johnson",
  email: "alex@university.edu",
  role: "student",
  avatar: "",
  department: "Computer Science",
  year: 2024,
  username: "alexjohnson",
};

export const mockStudents: Student[] = [
  {
    id: "s1",
    name: "Alex Johnson",
    email: "alex@university.edu",
    username: "alexjohnson",
    avatar: "",
    department: "Computer Science",
    year: 2024,
    skills: ["React", "TypeScript", "Node.js", "Python", "Machine Learning"],
    verificationStatus: "verified",
    verificationScore: 87,
    bio: "Full-stack developer passionate about building scalable web applications and ML systems.",
    referralsReceived: 3,
    github: "https://github.com/alexj",
    projects: [
      { id: "p1", title: "EcoTrack", description: "Carbon footprint tracking app with real-time analytics", tags: ["React", "Node.js", "MongoDB"] },
      { id: "p2", title: "StudyBuddy AI", description: "AI-powered study companion using GPT-4", tags: ["Python", "FastAPI", "OpenAI"] },
      { id: "p3", title: "CampusEats", description: "Food delivery platform for university campus", tags: ["React Native", "Firebase"] },
    ],
  },
  {
    id: "s2",
    name: "Sarah Chen",
    email: "sarah@university.edu",
    username: "sarahchen",
    avatar: "",
    department: "Data Science",
    year: 2025,
    skills: ["Python", "TensorFlow", "SQL", "Tableau", "R"],
    verificationStatus: "gold",
    verificationScore: 95,
    bio: "Data scientist with a focus on NLP and predictive modeling.",
    referralsReceived: 7,
    github: "https://github.com/sarahc",
    projects: [
      { id: "p4", title: "SentimentScope", description: "Real-time social media sentiment analyzer", tags: ["Python", "NLP", "React"] },
      { id: "p5", title: "PredictHealth", description: "Health outcome prediction using patient data", tags: ["TensorFlow", "Flask"] },
    ],
  },
  {
    id: "s3",
    name: "Marcus Williams",
    email: "marcus@university.edu",
    username: "marcusw",
    avatar: "",
    department: "Software Engineering",
    year: 2024,
    skills: ["Java", "Spring Boot", "AWS", "Docker", "Kubernetes"],
    verificationStatus: "verified",
    verificationScore: 82,
    bio: "Backend engineer focused on distributed systems and cloud infrastructure.",
    referralsReceived: 2,
    projects: [
      { id: "p6", title: "CloudSync", description: "Multi-cloud file synchronization service", tags: ["Java", "AWS", "Docker"] },
    ],
  },
  {
    id: "s4",
    name: "Priya Patel",
    email: "priya@university.edu",
    username: "priyap",
    avatar: "",
    department: "Computer Science",
    year: 2025,
    skills: ["Flutter", "Dart", "Firebase", "Figma", "UI/UX"],
    verificationStatus: "pending",
    bio: "Mobile developer and UI/UX enthusiast crafting delightful user experiences.",
    referralsReceived: 1,
    projects: [
      { id: "p7", title: "MoodBoard", description: "Collaborative mood board app for designers", tags: ["Flutter", "Firebase"] },
      { id: "p8", title: "FitTrack", description: "Fitness tracking with social challenges", tags: ["Flutter", "Dart"] },
    ],
  },
  {
    id: "s5",
    name: "James Liu",
    email: "james@university.edu",
    username: "jamesl",
    avatar: "",
    department: "Cybersecurity",
    year: 2024,
    skills: ["Python", "Network Security", "Ethical Hacking", "Linux"],
    verificationStatus: "not_attempted",
    bio: "Cybersecurity enthusiast with CTF competition experience.",
    referralsReceived: 0,
    projects: [
      { id: "p9", title: "SecureVault", description: "End-to-end encrypted password manager", tags: ["Python", "Cryptography"] },
    ],
  },
  {
    id: "s6",
    name: "Emily Rodriguez",
    email: "emily@university.edu",
    username: "emilyr",
    avatar: "",
    department: "Data Science",
    year: 2024,
    skills: ["Python", "PyTorch", "Computer Vision", "OpenCV"],
    verificationStatus: "gold",
    verificationScore: 92,
    bio: "Computer vision researcher with publications in top conferences.",
    referralsReceived: 5,
    github: "https://github.com/emilyr",
    projects: [
      { id: "p10", title: "VisionAid", description: "Assistive technology for visually impaired using CV", tags: ["Python", "PyTorch", "OpenCV"] },
      { id: "p11", title: "PlantDoc", description: "Plant disease detection from leaf images", tags: ["TensorFlow", "React"] },
    ],
  },
];

export const mockScoreHistory: ScoreHistory[] = [
  { id: "h1", date: "2024-01-15", score: 65, status: "Failed" },
  { id: "h2", date: "2024-03-20", score: 78, status: "Passed" },
  { id: "h3", date: "2024-06-10", score: 87, status: "Verified" },
];

export const mockDashboardStats = {
  student: {
    skillsAdded: 5,
    projects: 3,
    verificationStatus: "verified" as VerificationStatus,
    referralsReceived: 3,
  },
  alumni: {
    totalStudents: 156,
    verifiedStudents: 89,
    referralsSent: 24,
  },
  admin: {
    totalUsers: 1243,
    verifiedStudents: 567,
    pendingReviews: 34,
    totalReferrals: 189,
  },
};
