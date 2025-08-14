"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { CourseCard } from "@/components/courses/course-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { coursesData } from "@/lib/courses-data"
import { ArrowLeft, Search, Filter, Palette } from "lucide-react"

export default function CoursesPage() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedDifficulty, setSelectedDifficulty] = useState<string | null>(null)

  const filteredCourses = coursesData.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDifficulty = !selectedDifficulty || course.difficulty === selectedDifficulty
    return matchesSearch && matchesDifficulty
  })

  const handleStartCourse = (courseId: string) => {
    router.push(`/courses/${courseId}`)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4 mb-4">
            <Button variant="ghost" size="sm" onClick={() => router.push("/")}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
            <div className="flex items-center gap-2">
              <Palette className="w-6 h-6 text-accent" />
              <h1 className="text-3xl font-display font-black text-primary">Photoshop Courses</h1>
            </div>
          </div>

          {/* Search and Filter */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search courses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-muted-foreground" />
              <div className="flex gap-2">
                <Badge
                  variant={selectedDifficulty === null ? "default" : "outline"}
                  className="cursor-pointer hover:bg-accent hover:text-accent-foreground"
                  onClick={() => setSelectedDifficulty(null)}
                >
                  All
                </Badge>
                <Badge
                  variant={selectedDifficulty === "beginner" ? "default" : "outline"}
                  className="cursor-pointer hover:bg-accent hover:text-accent-foreground"
                  onClick={() => setSelectedDifficulty("beginner")}
                >
                  Beginner
                </Badge>
                <Badge
                  variant={selectedDifficulty === "intermediate" ? "default" : "outline"}
                  className="cursor-pointer hover:bg-accent hover:text-accent-foreground"
                  onClick={() => setSelectedDifficulty("intermediate")}
                >
                  Intermediate
                </Badge>
                <Badge
                  variant={selectedDifficulty === "advanced" ? "default" : "outline"}
                  className="cursor-pointer hover:bg-accent hover:text-accent-foreground"
                  onClick={() => setSelectedDifficulty("advanced")}
                >
                  Advanced
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h2 className="text-2xl font-display font-bold mb-2">Unleash Your Creativity</h2>
          <p className="text-muted-foreground">Master Photoshop through interactive lessons and hands-on projects</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} onStartCourse={handleStartCourse} />
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No courses found matching your criteria.</p>
            <p className="text-sm text-muted-foreground mt-2">Try adjusting your search or filter settings</p>
          </div>
        )}
      </main>
    </div>
  )
}
