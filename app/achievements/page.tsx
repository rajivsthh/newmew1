"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AchievementCard } from "@/components/achievements/achievement-card"
import { StatsOverview } from "@/components/achievements/stats-overview"
import { achievementsData, defaultUserStats } from "@/lib/achievements-data"
import { ArrowLeft, Trophy, Target, Flame, Star, Award, BookOpen, Palette } from "lucide-react"

export default function AchievementsPage() {
  const router = useRouter()
  const [selectedCategory, setSelectedCategory] = useState<string>("all")

  const unlockedAchievements = achievementsData.filter((a) => a.isUnlocked)
  const inProgressAchievements = achievementsData.filter((a) => !a.isUnlocked && a.currentProgress > 0)
  const lockedAchievements = achievementsData.filter((a) => !a.isUnlocked && a.currentProgress === 0)

  const filteredAchievements = achievementsData.filter((achievement) => {
    if (selectedCategory === "all") return true
    return achievement.category === selectedCategory
  })

  const categoryIcons = {
    learning: BookOpen,
    streak: Flame,
    social: Star,
    mastery: Trophy,
    special: Award,
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-4 mb-4">
            <Button variant="ghost" size="sm" onClick={() => router.push("/")}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
            <div className="flex items-center gap-3">
              <Palette className="w-8 h-8 text-accent" />
              <div>
                <h1 className="text-3xl font-display font-black text-primary">Achievements & Progress</h1>
                <p className="text-muted-foreground">Track Your Skills & Celebrate Your Creative Journey!</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Stats Overview */}
        <div className="mb-8">
          <h2 className="text-2xl font-display font-bold mb-4">Your Creative Progress</h2>
          <StatsOverview stats={defaultUserStats} />
        </div>

        {/* Achievement Summary */}
        <div className="grid gap-4 md:grid-cols-3 mb-8">
          <Card className="hover:border-accent transition-colors">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Unlocked</CardTitle>
              <Trophy className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-accent">{unlockedAchievements.length}</div>
              <p className="text-xs text-muted-foreground">achievements earned</p>
            </CardContent>
          </Card>

          <Card className="hover:border-accent transition-colors">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">In Progress</CardTitle>
              <Target className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-500">{inProgressAchievements.length}</div>
              <p className="text-xs text-muted-foreground">achievements in progress</p>
            </CardContent>
          </Card>

          <Card className="hover:border-accent transition-colors">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Remaining</CardTitle>
              <Star className="h-4 w-4 text-gray-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-500">{lockedAchievements.length}</div>
              <p className="text-xs text-muted-foreground">achievements to unlock</p>
            </CardContent>
          </Card>
        </div>

        {/* Achievements */}
        <Card>
          <CardHeader>
            <CardTitle className="font-display">All Achievements</CardTitle>
            <CardDescription>Complete challenges to unlock badges and earn XP - Level Up Your Skills!</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
              <TabsList className="grid w-full grid-cols-6">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="learning">Learning</TabsTrigger>
                <TabsTrigger value="streak">Streak</TabsTrigger>
                <TabsTrigger value="mastery">Mastery</TabsTrigger>
                <TabsTrigger value="special">Special</TabsTrigger>
              </TabsList>

              <TabsContent value={selectedCategory} className="mt-6">
                <div className="grid gap-4 md:grid-cols-2">
                  {filteredAchievements.map((achievement) => (
                    <AchievementCard key={achievement.id} achievement={achievement} />
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
