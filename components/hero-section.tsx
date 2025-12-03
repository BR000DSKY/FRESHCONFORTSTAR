import { Button } from "@/components/ui/button"
import { Sparkles, CheckCircle2, ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function HeroSection() {
  return (
    <section id="accueil" className="relative pt-24 md:pt-32 pb-16 md:pb-24 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Services de Nettoyage Professionnel</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-[family-name:var(--font-poppins)] leading-tight text-balance">
              Un Espace{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Propre et Sain
              </span>{" "}
              Pour Votre Confort
            </h1>

            <p className="text-lg text-muted-foreground leading-relaxed">
              FreshConfortStar offre des services de nettoyage résidentiel, commercial et spécialisé adaptés à vos
              besoins. Profitez d'un environnement impeccable avec notre équipe d'experts.
            </p>

            {/* Features List */}
            <ul className="space-y-3">
              {["Équipe professionnelle certifiée", "Produits écologiques", "Disponibilité 7j/7"].map((feature) => (
                <li key={feature} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0" />
                  <span className="text-foreground/80">{feature}</span>
                </li>
              ))}
            </ul>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-base group" asChild>
                <Link href="/marketplace">
                  Trouver un Travailleur
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="text-base border-2 bg-transparent" asChild>
                <Link href="/inscription">Devenir Travailleur</Link>
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/workers-cleaning-room.jpeg"
                alt="Équipe de nettoyage professionnelle FreshConfortStar"
                width={600}
                height={700}
                className="w-full h-auto object-cover"
                priority
              />
              {/* Floating Card */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-xl p-6 shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Clients Satisfaits</p>
                    <p className="text-3xl font-bold text-primary">500+</p>
                  </div>
                  <div className="h-12 w-px bg-border" />
                  <div>
                    <p className="text-sm text-muted-foreground">Note Moyenne</p>
                    <p className="text-3xl font-bold text-secondary">4.9★</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-full blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  )
}
