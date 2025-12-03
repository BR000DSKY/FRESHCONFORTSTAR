import Link from "next/link"
import { Sparkles, Facebook, Instagram, Linkedin, Twitter } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold font-[family-name:var(--font-poppins)]">FreshConfortStar</span>
            </Link>
            <p className="text-background/80 leading-relaxed">
              Votre partenaire de confiance pour des services de nettoyage professionnel résidentiel et commercial.
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-background/10 hover:bg-primary flex items-center justify-center transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-background/10 hover:bg-primary flex items-center justify-center transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-background/10 hover:bg-primary flex items-center justify-center transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-background/10 hover:bg-primary flex items-center justify-center transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-lg mb-4">Nos Services</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="text-background/80 hover:text-primary transition-colors">
                  Nettoyage Résidentiel
                </Link>
              </li>
              <li>
                <Link href="#" className="text-background/80 hover:text-primary transition-colors">
                  Nettoyage Commercial
                </Link>
              </li>
              <li>
                <Link href="#" className="text-background/80 hover:text-primary transition-colors">
                  Services Spécialisés
                </Link>
              </li>
              <li>
                <Link href="#" className="text-background/80 hover:text-primary transition-colors">
                  Grand Ménage
                </Link>
              </li>
              <li>
                <Link href="#" className="text-background/80 hover:text-primary transition-colors">
                  Désinfection
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-bold text-lg mb-4">Entreprise</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="text-background/80 hover:text-primary transition-colors">
                  À Propos
                </Link>
              </li>
              <li>
                <Link href="#" className="text-background/80 hover:text-primary transition-colors">
                  Notre Équipe
                </Link>
              </li>
              <li>
                <Link href="#" className="text-background/80 hover:text-primary transition-colors">
                  Carrières
                </Link>
              </li>
              <li>
                <Link href="#" className="text-background/80 hover:text-primary transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="#" className="text-background/80 hover:text-primary transition-colors">
                  Témoignages
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-4">Contact</h3>
            <ul className="space-y-2 text-background/80">
              <li>Montréal, QC, Canada</li>
              <li>
                <a href="tel:+15141234567" className="hover:text-primary transition-colors">
                  +1 (514) 123-4567
                </a>
              </li>
              <li>
                <a href="mailto:contact@freshconfortstar.com" className="hover:text-primary transition-colors">
                  contact@freshconfortstar.com
                </a>
              </li>
              <li className="pt-2">Lun-Dim: 7h00 - 21h00</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-background/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-background/60 text-sm">© {currentYear} FreshConfortStar. Tous droits réservés.</p>
            <div className="flex gap-6 text-sm">
              <Link href="#" className="text-background/60 hover:text-primary transition-colors">
                Politique de Confidentialité
              </Link>
              <Link href="#" className="text-background/60 hover:text-primary transition-colors">
                Conditions d'Utilisation
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
