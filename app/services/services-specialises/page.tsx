import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Wrench, CheckCircle2, Sparkles, Wind, Droplets, ArrowLeft, Phone } from "lucide-react"

export const metadata: Metadata = {
  title: "Services Spécialisés - FreshConfortStar",
  description:
    "Services de nettoyage spécialisés : vitres, désinfection, tapis et plus. Expertise technique pour tous vos besoins.",
}

export default function ServicesSpecialisesPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <Image
          src="/images/worker-cleaning-window.webp"
          alt="Services Spécialisés"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/90 to-green-600/70" />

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
            <Wrench className="w-8 h-8" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-balance">Services Spécialisés</h1>
          <p className="text-xl md:text-2xl mb-8 text-balance max-w-3xl mx-auto">
            Expertise technique et solutions sur mesure pour tous vos besoins spécifiques
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/marketplace">Trouver un travailleur</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white hover:text-green-600"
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
            className="bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white hover:text-green-600"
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
            <h2 className="text-3xl font-bold mb-8">Nos services spécialisés</h2>

            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <Card>
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mb-4">
                    <Droplets className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Nettoyage de Vitres</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Lavage professionnel de vitres intérieures et extérieures, baies vitrées, vérandas. Résultats sans
                    traces garantis.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center mb-4">
                    <Sparkles className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Désinfection Professionnelle</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Désinfection en profondeur avec produits professionnels certifiés. Élimine virus, bactéries et
                    germes.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center mb-4">
                    <Wind className="w-6 h-6 text-purple-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Nettoyage de Tapis et Moquettes</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Extraction profonde, traitement des taches tenaces et désodorisation. Prolonge la durée de vie de
                    vos textiles.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center mb-4">
                    <Wrench className="w-6 h-6 text-orange-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Nettoyage Après Sinistre</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Remise en état après dégâts des eaux, incendie ou autres sinistres. Intervention rapide et efficace.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-red-100 flex items-center justify-center mb-4">
                    <Sparkles className="w-6 h-6 text-red-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Nettoyage Haute Pression</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Nettoyage de façades, terrasses, allées et parkings. Redonne éclat et propreté aux surfaces
                    extérieures.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-teal-100 flex items-center justify-center mb-4">
                    <Droplets className="w-6 h-6 text-teal-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Traitement Anti-Acariens</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Traitement hypoallergénique pour matelas, canapés et textiles. Idéal pour personnes allergiques.
                  </p>
                </CardContent>
              </Card>
            </div>

            <h2 className="text-3xl font-bold mb-6">Notre expertise</h2>
            <div className="grid sm:grid-cols-2 gap-4 mb-12">
              {[
                "Équipement professionnel de pointe",
                "Produits certifiés et écologiques",
                "Techniciens formés et qualifiés",
                "Respect des normes d'hygiène strictes",
                "Intervention rapide et efficace",
                "Garantie satisfaction client",
                "Devis gratuit et détaillé",
                "Assurance responsabilité civile",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <h2 className="text-3xl font-bold mb-6">Secteurs d'intervention</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                "Résidentiel",
                "Commercial",
                "Industriel",
                "Médical",
                "Hôtellerie",
                "Restauration",
                "Éducatif",
                "Sportif",
                "Événementiel",
              ].map((item) => (
                <Card key={item}>
                  <CardContent className="p-4 text-center">
                    <span className="font-medium">{item}</span>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center">Notre savoir-faire</h2>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="relative h-64 rounded-lg overflow-hidden">
              <Image
                src="/images/worker-cleaning-window.webp"
                alt="Nettoyage de vitres"
                fill
                className="object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="relative h-64 rounded-lg overflow-hidden">
              <Image
                src="/images/workers-cleaning-room.jpeg"
                alt="Équipe spécialisée"
                fill
                className="object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="relative h-64 rounded-lg overflow-hidden">
              <Image
                src="/images/worker-cleaning-stove.webp"
                alt="Nettoyage professionnel"
                fill
                className="object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-16 bg-gradient-to-r from-emerald-600 to-green-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Besoin d'une expertise technique ?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Nos spécialistes sont à votre disposition pour tous vos besoins spécifiques
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/marketplace">Trouver un spécialiste</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-white/10 backdrop-blur-sm border-white hover:bg-white hover:text-green-600"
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
