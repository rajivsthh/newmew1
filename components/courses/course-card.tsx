"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Clock, BookOpen, Star } from "lucide-react"
import type { Course } from "@/lib/courses-data"

interface CourseCardProps {
  course: Course
  onStartCourse: (courseId: string) => void
}

export function CourseCard({ course, onStartCourse }: CourseCardProps) {
  const progressPercent = (course.completedLessons / course.totalLessons) * 100
  const isStarted = course.completedLessons > 0

  const difficultyColors = {
    beginner: "bg-green-100 text-green-800",
    intermediate: "bg-yellow-100 text-yellow-800",
    advanced: "bg-red-100 text-red-800",
  }

  return (
    <Card className="h-full hover:shadow-lg transition-shadow duration-200">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-lg ${course.color} flex items-center justify-center text-2xl`}>
              {course.icon}
            </div>
            <div>
              <CardTitle className="text-lg">{course.title}</CardTitle>
              <Badge variant="secondary" className={difficultyColors[course.difficulty]}>
                {course.difficulty}
              </Badge>
            </div>
          </div>
        </div>
        <CardDescription className="mt-2">{course.description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <BookOpen className="w-4 h-4" />
            <span>{course.totalLessons} lessons</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{course.estimatedHours}h</span>
          </div>
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4" />
            <span>
              {course.completedLessons}/{course.totalLessons}
            </span>
          </div>
        </div>

        {isStarted && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Progress</span>
              <span>{Math.round(progressPercent)}%</span>
            </div>
            <Progress value={progressPercent} />
          </div>
        )}

        <Button className="w-full" onClick={() => onStartCourse(course.id)} variant={isStarted ? "default" : "outline"}>
          {isStarted ? "Continue Course" : "Start Course"}
        </Button>
      </CardContent>
    </Card>
  )
}
