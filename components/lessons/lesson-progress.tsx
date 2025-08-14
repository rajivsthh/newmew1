"use client"

import { Progress } from "@/components/ui/progress"
import { CheckCircle, Circle } from "lucide-react"

interface LessonProgressProps {
  currentStep: number
  totalSteps: number
}

const stepLabels = ["Watch", "Learn", "Practice", "Quiz", "Complete"]

export function LessonProgress({ currentStep, totalSteps }: LessonProgressProps) {
  const progressPercent = ((currentStep + 1) / totalSteps) * 100

  return (
    <div className="space-y-4">
      <div className="flex justify-between text-sm">
        <span>Lesson Progress</span>
        <span>{Math.round(progressPercent)}% Complete</span>
      </div>
      <Progress value={progressPercent} className="h-2" />

      <div className="flex justify-between items-center">
        {stepLabels.map((label, index) => (
          <div key={index} className="flex flex-col items-center gap-1">
            {index <= currentStep ? (
              <CheckCircle className="w-5 h-5 text-green-600" />
            ) : (
              <Circle className="w-5 h-5 text-muted-foreground" />
            )}
            <span className={`text-xs ${index <= currentStep ? "text-foreground" : "text-muted-foreground"}`}>
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
