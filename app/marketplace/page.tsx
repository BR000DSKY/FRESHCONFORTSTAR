"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Star, Clock, CheckCircle2, Sparkles, LogOut, User, MessageSquare } from "lucide-react"
import { getCurrentUser, logout } from "@/lib/auth"
import { getWorkerProfiles, type WorkerProfile } from "@/lib/data-store"

export default function MarketplacePage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [workers, setWorkers] = useState<WorkerProfile[]>([])

  useEffect(() => {
    const currentUser = getCurrentUser()
    if (!currentUser || currentUser.role !== "client") {
      router.push("/connexion")
    } else {
      setUser(currentUser)
      // Load worker profiles
      setWorkers(getWorkerProfiles())
    }
  }, [router])

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  const handleContact = (worker: WorkerProfile) => {
    router.push(`/demande-service?workerId=${worker.id}&workerName=${worker.name}`)
  }

  const handleViewProfile = (workerId: string) => {
    router.push(`/profil-travailleur/${workerId}`)
  }

  const filteredWorkers = workers.filter((worker) => {
    const matchesSearch =
      worker.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      worker.specialty.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "all" || worker.specialty === selectedCategory
    return matchesSearch && matchesCategory
  })

  if (!user) return null

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="h-8 w-8 text-blue-600" />
            <span className="text-2xl font-bold text-blue-600">FreshConfortStar</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">Bonjour, {user.name}</span>
            <Button variant="ghost" size="icon" onClick={handleLogout}>
              <LogOut className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Search and Filter */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 text-balance">Trouvez votre travailleur idéal</h1>
          <p className="text-muted-foreground mb-6">Parcourez notre réseau de professionnels qualifiés</p>

          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
              <Input
                placeholder="Rechercher par nom ou spécialité..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="all">Tous</TabsTrigger>
              <TabsTrigger value="Nettoyage Résidentiel">Résidentiel</TabsTrigger>
              <TabsTrigger value="Nettoyage Commercial">Commercial</TabsTrigger>
              <TabsTrigger value="Services Spécialisés">Spécialisé</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Workers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredWorkers.map((worker) => (
            <Card key={worker.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <Avatar className="h-16 w-16">
                    <AvatarImage src={worker.photo || "/placeholder.svg"} alt={worker.name} />
                    <AvatarFallback>
                      {worker.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <CardTitle className="text-lg">{worker.name}</CardTitle>
                      <CheckCircle2 className="h-4 w-4 text-blue-600" />
                    </div>
                    <CardDescription>{worker.specialty}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">{worker.description}</p>

                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold">{worker.rating}</span>
                    <span className="text-muted-foreground">({worker.completedJobs})</span>
                  </div>
                  <Badge
                    variant={worker.availability === "available" ? "default" : "secondary"}
                    className={worker.availability === "available" ? "bg-green-600" : ""}
                  >
                    {worker.availability === "available"
                      ? "Disponible"
                      : worker.availability === "busy"
                        ? "Occupé"
                        : "Hors ligne"}
                  </Badge>
                </div>

                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {worker.experience}
                  </div>
                </div>

                <div className="pt-2 border-t">
                  <p className="text-2xl font-bold text-blue-600">
                    {worker.hourlyRate} DH<span className="text-sm font-normal text-muted-foreground">/heure</span>
                  </p>
                </div>
              </CardContent>
              <CardFooter className="gap-2">
                <Button className="flex-1 bg-blue-600 hover:bg-blue-700" onClick={() => handleContact(worker)}>
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Contacter
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 bg-transparent"
                  onClick={() => handleViewProfile(worker.id)}
                >
                  Voir profil
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {filteredWorkers.length === 0 && (
          <div className="text-center py-12">
            <User className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">Aucun travailleur trouvé</h3>
            <p className="text-muted-foreground">Essayez de modifier vos critères de recherche</p>
          </div>
        )}
      </div>
    </div>
  )
}
