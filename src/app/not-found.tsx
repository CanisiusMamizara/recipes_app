import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ChefHat, Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="flex-1 flex items-center justify-center py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto space-y-8">
            {/* 404 Illustration */}
            <div className="space-y-6">
              <div className="mx-auto w-32 h-32 bg-primary/10 rounded-full flex items-center justify-center">
                <ChefHat className="w-16 h-16 text-primary" />
              </div>

              <div className="space-y-4">
                <h1 className="text-6xl md:text-8xl font-bold text-primary">404</h1>
                <h2 className="text-2xl md:text-3xl font-semibold">
                  Oups ! Cette recette n'existe pas
                </h2>
                <p className="text-lg text-muted-foreground max-w-md mx-auto">
                  Il semble que la page que vous recherchez ait été déplacée ou n'existe plus.
                  Mais ne vous inquiétez pas, nous avons plein d'autres délicieuses recettes à vous proposer !
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-primary hover:bg-accent">
                <Link href="/">
                  <Home className="w-4 h-4 mr-2" />
                  Retour à l'accueil
                </Link>
              </Button>

              <Button asChild variant="outline" size="lg">
                <Link href="/recipes">
                  <Search className="w-4 h-4 mr-2" />
                  Voir toutes les recettes
                </Link>
              </Button>
            </div>

            {/* Additional Help */}
            <div className="pt-8 border-t">
              <p className="text-sm text-muted-foreground">
                Vous cherchiez quelque chose de spécifique ?{" "}
                <Link href="/contact" className="text-primary hover:underline">
                  Contactez-nous
                </Link>{" "}
                et nous vous aiderons à le trouver !
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
