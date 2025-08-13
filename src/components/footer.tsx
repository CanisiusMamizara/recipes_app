import Link from "next/link";
import { ChefHat } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Logo et description */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <ChefHat className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold text-primary">Recettes4U</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Explorez des recettes savoureuses et partagez vos plats préférés avec la communauté.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-4 text-sm font-semibold">NAVIGATION</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/" className="hover:text-primary">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/recipes" className="hover:text-primary">
                  Recettes
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Réseaux sociaux */}
          <div>
            <h3 className="mb-4 text-sm font-semibold">SUIVEZ-NOUS</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="#" className="hover:text-primary">
                  Instagram
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary">
                  Facebook
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary">
                  YouTube
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © 2025 <span className="font-semibold text-primary">Recettes4U</span>. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}
