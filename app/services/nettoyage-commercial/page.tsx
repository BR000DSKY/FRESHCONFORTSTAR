import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Building2, CheckCircle2, Clock, Users, Briefcase, ArrowLeft, Phone } from "lucide-react"

export const metadata: Metadata = {
  title: "Nettoyage Commercial - FreshConfortStar",
  description: "Services de nettoyage commercial professionnel pour bureaux, commerces et espaces professionnels.",
}

export default function NettoyageCommercialPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <Image
          src="/images/workers-in-kitchen.webp"
          alt="Nettoyage Commercial"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-indigo-600/70" />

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
            <Building2 className="w-8 h-8" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-balance">Nettoyage Commercial</h1>
          <p className="text-xl md:text-2xl mb-8 text-balance max-w-3xl mx-auto">
            Maintenez une image professionnelle impeccable pour vos clients et collaborateurs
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
            <h2 className="text-3xl font-bold mb-8">Nos prestations commerciales</h2>

            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <Card>
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mb-4">
                    <Briefcase className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Bureaux et Espaces de Travail</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Nettoyage complet des bureaux, salles de réunion, espaces communs et postes de travail pour un
                    environnement productif.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center mb-4">
                    <Building2 className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Commerces et Boutiques</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Entretien adapté aux commerces avec horaires flexibles pour ne pas perturber votre activité.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center mb-4">
                    <Users className="w-6 h-6 text-purple-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Espaces Communs</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Nettoyage des halls, couloirs, escaliers, ascenseurs et sanitaires collectifs.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center mb-4">
                    <Clock className="w-6 h-6 text-orange-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Nettoyage Après Heures</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Intervention en soirée ou week-end pour ne pas déranger vos activités professionnelles.
                  </p>
                </CardContent>
              </Card>
            </div>

            <h2 className="text-3xl font-bold mb-6">Services inclus</h2>
            <div className="grid sm:grid-cols-2 gap-4 mb-12">
              {[
                "Nettoyage et désinfection des bureaux",
                "Entretien des sols (tous types)",
                "Nettoyage des sanitaires professionnels",
                "Vidage et remplacement des sacs poubelles",
                "Dépoussiérage mobilier et équipements",
                "Nettoyage des vitres et vitrines",
                "Entretien des espaces de pause",
                "Désinfection des points de contact",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <h2 className="text-3xl font-bold mb-6">Nos avantages</h2>
            <div className="space-y-4 mb-12">
              <Card className="border-l-4 border-l-primary">
                <CardContent className="p-6">
                  <h3 className="font-bold text-lg mb-2">Horaires Flexibles</h3>
                  <p className="text-muted-foreground">
                    Nous nous adaptons à votre emploi du temps pour minimiser les perturbations de votre activité.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-l-4 border-l-secondary">
                <CardContent className="p-6">
                  <h3 className="font-bold text-lg mb-2">Équipes Formées</h3>
                  <p className="text-muted-foreground">
                    Personnel qualifié et formé aux normes d'hygiène professionnelles les plus strictes.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-l-4 border-l-blue-500">
                <CardContent className="p-6">
                  <h3 className="font-bold text-lg mb-2">Contrats Personnalisés</h3>
                  <p className="text-muted-foreground">
                    Solutions sur mesure adaptées à vos besoins et budget, avec fréquence ajustable.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center">Nos réalisations</h2>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="relative h-64 rounded-lg overflow-hidden">
              <Image
                src="/images/workers-in-kitchen.webp"
                alt="Nettoyage cuisine professionnelle"
                fill
                className="object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="relative h-64 rounded-lg overflow-hidden">
              <Image
                src="/images/workers-cleaning-room.jpeg"
                alt="Équipe de nettoyage"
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
      <section id="contact" className="py-16 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Offrez un environnement professionnel impeccable</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">Demandez votre devis personnalisé gratuit dès maintenant</p>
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
