import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const testimonials = [
  {
    name: "Marie Dubois",
    role: "Propriétaire",
    image: "/professional-woman-diverse.png",
    rating: 5,
    text: "Service exceptionnel ! L'équipe est très professionnelle et minutieuse. Ma maison n'a jamais été aussi propre. Je recommande vivement FreshConfortStar.",
  },
  {
    name: "Jean Tremblay",
    role: "Gérant de Bureau",
    image: "/professional-man.jpg",
    rating: 5,
    text: "Nous utilisons leurs services pour nos bureaux depuis 6 mois. Ponctualité, qualité et professionnalisme au rendez-vous à chaque fois. Excellent travail !",
  },
  {
    name: "Sophie Laurent",
    role: "Restauratrice",
    image: "/professional-woman-smiling.png",
    rating: 5,
    text: "Le nettoyage commercial de FreshConfortStar est impeccable. Ils comprennent les exigences de l'industrie alimentaire. Un partenaire de confiance !",
  },
]

export default function TestimonialsSection() {
  return (
    <section id="temoignages" className="py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[family-name:var(--font-poppins)] mb-4 text-balance">
            Ce Que Disent Nos Clients
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Des centaines de clients satisfaits nous font confiance pour leurs besoins de nettoyage
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="hover:shadow-xl transition-shadow border-2">
              <CardContent className="p-6 space-y-4">
                {/* Rating */}
                <div className="flex gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-muted-foreground leading-relaxed italic">"{testimonial.text}"</p>

                {/* Author */}
                <div className="flex items-center gap-4 pt-4 border-t">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={testimonial.image || "/placeholder.svg"} alt={testimonial.name} />
                    <AvatarFallback>
                      {testimonial.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
