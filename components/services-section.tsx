import { Card, CardContent } from "@/components/ui/card"
import { Home, Building2, Wrench, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"

const services = [
  {
    icon: Home,
    title: "Nettoyage Résidentiel",
    description:
      "Services de nettoyage complet pour votre maison. Nous prenons soin de chaque détail pour vous offrir un espace de vie impeccable et sain.",
    features: ["Nettoyage hebdomadaire", "Grand ménage saisonnier", "Nettoyage après rénovation"],
    color: "from-blue-500 to-cyan-500",
    image: "/images/worker-arranging-flowers.webp",
  },
  {
    icon: Building2,
    title: "Nettoyage Commercial",
    description:
      "Solutions professionnelles adaptées aux bureaux, commerces et espaces professionnels. Maintenez une image impeccable pour vos clients.",
    features: ["Bureaux et espaces de travail", "Commerces et boutiques", "Espaces communs"],
    color: "from-primary to-blue-600",
    image: "/images/workers-in-kitchen.webp",
  },
  {
    icon: Wrench,
    title: "Services Spécialisés",
    description:
      "Expertise technique pour des besoins spécifiques. De la désinfection profonde au nettoyage de vitres, nous avons la solution.",
    features: ["Nettoyage de vitres", "Désinfection professionnelle", "Nettoyage de tapis et moquettes"],
    color: "from-secondary to-emerald-600",
    image: "/images/worker-cleaning-window.webp",
  },
]

export default function ServicesSection() {
  return (
    <section id="services" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[family-name:var(--font-poppins)] mb-4 text-balance">
            Nos Services de Nettoyage
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Des solutions complètes adaptées à tous vos besoins de nettoyage, résidentiel ou commercial
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const serviceSlug =
              service.title === "Nettoyage Résidentiel"
                ? "nettoyage-residentiel"
                : service.title === "Nettoyage Commercial"
                  ? "nettoyage-commercial"
                  : "services-specialises"

            return (
              <Card
                key={service.title}
                className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/50 overflow-hidden"
              >
                <div className="relative h-48 w-full overflow-hidden">
                  <Image
                    src={service.image || "/placeholder.svg"}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div
                    className={`absolute bottom-4 left-4 w-12 h-12 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center shadow-lg`}
                  >
                    <service.icon className="w-6 h-6 text-white" />
                  </div>
                </div>

                <CardContent className="p-8 space-y-6">
                  {/* Content */}
                  <div className="space-y-3">
                    <h3 className="text-2xl font-bold font-[family-name:var(--font-poppins)]">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                  </div>

                  {/* Features List */}
                  <ul className="space-y-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm">
                        <ArrowRight className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button variant="outline" className="w-full group/btn bg-transparent" asChild>
                    <Link href={`/services/${serviceSlug}`}>
                      En savoir plus
                      <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
