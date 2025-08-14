export interface Achievement {
  id: string
  title: string
  description: string
  icon: string
  category: "learning" | "streak" | "social" | "mastery" | "special"
  requirement: number
  currentProgress: number
  isUnlocked: boolean
  unlockedAt?: Date
  xpReward: number
  rarity: "common" | "rare" | "epic" | "legendary"
}

export interface UserStats {
  totalXP: number
  level: number
  currentStreak: number
  longestStreak: number
  lessonsCompleted: number
  coursesCompleted: number
  totalStudyTime: number // in minutes
  achievementsUnlocked: number
  joinedDate: Date
}

export const achievementsData: Achievement[] = [
  // Learning Achievements
  {
    id: "first-lesson",
    title: "Creative Spark",
    description: "Complete your first Photoshop lesson",
    icon: "🎨",
    category: "learning",
    requirement: 1,
    currentProgress: 1,
    isUnlocked: true,
    unlockedAt: new Date("2024-01-16"),
    xpReward: 50,
    rarity: "common",
  },
  {
    id: "lesson-master",
    title: "Design Enthusiast",
    description: "Complete 10 Photoshop lessons",
    icon: "📸",
    category: "learning",
    requirement: 10,
    currentProgress: 3,
    isUnlocked: false,
    xpReward: 200,
    rarity: "rare",
  },
  {
    id: "course-graduate",
    title: "Photoshop Graduate",
    description: "Complete your first Photoshop course",
    icon: "🎓",
    category: "learning",
    requirement: 1,
    currentProgress: 0,
    isUnlocked: false,
    xpReward: 500,
    rarity: "epic",
  },
  {
    id: "skill-collector",
    title: "Skill Collector",
    description: "Complete 50 lessons across all courses",
    icon: "🏆",
    category: "learning",
    requirement: 50,
    currentProgress: 3,
    isUnlocked: false,
    xpReward: 1000,
    rarity: "legendary",
  },

  // Streak Achievements
  {
    id: "streak-starter",
    title: "Creative Consistency",
    description: "Maintain a 3-day learning streak",
    icon: "🔥",
    category: "streak",
    requirement: 3,
    currentProgress: 3,
    isUnlocked: true,
    unlockedAt: new Date("2024-01-18"),
    xpReward: 100,
    rarity: "common",
  },
  {
    id: "week-warrior",
    title: "Creative Streak Master",
    description: "Maintain a 7-day learning streak",
    icon: "⚡",
    category: "streak",
    requirement: 7,
    currentProgress: 7,
    isUnlocked: true,
    unlockedAt: new Date("2024-01-22"),
    xpReward: 300,
    rarity: "rare",
  },
  {
    id: "month-master",
    title: "Design Dedication",
    description: "Maintain a 30-day learning streak",
    icon: "💎",
    category: "streak",
    requirement: 30,
    currentProgress: 12,
    isUnlocked: false,
    xpReward: 1000,
    rarity: "legendary",
  },

  // Mastery Achievements
  {
    id: "photo-editor",
    title: "Photo Editing Pro",
    description: "Complete the Photo Editing & Retouching course",
    icon: "📷",
    category: "mastery",
    requirement: 1,
    currentProgress: 0,
    isUnlocked: false,
    xpReward: 400,
    rarity: "rare",
  },
  {
    id: "digital-artist",
    title: "Digital Art Master",
    description: "Complete the Digital Art & Painting course",
    icon: "🖌️",
    category: "mastery",
    requirement: 1,
    currentProgress: 0,
    isUnlocked: false,
    xpReward: 600,
    rarity: "epic",
  },
  {
    id: "compositing-wizard",
    title: "Compositing Wizard",
    description: "Complete the Compositing & Special Effects course",
    icon: "✨",
    category: "mastery",
    requirement: 1,
    currentProgress: 0,
    isUnlocked: false,
    xpReward: 800,
    rarity: "epic",
  },
  {
    id: "ui-designer",
    title: "UI Design Expert",
    description: "Complete the Web & UI Design course",
    icon: "💻",
    category: "mastery",
    requirement: 1,
    currentProgress: 0,
    isUnlocked: false,
    xpReward: 500,
    rarity: "rare",
  },

  // Special Achievements
  {
    id: "early-bird",
    title: "Morning Creator",
    description: "Complete a lesson before 9 AM",
    icon: "🌅",
    category: "special",
    requirement: 1,
    currentProgress: 0,
    isUnlocked: false,
    xpReward: 150,
    rarity: "rare",
  },
  {
    id: "night-owl",
    title: "Night Designer",
    description: "Complete a lesson after 10 PM",
    icon: "🦉",
    category: "special",
    requirement: 1,
    currentProgress: 1,
    isUnlocked: true,
    unlockedAt: new Date("2024-01-20"),
    xpReward: 150,
    rarity: "rare",
  },
  {
    id: "speed-learner",
    title: "Speed Learner",
    description: "Complete 3 lessons in one day",
    icon: "⚡",
    category: "special",
    requirement: 3,
    currentProgress: 1,
    isUnlocked: false,
    xpReward: 250,
    rarity: "epic",
  },
  {
    id: "perfectionist",
    title: "Perfectionist",
    description: "Score 100% on 5 lesson quizzes",
    icon: "🎯",
    category: "special",
    requirement: 5,
    currentProgress: 2,
    isUnlocked: false,
    xpReward: 300,
    rarity: "epic",
  },
]

export const defaultUserStats: UserStats = {
  totalXP: 980,
  level: 4,
  currentStreak: 12,
  longestStreak: 15,
  lessonsCompleted: 3,
  coursesCompleted: 0,
  totalStudyTime: 180, // 3 hours
  achievementsUnlocked: 4,
  joinedDate: new Date("2024-01-15"),
}

// Helper functions
export function calculateLevel(xp: number): number {
  return Math.floor(xp / 250) + 1
}

export function getXPForNextLevel(currentLevel: number): number {
  return currentLevel * 250
}

export function getRarityColor(rarity: Achievement["rarity"]): string {
  switch (rarity) {
    case "common":
      return "bg-gray-100 text-gray-800 border-gray-300"
    case "rare":
      return "bg-emerald-100 text-emerald-800 border-emerald-300"
    case "epic":
      return "bg-purple-100 text-purple-800 border-purple-300"
    case "legendary":
      return "bg-yellow-100 text-yellow-800 border-yellow-300"
    default:
      return "bg-gray-100 text-gray-800 border-gray-300"
  }
}

export function getCategoryColor(category: Achievement["category"]): string {
  switch (category) {
    case "learning":
      return "bg-emerald-500"
    case "streak":
      return "bg-red-500"
    case "social":
      return "bg-blue-500"
    case "mastery":
      return "bg-purple-500"
    case "special":
      return "bg-yellow-500"
    default:
      return "bg-gray-500"
  }
}
