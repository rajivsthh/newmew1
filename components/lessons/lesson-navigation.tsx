"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import type { Lesson } from "@/lib/courses-data"
import { ArrowLeft, ArrowRight, CheckCircle } from "lucide-react"

interface LessonNavigationProps {
  courseId: string
  currentLessonId: string
  nextLesson?: Lesson
  onComplete: () => void
  isCompleted: boolean
}

export function LessonNavigation({
  courseId,
  currentLessonId,
  nextLesson,
  onComplete,
  isCompleted,
}: LessonNavigationProps) {
  const router = useRouter()

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-center justify-between">
          <Button variant="outline" onClick={() => router.push(`/courses/${courseId}`)}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Course
          </Button>

          <div className="flex items-center gap-3">
            {isCompleted && (
              <div className="flex items-center gap-2 text-green-600">
                <CheckCircle className="w-5 h-5" />
                <span className="font-medium">Completed</span>
              </div>
            )}

            {nextLesson ? (
              <Button onClick={() => router.push(`/courses/${courseId}/lessons/${nextLesson.id}`)}>
                Next Lesson
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button onClick={() => router.push(`/courses/${courseId}`)}>
                Course Complete
                <CheckCircle className="w-4 h-4 ml-2" />
              </Button>
            )}
          </div>
        </div>

        {nextLesson && (
          <div className="mt-4 p-4 bg-slate-50 rounded-lg">
            <h4 className="font-medium mb-1">Up Next:</h4>
            <p className="text-sm text-muted-foreground">{nextLesson.title}</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
