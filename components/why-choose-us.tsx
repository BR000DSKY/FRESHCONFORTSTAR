import { Shield, Clock, Leaf, Award, Users, Heart } from "lucide-react"
import Image from "next/image"

const benefits = [
  {
    icon: Shield,
    title: "Garantie de Qualité",
    description: "Service garanti avec une satisfaction client à 100% ou nous revenons gratuitement",
  },
  {
    icon: Clock,
    title: "Disponibilité 7j/7",
    description: "Flexibilité totale avec des créneaux adaptés à votre emploi du temps",
  },
  {
    icon: Leaf,
    title: "Produits Écologiques",
    description: "Utilisation exclusive de produits respectueux de l'environnement et de votre santé",
  },
  {
    icon: Award,
    title: "Équipe Certifiée",
    description: "Professionnels formés et certifiés avec vérification des antécédents",
  },
  {
    icon: Users,
    title: "Personnel de Confiance",
    description: "Employés vérifiés, assurés et formés aux meilleures pratiques",
  },
  {
    icon: Heart,
    title: "Service Personnalisé",
    description: "Plans de nettoyage sur mesure adaptés à vos besoins spécifiques",
  },
]

export default function WhyChooseUs() {
  return (
    <section id="pourquoi" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[family-name:var(--font-poppins)] mb-4 text-balance">
            Pourquoi Choisir FreshConfortStar ?
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Votre partenaire de confiance pour un environnement propre, sain et accueillant
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="relative rounded-2xl overflow-hidden shadow-xl">
            <Image
              src="/images/worker-cleaning-stove.webp"
              alt="Professionnelle FreshConfortStar au travail"
              width={600}
              height={700}
              className="w-full h-auto object-cover"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {benefits.map((benefit, index) => (
              <div
                key={benefit.title}
                className="group p-6 rounded-2xl bg-card hover:bg-background transition-all duration-300 hover:shadow-lg border border-border"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="space-y-4">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <benefit.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold font-[family-name:var(--font-poppins)]">{benefit.title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
