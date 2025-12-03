import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Home, CheckCircle2, Clock, Shield, Star, ArrowLeft, Phone } from "lucide-react"

export const metadata: Metadata = {
  title: "Nettoyage Résidentiel - FreshConfortStar",
  description:
    "Services de nettoyage résidentiel professionnel pour votre maison. Nettoyage hebdomadaire, grand ménage saisonnier et plus.",
}

export default function NettoyageResidentielPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <Image
          src="/images/worker-arranging-flowers.webp"
          alt="Nettoyage Résidentiel"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-blue-600/70" />

        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <div className="mb-6">
            <Image
              src="/images/logo.png"
              alt="FreshConfortStar"
              width={240}
              height={80}
              className="h-16 w-auto mx-auto invert brightness-0"
            />
          </div>
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm mb-6">
            <Home className="w-8 h-8" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-balance">Nettoyage Résidentiel</h1>
          <p className="text-xl md:text-2xl mb-8 text-balance max-w-3xl mx-auto">
            Un espace de vie impeccable et sain pour votre bien-être quotidien
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/marketplace">Trouver un travailleur</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white hover:text-blue-600"
              asChild
            >
              <Link href="#contact">Demander un devis</Link>
            </Button>
          </div>
        </div>

        <Link href="/#services" className="absolute top-8 left-8 z-20">
          <Button
            variant="outline"
            size="sm"
            className="bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white hover:text-blue-600"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour aux services
          </Button>
        </Link>
      </section>

      {/* Services Details */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8">Nos prestations résidentielles</h2>

            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <Card>
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mb-4">
                    <Clock className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Nettoyage Hebdomadaire</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Entretien régulier de votre domicile avec des équipes dédiées. Maintien d'un environnement propre et
                    sain toute l'année.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center mb-4">
                    <Star className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Grand Ménage Saisonnier</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Nettoyage en profondeur de toutes les pièces, incluant zones difficiles d'accès et surfaces
                    spéciales.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center mb-4">
                    <Shield className="w-6 h-6 text-purple-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Nettoyage Après Rénovation</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Élimination complète des résidus de travaux et poussières pour un espace prêt à vivre immédiatement.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center mb-4">
                    <Home className="w-6 h-6 text-orange-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Nettoyage Déménagement</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Remise en état complète avant ou après déménagement pour un logement impeccable.
                  </p>
                </CardContent>
              </Card>
            </div>

            <h2 className="text-3xl font-bold mb-6">Ce qui est inclus</h2>
            <div className="grid sm:grid-cols-2 gap-4 mb-12">
              {[
                "Dépoussiérage de toutes les surfaces",
                "Nettoyage des sols (aspiration et lavage)",
                "Nettoyage des salles de bain complètes",
                "Nettoyage de la cuisine et électroménagers",
                "Nettoyage des vitres intérieures",
                "Vidage des poubelles",
                "Rangement et organisation",
                "Produits écologiques inclus",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center">Notre travail en images</h2>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="relative h-64 rounded-lg overflow-hidden">
              <Image
                src="/images/worker-arranging-flowers.webp"
                alt="Travail de qualité"
                fill
                className="object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="relative h-64 rounded-lg overflow-hidden">
              <Image
                src="/images/workers-cleaning-room.jpeg"
                alt="Équipe professionnelle"
                fill
                className="object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="relative h-64 rounded-lg overflow-hidden">
              <Image
                src="/images/worker-cleaning-stove.webp"
                alt="Nettoyage détaillé"
                fill
                className="object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-16 bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Prêt à profiter d'un intérieur impeccable ?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Contactez-nous dès aujourd'hui pour un devis gratuit et personnalisé
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/marketplace">Trouver un travailleur</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-white/10 backdrop-blur-sm border-white hover:bg-white hover:text-blue-600"
              asChild
            >
              <a href="tel:+212123456789">
                <Phone className="w-4 h-4 mr-2" />
                Appeler maintenant
              </a>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
