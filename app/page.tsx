"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { coursesData } from "@/lib/courses-data"
import { Trophy, Flame, Star, BookOpen, ArrowRight, Award, Palette } from "lucide-react"

const mockUser = {
  id: "1",
  name: "Creative Designer",
  email: "designer@example.com",
  level: 4,
  xp: 980,
  streak: 12,
}

export default function Home() {
  const router = useRouter()
  const xpToNextLevel = mockUser.level * 250 - mockUser.xp
  const progressPercent = (mockUser.xp / (mockUser.level * 250)) * 100

  const featuredCourses = coursesData.slice(0, 3)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Palette className="w-8 h-8 text-accent" />
              <h1 className="text-2xl font-display font-black text-primary">Photoshop</h1>
            </div>
            <Badge variant="outline" className="text-accent border-accent">
              <Flame className="w-4 h-4 mr-1" />
              {mockUser.streak} day streak
            </Badge>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="outline" onClick={() => router.push("/achievements")}>
              <Award className="w-4 h-4 mr-2" />
              Achievements
            </Button>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Welcome back,</p>
              <p className="font-semibold">{mockUser.name}</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid gap-6 md:grid-cols-3 mb-8">
          {/* Level Progress */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Level Progress</CardTitle>
              <Star className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Level {mockUser.level}</div>
              <Progress value={progressPercent} className="mt-2" />
              <p className="text-xs text-muted-foreground mt-2">{xpToNextLevel} XP to next level</p>
            </CardContent>
          </Card>

          {/* Total XP */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total XP</CardTitle>
              <Trophy className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockUser.xp.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">Experience points earned</p>
            </CardContent>
          </Card>

          {/* Streak */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Current Streak</CardTitle>
              <Flame className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockUser.streak} days</div>
              <p className="text-xs text-muted-foreground">You're on Fire!</p>
            </CardContent>
          </Card>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="font-display">Unleash Your Creativity Today!</CardTitle>
                <CardDescription>Choose a course to begin your Photoshop mastery journey</CardDescription>
              </div>
              <Button variant="outline" onClick={() => router.push("/courses")}>
                View All Courses
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              {featuredCourses.map((course) => (
                <Button
                  key={course.id}
                  className="h-auto p-4 flex flex-col items-start gap-2 bg-transparent hover:bg-emerald-50 border-2 hover:border-accent transition-all duration-200"
                  variant="outline"
                  onClick={() => router.push(`/courses/${course.id}`)}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{course.icon}</span>
                    <span className="font-semibold font-display">{course.title}</span>
                  </div>
                  <p className="text-sm text-muted-foreground text-left">{course.description}</p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <BookOpen className="w-3 h-3" />
                    <span>{course.totalLessons} lessons</span>
                    <span>•</span>
                    <span>{course.estimatedHours}h</span>
                  </div>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="font-display">Track Your Skills & Celebrate Achievements!</CardTitle>
                <CardDescription>Your creative journey progress and recent accomplishments</CardDescription>
              </div>
              <Button variant="outline" onClick={() => router.push("/achievements")}>
                View All Achievements
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-4">
              <div className="text-center p-4 border rounded-lg hover:border-accent transition-colors">
                <div className="text-2xl font-bold text-accent">{coursesData.length}</div>
                <p className="text-sm text-muted-foreground">Available Courses</p>
              </div>
              <div className="text-center p-4 border rounded-lg hover:border-accent transition-colors">
                <div className="text-2xl font-bold text-accent">
                  {coursesData.reduce((total, course) => total + course.totalLessons, 0)}
                </div>
                <p className="text-sm text-muted-foreground">Total Lessons</p>
              </div>
              <div className="text-center p-4 border rounded-lg hover:border-accent transition-colors">
                <div className="text-2xl font-bold text-accent">0</div>
                <p className="text-sm text-muted-foreground">Completed Lessons</p>
              </div>
              <div className="text-center p-4 border rounded-lg hover:border-accent transition-colors">
                <div className="text-2xl font-bold text-accent">5</div>
                <p className="text-sm text-muted-foreground">Achievements Earned</p>
              </div>
            </div>

            {/* Recent Achievements Preview */}
            <div className="mt-6 p-4 bg-gradient-to-r from-emerald-50 to-green-50 rounded-lg border border-emerald-200">
              <div className="flex items-center gap-2 mb-2">
                <Trophy className="w-5 h-5 text-emerald-600" />
                <span className="font-semibold text-emerald-800 font-display">Recent Achievement</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-2xl">🎨</span>
                <div>
                  <h4 className="font-semibold font-display">Creative Streak Master</h4>
                  <p className="text-sm text-muted-foreground">
                    Maintained a 12-day learning streak - Level Up Your Skills!
                  </p>
                </div>
                <Badge variant="outline" className="ml-auto border-emerald-300 text-emerald-700">
                  +400 XP
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
