import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  Lightbulb,
  Heart,
  Newspaper,
  Users,
  ChefHat,
  Star,
  Clock,
  TrendingUp
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="py-20 px-4">
          <div className="container mx-auto">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
              <div className="space-y-8">
                <div className="space-y-6">
                  <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                    Découvrez{" "}
                    <span className="text-primary">les meilleures recettes</span>{" "}
                    du moment 🍽️
                  </h1>
                  <p className="text-lg text-muted-foreground max-w-md">
                    Partagez vos créations culinaires, explorez de nouvelles saveurs du monde entier et cuisinez avec passion sur{" "}
                    <span className="font-semibold text-primary">Recettes4U</span>.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button asChild size="lg" className="bg-primary hover:bg-accent">
                    <Link href="/recipes">
                      🍳 Explorer les recettes
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <Link href="/create">
                      Créer ma recette
                    </Link>
                  </Button>
                </div>
              </div>

              <div className="relative">
                <Image
                  src="https://ext.same-assets.com/3797892854/2430031591.jpeg"
                  alt="Délicieux plats de recettes"
                  width={600}
                  height={400}
                  className="rounded-2xl object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* Statistics */}
        <section className="py-16 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary">1000+</div>
                <div className="text-sm text-muted-foreground">Recettes</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary">500+</div>
                <div className="text-sm text-muted-foreground">Chefs</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary">10K+</div>
                <div className="text-sm text-muted-foreground">Utilisateurs</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary">4.9⭐</div>
                <div className="text-sm text-muted-foreground">Note moyenne</div>
              </div>
            </div>
          </div>
        </section>

        {/* À propos */}
        <section className="py-20 bg-primary text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              À propos de Recettes4U
            </h2>
            <p className="text-xl opacity-90 max-w-3xl mx-auto">
              Votre compagnon culinaire pour une aventure gastronomique inoubliable 🌟
            </p>
          </div>
        </section>

        {/* Notre Mission */}
        <section className="py-20 px-4">
          <div className="container mx-auto">
            <div className="grid gap-12 lg:grid-cols-2 items-center">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold">Notre Mission</h2>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  <span className="font-semibold text-primary">Recettes4U</span> est votre compagnon culinaire idéal, conçu pour inspirer les passionnés de cuisine, les débutants comme les experts. Nous mettons à votre disposition une sélection raffinée de recettes traditionnelles, modernes et recommandées selon vos goûts personnels.
                </p>
              </div>
              <div className="relative">
                {/* Placeholder pour une image */}
                <div className="w-full h-64 bg-secondary rounded-xl"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="py-20 px-4 bg-secondary/30">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">
                Nos <span className="text-primary">Services</span>
              </h2>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              <Card className="text-center p-6 hover:shadow-lg transition-shadow">
                <CardContent className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900 flex items-center justify-center mx-auto">
                    <ChefHat className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="font-semibold">Catalogue de Recettes</h3>
                  <p className="text-sm text-muted-foreground">
                    Des centaines de recettes testées et approuvées par notre communauté de chefs passionnés.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center p-6 hover:shadow-lg transition-shadow">
                <CardContent className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-900 flex items-center justify-center mx-auto">
                    <Lightbulb className="w-6 h-6 text-purple-600" />
                  </div>
                  <h3 className="font-semibold">Recommandations Intelligentes</h3>
                  <p className="text-sm text-muted-foreground">
                    Recevez des idées de recettes personnalisées en fonction de vos préférences culinaires.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center p-6 hover:shadow-lg transition-shadow">
                <CardContent className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-green-100 dark:bg-green-900 flex items-center justify-center mx-auto">
                    <Search className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="font-semibold">Recherche Avancée</h3>
                  <p className="text-sm text-muted-foreground">
                    Trouvez une recette par ingrédient, temps de préparation ou régime alimentaire spécifique.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center p-6 hover:shadow-lg transition-shadow">
                <CardContent className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-red-100 dark:bg-red-900 flex items-center justify-center mx-auto">
                    <Newspaper className="w-6 h-6 text-red-600" />
                  </div>
                  <h3 className="font-semibold">Newsletter Culinaire</h3>
                  <p className="text-sm text-muted-foreground">
                    Recevez nos dernières recettes et astuces culinaires directement dans votre boîte mail.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Engagement */}
        <section className="py-20 px-4">
          <div className="container mx-auto">
            <div className="border-2 border-primary rounded-3xl p-12">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-4">
                  Notre <span className="text-primary">Engagement</span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Nous croyons que la cuisine est un art accessible à tous. C'est pourquoi nous nous engageons à proposer :
                </p>
              </div>

              <div className="grid gap-8 md:grid-cols-3">
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center mx-auto">
                    <Heart className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="font-semibold">Recettes Claires</h3>
                  <p className="text-sm text-muted-foreground">
                    Des instructions simples et illustrées pour tous les niveaux
                  </p>
                </div>

                <div className="text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center mx-auto">
                    <TrendingUp className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="font-semibold">Navigation Fluide</h3>
                  <p className="text-sm text-muted-foreground">
                    Une expérience optimisée sur tous vos appareils
                  </p>
                </div>

                <div className="text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center mx-auto">
                    <Star className="w-8 h-8 text-purple-600" />
                  </div>
                  <h3 className="font-semibold">Gratuit & Sans Pub</h3>
                  <p className="text-sm text-muted-foreground">
                    Une plateforme libre et sans publicité intrusive
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA final */}
        <section className="py-20 px-4 bg-secondary/30">
          <div className="container mx-auto text-center">
            <div className="max-w-2xl mx-auto space-y-8">
              <div className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center mx-auto">
                <Users className="w-8 h-8" />
              </div>
              <h2 className="text-3xl font-bold">Rejoignez Notre Communauté</h2>
              <p className="text-muted-foreground">
                Vous êtes chef, passionné de cuisine ou créateur de contenu ? Contactez-nous pour proposer vos recettes ou collaborer avec nous !
              </p>
              <Button asChild size="lg" className="bg-primary hover:bg-accent">
                <Link href="/contact">
                  Nous Contacter
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
