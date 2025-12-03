"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Star, Clock, Award, Mail, Briefcase, ArrowLeft, MessageSquare } from "lucide-react"
import { getWorkerProfileById, type WorkerProfile } from "@/lib/data-store"
import { Header } from "@/components/header"

export default function WorkerProfilePage() {
  const params = useParams()
  const router = useRouter()
  const [worker, setWorker] = useState<WorkerProfile | null>(null)

  useEffect(() => {
    if (params.id) {
      const profile = getWorkerProfileById(params.id as string)
      setWorker(profile)
    }
  }, [params.id])

  if (!worker) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
        <Header />
        <div className="container mx-auto px-4 py-16 text-center">
          <p className="text-lg text-muted-foreground">Travailleur non trouvé</p>
          <Button onClick={() => router.push("/marketplace")} className="mt-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Retour au Marketplace
          </Button>
        </div>
      </div>
    )
  }

  const reviews = worker.reviews || []
  const avgRating = worker.rating || 0

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <Button variant="outline" onClick={() => router.back()} className="mb-6">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Retour
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile Card */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader className="text-center">
                <div className="flex justify-center mb-4">
                  <Avatar className="h-32 w-32">
                    <AvatarImage src={worker.photo || "/placeholder.svg"} alt={worker.name} />
                    <AvatarFallback>{worker.name[0]}</AvatarFallback>
                  </Avatar>
                </div>
                <CardTitle className="text-2xl">{worker.name}</CardTitle>
                <Badge className="mx-auto mt-2">{worker.specialty}</Badge>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < Math.floor(avgRating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                      }`}
                    />
                  ))}
                  <span className="ml-2 font-semibold">{avgRating.toFixed(1)}</span>
                  <span className="text-sm text-muted-foreground">({reviews.length} avis)</span>
                </div>

                <div className="space-y-3 pt-4 border-t">
                  <div className="flex items-center gap-3 text-sm">
                    <Briefcase className="h-4 w-4 text-muted-foreground" />
                    <span>{worker.experience} d'expérience</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Award className="h-4 w-4 text-muted-foreground" />
                    <span>{worker.completedJobs} travaux terminés</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <Badge variant={worker.availability === "available" ? "default" : "secondary"}>
                      {worker.availability === "available" ? "Disponible" : "Occupé"}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span className="truncate">{worker.email}</span>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <p className="text-2xl font-bold text-center text-primary">
                    {worker.hourlyRate}€<span className="text-base font-normal">/heure</span>
                  </p>
                </div>

                <Button className="w-full" size="lg" onClick={() => router.push("/demande-service")}>
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Contacter
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Details and Reviews */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="about" className="space-y-6">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="about">À propos</TabsTrigger>
                <TabsTrigger value="reviews">Avis ({reviews.length})</TabsTrigger>
              </TabsList>

              <TabsContent value="about">
                <Card>
                  <CardHeader>
                    <CardTitle>Description</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">
                      {worker.description || "Professionnel expérimenté dans le domaine du nettoyage."}
                    </p>

                    <div className="pt-4 border-t">
                      <h3 className="font-semibold mb-3">Spécialités</h3>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline">{worker.specialty}</Badge>
                        <Badge variant="outline">Nettoyage Professionnel</Badge>
                        <Badge variant="outline">Service Rapide</Badge>
                      </div>
                    </div>

                    <div className="pt-4 border-t">
                      <h3 className="font-semibold mb-3">Certifications</h3>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Award className="h-4 w-4 text-primary" />
                          <span className="text-sm">Certification FreshConfortStar</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Award className="h-4 w-4 text-primary" />
                          <span className="text-sm">Formation Professionnelle</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="reviews">
                <div className="space-y-4">
                  {reviews.length === 0 ? (
                    <Card>
                      <CardContent className="py-12 text-center">
                        <p className="text-muted-foreground">Aucun avis pour le moment</p>
                      </CardContent>
                    </Card>
                  ) : (
                    reviews.map((review) => (
                      <Card key={review.id}>
                        <CardContent className="pt-6">
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <p className="font-semibold">{review.clientName}</p>
                              <p className="text-sm text-muted-foreground">
                                {new Date(review.date).toLocaleDateString("fr-FR")}
                              </p>
                            </div>
                            <div className="flex items-center gap-1">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`h-4 w-4 ${
                                    i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                          <Badge variant="secondary" className="mb-3">
                            {review.service}
                          </Badge>
                          <p className="text-muted-foreground">{review.comment}</p>
                        </CardContent>
                      </Card>
                    ))
                  )}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}
