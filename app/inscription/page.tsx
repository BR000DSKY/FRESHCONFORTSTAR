"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { User, Briefcase } from "lucide-react"
import { register } from "@/lib/auth"
import { createWorkerProfile } from "@/lib/data-store"

export default function RegisterPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    userType: "client" as "client" | "worker",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const user = register(formData.email, formData.name, formData.userType)

    if (user.role === "worker") {
      createWorkerProfile({
        id: `worker-${Date.now()}`,
        userId: user.id,
        name: formData.name,
        email: formData.email,
        specialty: "Nettoyage Général",
        experience: "Débutant",
        hourlyRate: 15,
        rating: 5,
        availability: "available",
        description: "Nouveau professionnel prêt à offrir des services de nettoyage de qualité.",
        photo: "/images/541069208-17945492634014567-5011840371002618797-n.webp",
        completedJobs: 0,
      })
    }

    // Redirect based on user type
    if (formData.userType === "worker") {
      router.push("/dashboard-travailleur")
    } else {
      router.push("/marketplace")
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 via-white to-green-50 px-4 py-12">
      <Link href="/" className="mb-8">
        <Image
          src="/images/logo.png"
          alt="FreshConfortStar"
          width={280}
          height={100}
          className="h-20 w-auto"
          priority
        />
      </Link>

      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1 text-center">
          <CardTitle className="text-2xl font-bold">Créer un compte</CardTitle>
          <CardDescription>Rejoignez notre plateforme de services de nettoyage</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nom complet</Label>
              <Input
                id="name"
                placeholder="Jean Dupont"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="votre@email.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Téléphone</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+212 6XX XXX XXX"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Mot de passe</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                required
              />
            </div>
            <div className="space-y-3">
              <Label>Type de compte</Label>
              <RadioGroup
                value={formData.userType}
                onValueChange={(value) => setFormData({ ...formData, userType: value as "client" | "worker" })}
                className="grid grid-cols-2 gap-4"
              >
                <div>
                  <RadioGroupItem value="client" id="client" className="peer sr-only" />
                  <Label
                    htmlFor="client"
                    className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-blue-600 [&:has([data-state=checked])]:border-blue-600 cursor-pointer"
                  >
                    <User className="mb-3 h-6 w-6" />
                    <span className="text-sm font-medium">Client</span>
                  </Label>
                </div>
                <div>
                  <RadioGroupItem value="worker" id="worker" className="peer sr-only" />
                  <Label
                    htmlFor="worker"
                    className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-blue-600 [&:has([data-state=checked])]:border-blue-600 cursor-pointer"
                  >
                    <Briefcase className="mb-3 h-6 w-6" />
                    <span className="text-sm font-medium">Travailleur</span>
                  </Label>
                </div>
              </RadioGroup>
            </div>
            <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
              Créer mon compte
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex flex-col space-y-4">
          <div className="text-sm text-center text-muted-foreground">
            Vous avez déjà un compte?{" "}
            <Link href="/connexion" className="text-blue-600 hover:underline font-medium">
              Se connecter
            </Link>
          </div>
        </CardFooter>
      </Card>
    </div>
  )
}
