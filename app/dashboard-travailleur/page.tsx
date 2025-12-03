"use client"

import type React from "react"
import { useToast } from "@/hooks/use-toast"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  LogOut,
  Clock,
  MapPin,
  Calendar,
  CheckCircle2,
  XCircle,
  Briefcase,
  MessageSquare,
  Camera,
  Edit,
  Plus,
  DollarSign,
  Trash2,
} from "lucide-react"
import { getCurrentUser, logout } from "@/lib/auth"
import {
  getWorkerProfile,
  updateWorkerProfile,
  getServiceRequests,
  updateRequestStatus,
  getWorkerJobPostings,
  createJobPosting,
  deleteJobPosting,
  type JobPosting,
} from "@/lib/data-store"

export default function WorkerDashboardPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [user, setUser] = useState<any>(null)
  const [activeTab, setActiveTab] = useState("requests")
  const [requestFilter, setRequestFilter] = useState("pending")
  const [profile, setProfile] = useState<any>(null)
  const [isEditingProfile, setIsEditingProfile] = useState(false)
  const [requests, setRequests] = useState<any[]>([])
  const [jobPosts, setJobPosts] = useState<JobPosting[]>([])
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  useEffect(() => {
    const currentUser = getCurrentUser()
    if (!currentUser || currentUser.role !== "worker") {
      router.push("/connexion")
    } else {
      setUser(currentUser)
      loadData(currentUser.id)
    }
  }, [router])

  const loadData = (userId: string) => {
    const workerProfile = getWorkerProfile(userId)
    setProfile(workerProfile)
    setRequests(getServiceRequests())
    setJobPosts(getWorkerJobPostings(userId))
  }

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  const handleAccept = (requestId: string) => {
    if (!user) return
    const success = updateRequestStatus(requestId, "accepted", user.id)
    if (success) {
      setRequests(getServiceRequests())
      toast({
        title: "Succès!",
        description: "Demande acceptée avec succès!",
        className: "bg-green-500 text-white border-green-600",
      })
    }
  }

  const handleReject = (requestId: string) => {
    const success = updateRequestStatus(requestId, "rejected")
    if (success) {
      setRequests(getServiceRequests())
      toast({
        title: "Succès!",
        description: "Demande refusée",
        className: "bg-red-500 text-white border-red-600",
      })
    }
  }

  const handleProfileImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        if (profile) {
          setProfile({ ...profile, photo: reader.result as string })
        }
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSaveProfile = () => {
    if (!user || !profile) return
    updateWorkerProfile(user.id, {
      description: profile.description,
      hourlyRate: profile.hourlyRate,
      specialty: profile.specialty,
      photo: profile.photo,
    })
    setIsEditingProfile(false)
    toast({
      title: "Succès!",
      description: "Profil mis à jour avec succès!",
      className: "bg-green-500 text-white border-green-600",
    })
  }

  const handleAddJobPost = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!user) return

    const formData = new FormData(e.currentTarget)
    const newJob: JobPosting = {
      id: `job-${Date.now()}`,
      workerId: user.id,
      workerName: user.name,
      title: formData.get("title") as string,
      service: formData.get("service") as string,
      description: formData.get("description") as string,
      rate: Number(formData.get("rate")),
      availability: formData.get("availability") as string,
      createdAt: new Date(),
    }

    createJobPosting(newJob)
    setJobPosts(getWorkerJobPostings(user.id))
    setIsDialogOpen(false)
    toast({
      title: "Succès!",
      description: "Annonce publiée avec succès!",
      className: "bg-green-500 text-white border-green-600",
    })
  }

  const handleDeleteJob = (jobId: string) => {
    deleteJobPosting(jobId)
    if (user) {
      setJobPosts(getWorkerJobPostings(user.id))
    }
    toast({
      title: "Annonce supprimée avec succès!",
      className: "bg-green-600 text-white border-green-700",
    })
  }

  const filteredRequests = requests.filter((request) => {
    if (requestFilter === "all") return true
    return request.status === requestFilter
  })

  if (!user || !profile) return null

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Image
            src="/images/logo.png"
            alt="FreshConfortStar"
            width={240}
            height={80}
            className="h-20 w-auto object-contain"
            priority
          />
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">Espace Travailleur</span>
            <Button variant="ghost" size="icon" onClick={handleLogout}>
              <LogOut className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="requests">Demandes</TabsTrigger>
            <TabsTrigger value="profile">Mon Profil</TabsTrigger>
            <TabsTrigger value="jobs">Mes Annonces</TabsTrigger>
          </TabsList>

          {/* Requests Tab */}
          <TabsContent value="requests">
            <Card>
              <CardHeader>
                <CardTitle>Demandes de clients</CardTitle>
                <CardDescription>Consultez et gérez les demandes de services</CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs value={requestFilter} onValueChange={setRequestFilter} className="w-full">
                  <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="all">Toutes</TabsTrigger>
                    <TabsTrigger value="pending">En attente</TabsTrigger>
                    <TabsTrigger value="accepted">Acceptées</TabsTrigger>
                    <TabsTrigger value="completed">Terminées</TabsTrigger>
                  </TabsList>

                  <div className="mt-6 space-y-4">
                    {filteredRequests.map((request) => (
                      <Card key={request.id}>
                        <CardHeader>
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <CardTitle className="text-lg">{request.clientName}</CardTitle>
                                {request.status === "pending" && (
                                  <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-300">
                                    En attente
                                  </Badge>
                                )}
                                {request.status === "accepted" && (
                                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-300">
                                    Acceptée
                                  </Badge>
                                )}
                                {request.status === "completed" && (
                                  <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-300">
                                    Terminée
                                  </Badge>
                                )}
                                {request.status === "rejected" && (
                                  <Badge variant="outline" className="bg-red-50 text-red-700 border-red-300">
                                    Refusée
                                  </Badge>
                                )}
                              </div>
                              <CardDescription className="flex items-center gap-1">
                                <Briefcase className="h-3 w-3" />
                                {request.service}
                              </CardDescription>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <p className="text-sm text-muted-foreground">{request.description}</p>

                          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <MapPin className="h-4 w-4" />
                              {request.address}
                            </div>
                            <div className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              {new Date(request.date).toLocaleDateString("fr-FR")}
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              {request.time}
                            </div>
                          </div>
                        </CardContent>
                        {request.status === "pending" && (
                          <CardFooter className="gap-2">
                            <Button
                              className="flex-1 bg-green-600 hover:bg-green-700"
                              onClick={() => handleAccept(request.id)}
                            >
                              <CheckCircle2 className="h-4 w-4 mr-2" />
                              Accepter
                            </Button>
                            <Button
                              variant="outline"
                              className="flex-1 text-red-600 hover:bg-red-50 bg-transparent"
                              onClick={() => handleReject(request.id)}
                            >
                              <XCircle className="h-4 w-4 mr-2" />
                              Refuser
                            </Button>
                          </CardFooter>
                        )}
                        {request.status === "accepted" && (
                          <CardFooter>
                            <Button variant="outline" className="w-full bg-transparent">
                              <MessageSquare className="h-4 w-4 mr-2" />
                              Contacter le client
                            </Button>
                          </CardFooter>
                        )}
                      </Card>
                    ))}
                  </div>
                </Tabs>

                {filteredRequests.length === 0 && (
                  <div className="text-center py-12">
                    <Briefcase className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Aucune demande</h3>
                    <p className="text-muted-foreground">Il n'y a pas de demandes pour cette catégorie</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile">
            <Card>
              <CardHeader>
                <CardTitle>Mon Profil</CardTitle>
                <CardDescription>Gérez vos informations professionnelles</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Profile Image Section */}
                <div className="flex flex-col items-center gap-4">
                  <div className="relative">
                    <Image
                      src={profile.photo || "/placeholder.svg"}
                      alt="Photo de profil"
                      width={150}
                      height={150}
                      className="rounded-full object-cover w-36 h-36 border-4 border-primary/20"
                    />
                    {isEditingProfile && (
                      <label
                        htmlFor="profile-image"
                        className="absolute bottom-0 right-0 bg-primary text-white rounded-full p-2 cursor-pointer hover:bg-primary/90 transition-colors"
                      >
                        <Camera className="h-4 w-4" />
                        <input
                          id="profile-image"
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={handleProfileImageChange}
                        />
                      </label>
                    )}
                  </div>
                  <div className="text-center">
                    <h3 className="text-xl font-semibold">{user.name}</h3>
                    <p className="text-sm text-muted-foreground">{user.email}</p>
                  </div>
                </div>

                {/* Profile Form */}
                <div className="space-y-4 pt-4 border-t">
                  <div className="space-y-2">
                    <Label htmlFor="description">Description Professionnelle</Label>
                    <Textarea
                      id="description"
                      value={profile.description}
                      onChange={(e) => setProfile({ ...profile, description: e.target.value })}
                      rows={4}
                      placeholder="Décrivez votre expérience et vos compétences..."
                      disabled={!isEditingProfile}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="hourly-rate">Tarif Horaire (DH)</Label>
                      <Input
                        id="hourly-rate"
                        type="number"
                        value={profile.hourlyRate}
                        onChange={(e) => setProfile({ ...profile, hourlyRate: Number(e.target.value) })}
                        disabled={!isEditingProfile}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="specialty">Spécialité</Label>
                      <Select
                        value={profile.specialty}
                        onValueChange={(value) => setProfile({ ...profile, specialty: value })}
                        disabled={!isEditingProfile}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionnez une spécialité" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Nettoyage Résidentiel">Nettoyage Résidentiel</SelectItem>
                          <SelectItem value="Nettoyage Commercial">Nettoyage Commercial</SelectItem>
                          <SelectItem value="Services Spécialisés">Services Spécialisés</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                {!isEditingProfile ? (
                  <Button onClick={() => setIsEditingProfile(true)} className="w-full">
                    <Edit className="h-4 w-4 mr-2" />
                    Modifier le profil
                  </Button>
                ) : (
                  <div className="flex gap-2 w-full">
                    <Button onClick={handleSaveProfile} className="flex-1">
                      Enregistrer
                    </Button>
                    <Button variant="outline" onClick={() => setIsEditingProfile(false)} className="flex-1">
                      Annuler
                    </Button>
                  </div>
                )}
              </CardFooter>
            </Card>
          </TabsContent>

          {/* Job Posts Tab */}
          <TabsContent value="jobs">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Mes Annonces de Services</CardTitle>
                    <CardDescription>Publiez vos services disponibles pour attirer des clients</CardDescription>
                  </div>
                  <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogTrigger asChild>
                      <Button>
                        <Plus className="h-4 w-4 mr-2" />
                        Nouvelle Annonce
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[525px]">
                      <form onSubmit={handleAddJobPost}>
                        <DialogHeader>
                          <DialogTitle>Créer une annonce de service</DialogTitle>
                          <DialogDescription>
                            Publiez un service que vous proposez pour que les clients puissent vous trouver
                          </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                          <div className="space-y-2">
                            <Label htmlFor="title">Titre de l'annonce</Label>
                            <Input id="title" name="title" placeholder="Ex: Nettoyage résidentiel complet" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="service">Type de service</Label>
                            <Select name="service" required>
                              <SelectTrigger>
                                <SelectValue placeholder="Sélectionnez un type" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="Nettoyage Résidentiel">Nettoyage Résidentiel</SelectItem>
                                <SelectItem value="Nettoyage Commercial">Nettoyage Commercial</SelectItem>
                                <SelectItem value="Services Spécialisés">Services Spécialisés</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="description">Description</Label>
                            <Textarea
                              id="description"
                              name="description"
                              placeholder="Décrivez le service que vous proposez..."
                              rows={3}
                              required
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label htmlFor="rate">Tarif (DH/heure)</Label>
                              <Input id="rate" name="rate" type="number" placeholder="150" required />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="availability">Disponibilité</Label>
                              <Input id="availability" name="availability" placeholder="Lun-Ven, 9h-17h" required />
                            </div>
                          </div>
                        </div>
                        <DialogFooter>
                          <Button type="submit" className="w-full">
                            Publier l'annonce
                          </Button>
                        </DialogFooter>
                      </form>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {jobPosts.length === 0 ? (
                    <div className="text-center py-12">
                      <Briefcase className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                      <h3 className="text-lg font-semibold mb-2">Aucune annonce</h3>
                      <p className="text-muted-foreground">Créez votre première annonce pour attirer des clients</p>
                    </div>
                  ) : (
                    jobPosts.map((job) => (
                      <Card key={job.id}>
                        <CardHeader>
                          <div className="flex items-start justify-between">
                            <div>
                              <CardTitle className="text-lg">{job.title}</CardTitle>
                              <CardDescription>{job.service}</CardDescription>
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="text-red-600 hover:text-red-700 hover:bg-red-50"
                              onClick={() => handleDeleteJob(job.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <p className="text-sm text-muted-foreground">{job.description}</p>
                          <div className="flex items-center gap-4 text-sm">
                            <div className="flex items-center gap-1 text-blue-600 font-semibold">
                              <DollarSign className="h-4 w-4" />
                              {job.rate} DH/heure
                            </div>
                            <div className="flex items-center gap-1 text-muted-foreground">
                              <Clock className="h-4 w-4" />
                              {job.availability}
                            </div>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            Publié le {new Date(job.createdAt).toLocaleDateString("fr-FR")}
                          </p>
                        </CardContent>
                      </Card>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
