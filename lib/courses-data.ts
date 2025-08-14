export interface Lesson {
  id: string
  title: string
  description: string
  duration: number // in minutes
  xpReward: number
  difficulty: "beginner" | "intermediate" | "advanced"
  isCompleted: boolean
  isLocked: boolean
  videoUrl?: string
  objectives: string[]
}

export interface Course {
  id: string
  title: string
  description: string
  icon: string
  color: string
  totalLessons: number
  completedLessons: number
  estimatedHours: number
  difficulty: "beginner" | "intermediate" | "advanced"
  lessons: Lesson[]
}

export const coursesData: Course[] = [
  {
    id: "photoshop-fundamentals",
    title: "Photoshop Fundamentals",
    description: "Master the essential tools and interface of Adobe Photoshop",
    icon: "🎯",
    color: "bg-emerald-500",
    totalLessons: 10,
    completedLessons: 0,
    estimatedHours: 5,
    difficulty: "beginner",
    lessons: [
      {
        id: "interface-workspace",
        title: "Interface & Workspace Setup",
        description: "Learn to navigate Photoshop's interface and customize your workspace",
        duration: 25,
        xpReward: 50,
        difficulty: "beginner",
        isCompleted: false,
        isLocked: false,
        objectives: [
          "Understand the main interface panels",
          "Customize workspace layouts",
          "Master essential keyboard shortcuts",
        ],
      },
      {
        id: "layers-basics",
        title: "Layers & Layer Management",
        description: "Master the foundation of Photoshop - working with layers",
        duration: 30,
        xpReward: 75,
        difficulty: "beginner",
        isCompleted: false,
        isLocked: true,
        objectives: ["Create and organize layers", "Use layer blending modes", "Apply layer masks"],
      },
      {
        id: "selection-tools",
        title: "Selection Tools Mastery",
        description: "Learn all the selection tools for precise editing",
        duration: 35,
        xpReward: 100,
        difficulty: "beginner",
        isCompleted: false,
        isLocked: true,
        objectives: ["Use marquee and lasso tools", "Master the magic wand", "Refine edge selections"],
      },
      {
        id: "basic-adjustments",
        title: "Basic Color & Tone Adjustments",
        description: "Adjust brightness, contrast, and color balance",
        duration: 40,
        xpReward: 125,
        difficulty: "beginner",
        isCompleted: false,
        isLocked: true,
        objectives: ["Use levels and curves", "Adjust hue and saturation", "Apply color balance"],
      },
    ],
  },
  {
    id: "photo-editing",
    title: "Photo Editing & Retouching",
    description: "Transform ordinary photos into stunning masterpieces",
    icon: "📸",
    color: "bg-blue-500",
    totalLessons: 12,
    completedLessons: 0,
    estimatedHours: 8,
    difficulty: "intermediate",
    lessons: [
      {
        id: "healing-cloning",
        title: "Healing & Cloning Tools",
        description: "Remove unwanted objects and fix imperfections",
        duration: 40,
        xpReward: 125,
        difficulty: "intermediate",
        isCompleted: false,
        isLocked: false,
        objectives: ["Use spot healing brush", "Master clone stamp tool", "Apply content-aware fill"],
      },
      {
        id: "portrait-retouching",
        title: "Portrait Retouching",
        description: "Professional techniques for enhancing portraits",
        duration: 45,
        xpReward: 150,
        difficulty: "intermediate",
        isCompleted: false,
        isLocked: true,
        objectives: ["Smooth skin naturally", "Enhance eyes and teeth", "Adjust facial features"],
      },
      {
        id: "color-grading",
        title: "Color Grading & Mood",
        description: "Create cinematic looks and enhance photo mood",
        duration: 50,
        xpReward: 175,
        difficulty: "intermediate",
        isCompleted: false,
        isLocked: true,
        objectives: ["Apply color lookup tables", "Create custom color grades", "Match photo styles"],
      },
    ],
  },
  {
    id: "digital-art",
    title: "Digital Art & Painting",
    description: "Create stunning digital artwork from scratch",
    icon: "🎨",
    color: "bg-purple-500",
    totalLessons: 15,
    completedLessons: 0,
    estimatedHours: 12,
    difficulty: "intermediate",
    lessons: [
      {
        id: "brush-fundamentals",
        title: "Brush Tool Fundamentals",
        description: "Master the brush tool and create custom brushes",
        duration: 35,
        xpReward: 100,
        difficulty: "intermediate",
        isCompleted: false,
        isLocked: false,
        objectives: ["Understand brush settings", "Create custom brushes", "Use pressure sensitivity"],
      },
      {
        id: "digital-sketching",
        title: "Digital Sketching Techniques",
        description: "Learn to sketch and create line art digitally",
        duration: 45,
        xpReward: 150,
        difficulty: "intermediate",
        isCompleted: false,
        isLocked: true,
        objectives: ["Create clean line art", "Use gesture drawing", "Apply sketching shortcuts"],
      },
      {
        id: "color-theory",
        title: "Color Theory & Application",
        description: "Understand color relationships and create harmonious palettes",
        duration: 40,
        xpReward: 125,
        difficulty: "intermediate",
        isCompleted: false,
        isLocked: true,
        objectives: ["Apply color wheel principles", "Create color schemes", "Use color psychology"],
      },
    ],
  },
  {
    id: "compositing-effects",
    title: "Compositing & Special Effects",
    description: "Combine multiple images and create stunning visual effects",
    icon: "✨",
    color: "bg-yellow-500",
    totalLessons: 10,
    completedLessons: 0,
    estimatedHours: 7,
    difficulty: "advanced",
    lessons: [
      {
        id: "advanced-masking",
        title: "Advanced Masking Techniques",
        description: "Master complex selections and masking for composites",
        duration: 50,
        xpReward: 175,
        difficulty: "advanced",
        isCompleted: false,
        isLocked: false,
        objectives: ["Use channels for selections", "Create luminosity masks", "Apply advanced refine edge"],
      },
      {
        id: "photo-manipulation",
        title: "Photo Manipulation & Compositing",
        description: "Combine multiple photos into seamless compositions",
        duration: 60,
        xpReward: 200,
        difficulty: "advanced",
        isCompleted: false,
        isLocked: true,
        objectives: ["Match lighting and perspective", "Blend multiple exposures", "Create surreal compositions"],
      },
    ],
  },
  {
    id: "web-design",
    title: "Web & UI Design",
    description: "Design modern websites and user interfaces",
    icon: "💻",
    color: "bg-indigo-500",
    totalLessons: 8,
    completedLessons: 0,
    estimatedHours: 6,
    difficulty: "intermediate",
    lessons: [
      {
        id: "ui-design-basics",
        title: "UI Design Fundamentals",
        description: "Learn the principles of user interface design",
        duration: 45,
        xpReward: 150,
        difficulty: "intermediate",
        isCompleted: false,
        isLocked: false,
        objectives: ["Understand UI principles", "Create button and form designs", "Apply typography hierarchy"],
      },
      {
        id: "responsive-design",
        title: "Responsive Web Design",
        description: "Design websites that work on all devices",
        duration: 50,
        xpReward: 175,
        difficulty: "intermediate",
        isCompleted: false,
        isLocked: true,
        objectives: ["Design mobile-first layouts", "Create flexible grid systems", "Optimize for different screens"],
      },
    ],
  },
]

// Helper functions
export function getCourseById(courseId: string): Course | undefined {
  return coursesData.find((course) => course.id === courseId)
}

export function getLessonById(courseId: string, lessonId: string): Lesson | undefined {
  const course = getCourseById(courseId)
  return course?.lessons.find((lesson) => lesson.id === lessonId)
}

export function getNextLesson(courseId: string, currentLessonId: string): Lesson | undefined {
  const course = getCourseById(courseId)
  if (!course) return undefined

  const currentIndex = course.lessons.findIndex((lesson) => lesson.id === currentLessonId)
  if (currentIndex === -1 || currentIndex === course.lessons.length - 1) return undefined

  return course.lessons[currentIndex + 1]
}
