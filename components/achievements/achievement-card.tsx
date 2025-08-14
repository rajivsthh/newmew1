"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import type { Achievement } from "@/lib/achievements-data"
import { getRarityColor, getCategoryColor } from "@/lib/achievements-data"
import { Lock, Star } from "lucide-react"

interface AchievementCardProps {
  achievement: Achievement
  onClick?: () => void
}

export function AchievementCard({ achievement, onClick }: AchievementCardProps) {
  const progressPercent = (achievement.currentProgress / achievement.requirement) * 100
  const isCompleted = achievement.isUnlocked

  return (
    <Card
      className={`transition-all duration-200 cursor-pointer hover:shadow-md ${
        isCompleted ? "border-green-200 bg-green-50/30" : "hover:border-accent/50"
      } ${!isCompleted && achievement.currentProgress === 0 ? "opacity-75" : ""}`}
      onClick={onClick}
    >
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <div
            className={`w-12 h-12 rounded-lg ${getCategoryColor(achievement.category)} flex items-center justify-center text-2xl ${
              !isCompleted && achievement.currentProgress === 0 ? "grayscale" : ""
            }`}
          >
            {!isCompleted && achievement.currentProgress === 0 ? (
              <Lock className="w-6 h-6 text-white" />
            ) : (
              achievement.icon
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-2">
              <div>
                <h3 className={`font-semibold ${isCompleted ? "text-green-700" : ""}`}>{achievement.title}</h3>
                <p className="text-sm text-muted-foreground">{achievement.description}</p>
              </div>
              {isCompleted && <Star className="w-5 h-5 text-yellow-500 flex-shrink-0" />}
            </div>

            <div className="flex items-center gap-2 mb-3">
              <Badge variant="outline" className={getRarityColor(achievement.rarity)}>
                {achievement.rarity}
              </Badge>
              <Badge variant="secondary" className="text-xs">
                +{achievement.xpReward} XP
              </Badge>
            </div>

            {!isCompleted && (
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Progress</span>
                  <span>
                    {achievement.currentProgress}/{achievement.requirement}
                  </span>
                </div>
                <Progress value={progressPercent} className="h-2" />
              </div>
            )}

            {isCompleted && achievement.unlockedAt && (
              <p className="text-xs text-green-600 mt-2">Unlocked {achievement.unlockedAt.toLocaleDateString()}</p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
