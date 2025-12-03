"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Users, Briefcase, ClipboardList, Trash2, LogOut, Edit2, Save, X } from "lucide-react"
import { login, getCurrentUser, logout, getAllUsers, deleteUser, updateUser, type User } from "@/lib/auth"
import {
  getWorkerProfiles,
  getServiceRequests,
  getJobPostings,
  type WorkerProfile,
  type ServiceRequest,
  type JobPosting,
} from "@/lib/data-store"

export default function AdminPage() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const [users, setUsers] = useState<User[]>([])
  const [workers, setWorkers] = useState<WorkerProfile[]>([])
  const [requests, setRequests] = useState<ServiceRequest[]>([])
  const [jobs, setJobs] = useState<JobPosting[]>([])

  const [editingUserId, setEditingUserId] = useState<string | null>(null)
  const [editForm, setEditForm] = useState({ name: "", email: "", phone: "" })

  useEffect(() => {
    const user = getCurrentUser()
    if (user && user.role === "admin") {
      setIsAuthenticated(true)
      loadData()
    }
  }, [])

  const loadData = () => {
    setUsers(getAllUsers())
    setWorkers(getWorkerProfiles())
    setRequests(getServiceRequests())
    setJobs(getJobPostings())
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    const user = login(email, password)

    if (user && user.role === "admin") {
      setIsAuthenticated(true)
      loadData()
      setError("")
    } else {
      setError("Identifiants administrateur invalides")
    }
  }

  const handleLogout = () => {
    logout()
    setIsAuthenticated(false)
    router.push("/")
  }

  const handleDeleteUser = (userId: string) => {
    if (confirm("Êtes-vous sûr de vouloir supprimer cet utilisateur?")) {
      deleteUser(userId)
      loadData()
    }
  }

  const handleEditUser = (user: User) => {
    setEditingUserId(user.id)
    setEditForm({
      name: user.name,
      email: user.email,
      phone: user.phone || "",
    })
  }

  const handleSaveUser = (userId: string) => {
    updateUser(userId, editForm)
    setEditingUserId(null)
    loadData()
  }

  const handleCancelEdit = () => {
    setEditingUserId(null)
    setEditForm({ name: "", email: "", phone: "" })
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 via-white to-green-50 px-4">
        <Image
          src="/images/logo.png"
          alt="FreshConfortStar"
          width={280}
          height={100}
          className="h-20 w-auto mb-8"
          priority
        />

        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Connexion Administrateur</CardTitle>
            <CardDescription>FreshConfortStar Admin Panel</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <Input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div>
                <Input
                  type="password"
                  placeholder="Mot de passe"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              {error && <p className="text-sm text-red-600">{error}</p>}
              <Button type="submit" className="w-full">
                Se connecter
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="border-b bg-white/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Image src="/images/logo.png" alt="FreshConfortStar" width={200} height={70} className="h-16 w-auto" />
          <Button variant="outline" onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" />
            Déconnexion
          </Button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Utilisateurs</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{users.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Travailleurs</CardTitle>
              <Briefcase className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{workers.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Demandes</CardTitle>
              <ClipboardList className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{requests.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Offres d'emploi</CardTitle>
              <Briefcase className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{jobs.length}</div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="users" className="space-y-4">
          <TabsList>
            <TabsTrigger value="users">Utilisateurs</TabsTrigger>
            <TabsTrigger value="workers">Travailleurs</TabsTrigger>
            <TabsTrigger value="requests">Demandes</TabsTrigger>
            <TabsTrigger value="jobs">Offres</TabsTrigger>
          </TabsList>

          <TabsContent value="users" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Gestion des Utilisateurs</CardTitle>
                <CardDescription>Liste de tous les utilisateurs enregistrés</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {users.length === 0 ? (
                    <p className="text-center text-muted-foreground py-8">Aucun utilisateur enregistré</p>
                  ) : (
                    users.map((user) => (
                      <div key={user.id} className="p-4 border rounded-lg">
                        {editingUserId === user.id ? (
                          <div className="space-y-3">
                            <div>
                              <label className="text-sm font-medium">Nom Complet</label>
                              <Input
                                value={editForm.name}
                                onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                                className="mt-1"
                              />
                            </div>
                            <div>
                              <label className="text-sm font-medium">Email</label>
                              <Input
                                value={editForm.email}
                                onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                                className="mt-1"
                              />
                            </div>
                            <div>
                              <label className="text-sm font-medium">Téléphone</label>
                              <Input
                                value={editForm.phone}
                                onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                                placeholder="+33 6 12 34 56 78"
                                className="mt-1"
                              />
                            </div>
                            <div className="flex gap-2">
                              <Button size="sm" onClick={() => handleSaveUser(user.id)}>
                                <Save className="mr-2 h-4 w-4" />
                                Enregistrer
                              </Button>
                              <Button size="sm" variant="outline" onClick={handleCancelEdit}>
                                <X className="mr-2 h-4 w-4" />
                                Annuler
                              </Button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex items-center justify-between">
                            <div className="space-y-2 flex-1">
                              <div className="flex items-center gap-3">
                                <p className="font-medium text-lg">{user.name}</p>
                                <Badge variant={user.role === "worker" ? "default" : "secondary"}>{user.role}</Badge>
                              </div>
                              <div className="space-y-1 text-sm text-muted-foreground">
                                <p className="flex items-center gap-2">
                                  <span className="font-medium">Email:</span>
                                  {user.email}
                                </p>
                                {user.phone && (
                                  <p className="flex items-center gap-2">
                                    <span className="font-medium">Téléphone:</span>
                                    {user.phone}
                                  </p>
                                )}
                                <p className="flex items-center gap-2">
                                  <span className="font-medium">Créé le:</span>
                                  {new Date(user.createdAt).toLocaleDateString("fr-FR")}
                                </p>
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <Button variant="outline" size="sm" onClick={() => handleEditUser(user)}>
                                <Edit2 className="h-4 w-4" />
                              </Button>
                              <Button variant="destructive" size="sm" onClick={() => handleDeleteUser(user.id)}>
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="workers" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Profils des Travailleurs</CardTitle>
                <CardDescription>Tous les profils de travailleurs actifs</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {workers.length === 0 ? (
                    <p className="text-center text-muted-foreground py-8">Aucun profil de travailleur</p>
                  ) : (
                    workers.map((worker) => (
                      <div key={worker.id} className="flex items-start gap-4 p-4 border rounded-lg">
                        <img
                          src={worker.photo || "/placeholder.svg"}
                          alt={worker.name}
                          className="w-16 h-16 rounded-full object-cover"
                        />
                        <div className="flex-1">
                          <p className="font-medium">{worker.name}</p>
                          <p className="text-sm text-muted-foreground">{worker.specialty}</p>
                          <p className="text-sm text-muted-foreground">{worker.hourlyRate}€/h</p>
                          <Badge className="mt-2">{worker.availability}</Badge>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="requests" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Demandes de Service</CardTitle>
                <CardDescription>Toutes les demandes de clients</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {requests.length === 0 ? (
                    <p className="text-center text-muted-foreground py-8">Aucune demande de service</p>
                  ) : (
                    requests.map((request) => (
                      <div key={request.id} className="p-4 border rounded-lg space-y-2">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-medium">{request.clientName}</p>
                            <p className="text-sm text-muted-foreground">{request.service}</p>
                          </div>
                          <Badge>{request.status}</Badge>
                        </div>
                        <p className="text-sm">{request.description}</p>
                        <p className="text-sm text-muted-foreground">
                          {request.date} à {request.time}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="jobs" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Offres d'Emploi</CardTitle>
                <CardDescription>Toutes les offres publiées par les travailleurs</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {jobs.length === 0 ? (
                    <p className="text-center text-muted-foreground py-8">Aucune offre d'emploi</p>
                  ) : (
                    jobs.map((job) => (
                      <div key={job.id} className="p-4 border rounded-lg space-y-2">
                        <p className="font-medium">{job.title}</p>
                        <p className="text-sm text-muted-foreground">Par: {job.workerName}</p>
                        <p className="text-sm">{job.description}</p>
                        <div className="flex gap-2">
                          <Badge>{job.service}</Badge>
                          <Badge variant="secondary">{job.rate}€/h</Badge>
                        </div>
                      </div>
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
