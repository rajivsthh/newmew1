"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Clock, CheckCircle, Lock, Play } from "lucide-react"
import type { Lesson } from "@/lib/courses-data"

interface LessonCardProps {
  lesson: Lesson
  onStartLesson: (lessonId: string) => void
}

export function LessonCard({ lesson, onStartLesson }: LessonCardProps) {
  const difficultyColors = {
    beginner: "bg-green-100 text-green-800",
    intermediate: "bg-yellow-100 text-yellow-800",
    advanced: "bg-red-100 text-red-800",
  }

  return (
    <Card
      className={`transition-all duration-200 ${
        lesson.isLocked
          ? "opacity-60 cursor-not-allowed"
          : lesson.isCompleted
            ? "border-green-200 bg-green-50/50"
            : "hover:shadow-md cursor-pointer"
      }`}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <CardTitle className="text-lg">{lesson.title}</CardTitle>
              {lesson.isCompleted && <CheckCircle className="w-5 h-5 text-green-600" />}
              {lesson.isLocked && <Lock className="w-5 h-5 text-muted-foreground" />}
            </div>
            <CardDescription>{lesson.description}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{lesson.duration} min</span>
          </div>
          <Badge variant="secondary" className={difficultyColors[lesson.difficulty]}>
            {lesson.difficulty}
          </Badge>
          <div className="flex items-center gap-1">
            <span className="text-accent font-medium">+{lesson.xpReward} XP</span>
          </div>
        </div>

        <div className="space-y-2">
          <h4 className="text-sm font-medium">Learning Objectives:</h4>
          <ul className="text-sm text-muted-foreground space-y-1">
            {lesson.objectives.map((objective, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-accent mt-1">•</span>
                <span>{objective}</span>
              </li>
            ))}
          </ul>
        </div>

        <Button
          className="w-full"
          onClick={() => onStartLesson(lesson.id)}
          disabled={lesson.isLocked}
          variant={lesson.isCompleted ? "outline" : "default"}
        >
          {lesson.isLocked ? (
            <>
              <Lock className="w-4 h-4 mr-2" />
              Locked
            </>
          ) : lesson.isCompleted ? (
            <>
              <CheckCircle className="w-4 h-4 mr-2" />
              Review Lesson
            </>
          ) : (
            <>
              <Play className="w-4 h-4 mr-2" />
              Start Lesson
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  )
}
