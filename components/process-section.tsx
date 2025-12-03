import { Phone, Calendar, Sparkles, CheckCircle2 } from "lucide-react"

const steps = [
  {
    icon: Phone,
    number: "01",
    title: "Contactez-nous",
    description: "Appelez-nous ou remplissez notre formulaire en ligne pour discuter de vos besoins",
  },
  {
    icon: Calendar,
    number: "02",
    title: "Planifiez",
    description: "Choisissez la date et l'heure qui vous conviennent le mieux pour votre service",
  },
  {
    icon: Sparkles,
    number: "03",
    title: "Nettoyage",
    description: "Notre équipe professionnelle réalise un nettoyage complet et méticuleux",
  },
  {
    icon: CheckCircle2,
    number: "04",
    title: "Profitez",
    description: "Détendez-vous dans votre espace fraîchement nettoyé et impeccable",
  },
]

export default function ProcessSection() {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[family-name:var(--font-poppins)] mb-4 text-balance">
            Comment Ça Marche ?
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Un processus simple en 4 étapes pour obtenir un espace impeccable
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connection Line (hidden on mobile) */}
          <div
            className="hidden lg:block absolute top-16 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-secondary to-primary opacity-20"
            style={{ width: "calc(100% - 8rem)", left: "4rem" }}
          />

          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              <div className="bg-card rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow border-2 border-transparent hover:border-primary/20">
                {/* Number Badge */}
                <div className="absolute -top-4 -left-4 w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-lg shadow-lg">
                  {step.number}
                </div>

                <div className="space-y-4 pt-4">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
                    <step.icon className="w-7 h-7 text-primary" />
                  </div>

                  <h3 className="text-xl font-bold font-[family-name:var(--font-poppins)]">{step.title}</h3>

                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
