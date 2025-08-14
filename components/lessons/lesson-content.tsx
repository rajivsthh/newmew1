"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import type { Lesson } from "@/lib/courses-data"
import { Play, BookOpen, Wrench, HelpCircle, Trophy, Clock } from "lucide-react"

interface LessonContentProps {
  lesson: Lesson
  currentStep: number
  onStepComplete: () => void
  isCompleted: boolean
}

export function LessonContent({ lesson, currentStep, onStepComplete, isCompleted }: LessonContentProps) {
  const [quizAnswer, setQuizAnswer] = useState("")
  const [practiceText, setPracticeText] = useState("")

  const renderStepContent = () => {
    switch (currentStep) {
      case 0: // Video Step
        return (
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Play className="w-5 h-5 text-accent" />
                <CardTitle>Watch Tutorial Video</CardTitle>
              </div>
              <CardDescription>Learn the concepts through our interactive video tutorial</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="aspect-video bg-slate-100 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <Play className="w-16 h-16 text-accent mx-auto mb-4" />
                  <p className="text-lg font-semibold">{lesson.title}</p>
                  <p className="text-muted-foreground">Tutorial Video</p>
                  <Badge variant="outline" className="mt-2">
                    <Clock className="w-3 h-3 mr-1" />
                    {lesson.duration} minutes
                  </Badge>
                </div>
              </div>
              <div className="flex justify-center">
                <Button onClick={onStepComplete} size="lg">
                  <Play className="w-4 h-4 mr-2" />
                  Start Video
                </Button>
              </div>
            </CardContent>
          </Card>
        )

      case 1: // Content Step
        return (
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-accent" />
                <CardTitle>Learn the Concepts</CardTitle>
              </div>
              <CardDescription>Understand the key concepts and techniques</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="prose max-w-none">
                <h3 className="text-lg font-semibold mb-3">What You'll Learn</h3>
                <ul className="space-y-2">
                  {lesson.objectives.map((objective, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-accent mt-1">•</span>
                      <span>{objective}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-slate-50 p-6 rounded-lg">
                <h4 className="font-semibold mb-3">Key Concepts</h4>
                <p className="text-muted-foreground mb-4">{lesson.description}</p>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <h5 className="font-medium">Tools Used</h5>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline">Selection Tool</Badge>
                      <Badge variant="outline">Transform Tool</Badge>
                      <Badge variant="outline">Edit Mode</Badge>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h5 className="font-medium">Shortcuts</h5>
                    <div className="text-sm text-muted-foreground space-y-1">
                      <div>Tab - Toggle Edit Mode</div>
                      <div>G - Grab/Move</div>
                      <div>S - Scale</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-center">
                <Button onClick={onStepComplete} size="lg">
                  Continue to Practice
                </Button>
              </div>
            </CardContent>
          </Card>
        )

      case 2: // Practice Step
        return (
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Wrench className="w-5 h-5 text-accent" />
                <CardTitle>Hands-On Practice</CardTitle>
              </div>
              <CardDescription>Apply what you've learned with guided exercises</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
                <h4 className="font-semibold mb-3 text-blue-900">Exercise: {lesson.title}</h4>
                <p className="text-blue-800 mb-4">
                  Follow along with the tutorial and practice the techniques you just learned.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm">
                      1
                    </span>
                    <span>Open Blender and create a new project</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm">
                      2
                    </span>
                    <span>Follow the steps from the video tutorial</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm">
                      3
                    </span>
                    <span>Experiment with the tools and techniques</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <Label htmlFor="practice-notes">Practice Notes (Optional)</Label>
                <Textarea
                  id="practice-notes"
                  placeholder="Write down what you learned or any questions you have..."
                  value={practiceText}
                  onChange={(e) => setPracticeText(e.target.value)}
                  rows={4}
                />
              </div>

              <div className="flex justify-center">
                <Button onClick={onStepComplete} size="lg">
                  I've Completed the Practice
                </Button>
              </div>
            </CardContent>
          </Card>
        )

      case 3: // Quiz Step
        return (
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-accent" />
                <CardTitle>Knowledge Check</CardTitle>
              </div>
              <CardDescription>Test your understanding with a quick quiz</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h4 className="font-semibold">
                  What is the primary purpose of the technique you just learned in "{lesson.title}"?
                </h4>
                <RadioGroup value={quizAnswer} onValueChange={setQuizAnswer}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="option1" id="option1" />
                    <Label htmlFor="option1">To create basic 3D shapes and objects</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="option2" id="option2" />
                    <Label htmlFor="option2">To navigate the Blender interface efficiently</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="option3" id="option3" />
                    <Label htmlFor="option3">To modify and transform existing objects</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="option4" id="option4" />
                    <Label htmlFor="option4">To render final images and animations</Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="flex justify-center">
                <Button onClick={onStepComplete} disabled={!quizAnswer} size="lg">
                  Submit Answer
                </Button>
              </div>
            </CardContent>
          </Card>
        )

      case 4: // Summary Step
        return (
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-accent" />
                <CardTitle>Lesson Complete!</CardTitle>
              </div>
              <CardDescription>Great job! You've mastered this lesson</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center py-6">
                <div className="text-6xl mb-4">🎉</div>
                <h3 className="text-2xl font-bold mb-2">Congratulations!</h3>
                <p className="text-muted-foreground mb-4">
                  You've successfully completed "{lesson.title}" and earned {lesson.xpReward} XP!
                </p>
              </div>

              <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                <h4 className="font-semibold mb-3 text-green-900">What You Accomplished</h4>
                <ul className="space-y-2 text-green-800">
                  {lesson.objectives.map((objective, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-green-600 mt-1">✓</span>
                      <span>{objective}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex justify-center">
                <Button onClick={onStepComplete} size="lg" className="bg-green-600 hover:bg-green-700">
                  Mark as Complete
                </Button>
              </div>
            </CardContent>
          </Card>
        )

      default:
        return null
    }
  }

  return <div className="space-y-6">{renderStepContent()}</div>
}
