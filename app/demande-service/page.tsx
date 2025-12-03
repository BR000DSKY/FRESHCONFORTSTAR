"use client"

import type React from "react"

import { useState, useEffect, Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { ArrowLeft, Send } from "lucide-react"
import { getCurrentUser } from "@/lib/auth"
import { createServiceRequest, type ServiceRequest } from "@/lib/data-store"

function ServiceRequestForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [user, setUser] = useState<any>(null)
  const { toast } = useToast()

  const workerId = searchParams.get("workerId")
  const workerName = searchParams.get("workerName")

  const [formData, setFormData] = useState({
    service: "",
    address: "",
    date: "",
    time: "",
    description: "",
  })

  useEffect(() => {
    const currentUser = getCurrentUser()
    if (!currentUser || currentUser.role !== "client") {
      router.push("/connexion")
    } else {
      setUser(currentUser)
    }
  }, [router])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!user) return

    const request: ServiceRequest = {
      id: `req-${Date.now()}`,
      clientId: user.id,
      clientName: user.name,
      service: formData.service,
      address: formData.address,
      date: formData.date,
      time: formData.time,
      description: formData.description,
      status: "pending",
      createdAt: new Date(),
    }

    createServiceRequest(request)

    toast({
      title: "Succès",
      description: "Demande envoyée avec succès!",
      className: "bg-green-600 text-white border-green-700",
    })

    setTimeout(() => {
      router.push("/marketplace")
    }, 1500)
  }

  if (!user) return null

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <Button variant="ghost" onClick={() => router.back()} className="mb-6">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Retour
        </Button>

        <Card>
          <CardHeader>
            <CardTitle>Demande de Service</CardTitle>
            <CardDescription>
              {workerName ? `Envoyez une demande à ${workerName}` : "Remplissez le formulaire pour demander un service"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="service">Type de service</Label>
                <Select
                  value={formData.service}
                  onValueChange={(value) => setFormData({ ...formData, service: value })}
                  required
                >
                  <SelectTrigger id="service">
                    <SelectValue placeholder="Sélectionnez un service" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Nettoyage Résidentiel">Nettoyage Résidentiel</SelectItem>
                    <SelectItem value="Nettoyage Commercial">Nettoyage Commercial</SelectItem>
                    <SelectItem value="Services Spécialisés">Services Spécialisés</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Adresse</Label>
                <Input
                  id="address"
                  placeholder="123 Rue Example, Casablanca"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="date">Date</Label>
                  <Input
                    id="date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="time">Heure</Label>
                  <Input
                    id="time"
                    type="time"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Décrivez vos besoins en détail..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={5}
                  required
                />
              </div>

              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
                <Send className="mr-2 h-4 w-4" />
                Envoyer la demande
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default function ServiceRequestPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ServiceRequestForm />
    </Suspense>
  )
}
