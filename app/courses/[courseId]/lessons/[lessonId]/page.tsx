"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { getCourseById, getLessonById, getNextLesson } from "@/lib/courses-data"
import { LessonContent } from "@/components/lessons/lesson-content"
import { LessonProgress } from "@/components/lessons/lesson-progress"
import { LessonNavigation } from "@/components/lessons/lesson-navigation"
import { ArrowLeft, CheckCircle } from "lucide-react"

export default function LessonPage({ params }: { params: { courseId: string; lessonId: string } }) {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(0)
  const [isCompleted, setIsCompleted] = useState(false)
  const [showCelebration, setShowCelebration] = useState(false)

  const course = getCourseById(params.courseId)
  const lesson = getLessonById(params.courseId, params.lessonId)
  const nextLesson = getNextLesson(params.courseId, params.lessonId)

  useEffect(() => {
    if (lesson) {
      setIsCompleted(lesson.isCompleted)
    }
  }, [lesson])

  if (!course || !lesson) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Lesson Not Found</h1>
          <Button onClick={() => router.push("/courses")}>Back to Courses</Button>
        </div>
      </div>
    )
  }

  const totalSteps = 5 // Video, Content, Exercise, Quiz, Summary
  const progressPercent = ((currentStep + 1) / totalSteps) * 100

  const handleStepComplete = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      handleLessonComplete()
    }
  }

  const handleLessonComplete = () => {
    setIsCompleted(true)
    setShowCelebration(true)
    // In a real app, this would update the backend
    setTimeout(() => setShowCelebration(false), 3000)
  }

  const difficultyColors = {
    beginner: "bg-green-100 text-green-800",
    intermediate: "bg-yellow-100 text-yellow-800",
    advanced: "bg-red-100 text-red-800",
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Celebration Overlay */}
      {showCelebration && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <Card className="max-w-md mx-4 text-center">
            <CardContent className="pt-6">
              <div className="text-6xl mb-4">🎉</div>
              <h2 className="text-2xl font-bold mb-2">Lesson Complete!</h2>
              <p className="text-muted-foreground mb-4">You earned {lesson.xpReward} XP!</p>
              <div className="flex gap-2 justify-center">
                <Button onClick={() => setShowCelebration(false)}>Continue</Button>
                {nextLesson && (
                  <Button
                    variant="outline"
                    onClick={() => router.push(`/courses/${params.courseId}/lessons/${nextLesson.id}`)}
                  >
                    Next Lesson
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Header */}
      <header className="border-b bg-card sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={() => router.push(`/courses/${params.courseId}`)}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Course
              </Button>
              <div>
                <h1 className="text-xl font-bold">{lesson.title}</h1>
                <p className="text-sm text-muted-foreground">{course.title}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="secondary" className={difficultyColors[lesson.difficulty]}>
                {lesson.difficulty}
              </Badge>
              {isCompleted && <CheckCircle className="w-5 h-5 text-green-600" />}
            </div>
          </div>

          <LessonProgress currentStep={currentStep} totalSteps={totalSteps} />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <LessonContent
            lesson={lesson}
            currentStep={currentStep}
            onStepComplete={handleStepComplete}
            isCompleted={isCompleted}
          />

          <Separator className="my-8" />

          <LessonNavigation
            courseId={params.courseId}
            currentLessonId={params.lessonId}
            nextLesson={nextLesson}
            onComplete={handleLessonComplete}
            isCompleted={isCompleted}
          />
        </div>
      </main>
    </div>
  )
}
