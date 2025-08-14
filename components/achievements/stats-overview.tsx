"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import type { UserStats } from "@/lib/achievements-data"
import { getXPForNextLevel } from "@/lib/achievements-data"
import { Trophy, Flame, BookOpen, Clock, Star, Calendar, Target, Award } from "lucide-react"

interface StatsOverviewProps {
  stats: UserStats
}

export function StatsOverview({ stats }: StatsOverviewProps) {
  const nextLevelXP = getXPForNextLevel(stats.level)
  const currentLevelXP = getXPForNextLevel(stats.level - 1)
  const progressToNextLevel = ((stats.totalXP - currentLevelXP) / (nextLevelXP - currentLevelXP)) * 100
  const xpNeeded = nextLevelXP - stats.totalXP

  const daysSinceJoined = Math.floor((Date.now() - stats.joinedDate.getTime()) / (1000 * 60 * 60 * 24))
  const averageStudyTime = stats.totalStudyTime / Math.max(daysSinceJoined, 1)

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {/* Level Progress */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Level Progress</CardTitle>
          <Star className="h-4 w-4 text-accent" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">Level {stats.level}</div>
          <Progress value={progressToNextLevel} className="mt-2" />
          <p className="text-xs text-muted-foreground mt-2">
            {xpNeeded} XP to level {stats.level + 1}
          </p>
        </CardContent>
      </Card>

      {/* Current Streak */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Current Streak</CardTitle>
          <Flame className="h-4 w-4 text-red-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.currentStreak} days</div>
          <p className="text-xs text-muted-foreground">Longest: {stats.longestStreak} days</p>
        </CardContent>
      </Card>

      {/* Lessons Completed */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Lessons Completed</CardTitle>
          <BookOpen className="h-4 w-4 text-green-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.lessonsCompleted}</div>
          <p className="text-xs text-muted-foreground">{stats.coursesCompleted} courses completed</p>
        </CardContent>
      </Card>

      {/* Study Time */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Study Time</CardTitle>
          <Clock className="h-4 w-4 text-blue-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {Math.floor(stats.totalStudyTime / 60)}h {stats.totalStudyTime % 60}m
          </div>
          <p className="text-xs text-muted-foreground">{Math.round(averageStudyTime)} min/day avg</p>
        </CardContent>
      </Card>

      {/* Total XP */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total XP</CardTitle>
          <Trophy className="h-4 w-4 text-yellow-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.totalXP.toLocaleString()}</div>
          <p className="text-xs text-muted-foreground">Experience points earned</p>
        </CardContent>
      </Card>

      {/* Achievements */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Achievements</CardTitle>
          <Award className="h-4 w-4 text-purple-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.achievementsUnlocked}</div>
          <p className="text-xs text-muted-foreground">Badges earned</p>
        </CardContent>
      </Card>

      {/* Join Date */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Member Since</CardTitle>
          <Calendar className="h-4 w-4 text-indigo-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{daysSinceJoined}</div>
          <p className="text-xs text-muted-foreground">days ago</p>
        </CardContent>
      </Card>

      {/* Learning Goal */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Weekly Goal</CardTitle>
          <Target className="h-4 w-4 text-orange-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">5/7</div>
          <Progress value={(5 / 7) * 100} className="mt-2" />
          <p className="text-xs text-muted-foreground">lessons this week</p>
        </CardContent>
      </Card>
    </div>
  )
}
