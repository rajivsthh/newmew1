"use client"
import { useRouter } from "next/navigation"
import { LessonCard } from "@/components/courses/lesson-card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { getCourseById } from "@/lib/courses-data"
import { ArrowLeft, BookOpen, Clock, Star } from "lucide-react"

export default function CoursePage({ params }: { params: { courseId: string } }) {
  const router = useRouter()
  const course = getCourseById(params.courseId)

  if (!course) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Course Not Found</h1>
          <Button onClick={() => router.push("/courses")}>Back to Courses</Button>
        </div>
      </div>
    )
  }

  const progressPercent = (course.completedLessons / course.totalLessons) * 100

  const handleStartLesson = (lessonId: string) => {
    router.push(`/courses/${params.courseId}/lessons/${lessonId}`)
  }

  const difficultyColors = {
    beginner: "bg-green-100 text-green-800",
    intermediate: "bg-yellow-100 text-yellow-800",
    advanced: "bg-red-100 text-red-800",
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-4 mb-4">
            <Button variant="ghost" size="sm" onClick={() => router.push("/courses")}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Courses
            </Button>
          </div>

          <div className="flex items-start gap-6">
            <div className={`w-16 h-16 rounded-xl ${course.color} flex items-center justify-center text-3xl`}>
              {course.icon}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold text-primary">{course.title}</h1>
                <Badge variant="secondary" className={difficultyColors[course.difficulty]}>
                  {course.difficulty}
                </Badge>
              </div>
              <p className="text-muted-foreground text-lg mb-4">{course.description}</p>

              <div className="flex items-center gap-6 text-sm text-muted-foreground mb-4">
                <div className="flex items-center gap-1">
                  <BookOpen className="w-4 h-4" />
                  <span>{course.totalLessons} lessons</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{course.estimatedHours} hours</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4" />
                  <span>
                    {course.completedLessons}/{course.totalLessons} completed
                  </span>
                </div>
              </div>

              {course.completedLessons > 0 && (
                <div className="space-y-2 max-w-md">
                  <div className="flex justify-between text-sm">
                    <span>Course Progress</span>
                    <span>{Math.round(progressPercent)}%</span>
                  </div>
                  <Progress value={progressPercent} />
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold mb-2">Lessons</h2>
          <p className="text-muted-foreground">Complete lessons in order to unlock the next one</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {course.lessons.map((lesson) => (
            <LessonCard key={lesson.id} lesson={lesson} onStartLesson={handleStartLesson} />
          ))}
        </div>
      </main>
    </div>
  )
}
