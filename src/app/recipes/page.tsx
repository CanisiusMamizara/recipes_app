"use client";

import { useEffect, useState } from "react";
import { Recipe, RecipesResponse } from "@/types/recipe";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Input } from "@/components/ui/input";
import { Clock, Users, Flame, Star, Filter } from "lucide-react";

export default function RecipesPage() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    async function fetchRecipes() {
      const res = await fetch("https://dummyjson.com/recipes?limit=30");
      const data: RecipesResponse = await res.json();
      setRecipes(data.recipes);
    }
    fetchRecipes();
  }, []);

  const filteredRecipes = recipes.filter((recipe) =>
    recipe.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    recipe.ingredients.some((ing) =>
      ing.toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="py-12">
        <section className="py-12 px-4">
          <div className="container mx-auto text-center">
            <h1 className="text-4xl font-bold mb-6">Nos Recettes</h1>

            <div className="max-w-4xl mx-auto mb-8 flex flex-col md:flex-row gap-4 items-center">
              <Input
                placeholder="Rechercher une recette ou un ingrédient..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full"
              />
              <Button variant="outline" className="whitespace-nowrap">
                <Filter className="w-4 h-4 mr-2" />
                Filtres avancés
              </Button>
            </div>

            <p className="text-sm text-muted-foreground">
              {filteredRecipes.length} recettes trouvées
            </p>
          </div>
        </section>

        <section className="px-4 pb-12">
          <div className="container mx-auto">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredRecipes.map((recipe) => (
                <Card key={recipe.id} className="overflow-hidden group">
                  <div className="relative">
                    <Image
                      src={recipe.image}
                      alt={recipe.name}
                      width={400}
                      height={250}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform"
                    />
                    <div className="absolute top-3 right-3">
                      <Badge variant="secondary" className="bg-white/90 text-black">
                        <Star className="w-3 h-3 mr-1 fill-yellow-400 text-yellow-400" />
                        {recipe.rating}
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold">{recipe.name}</h3>
                    <div className="flex items-center justify-between text-sm text-muted-foreground mt-2">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {recipe.prepTimeMinutes + recipe.cookTimeMinutes} min
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {recipe.servings} pers.
                      </div>
                      <div className="flex items-center gap-1">
                        <Flame className="w-4 h-4" />
                        {recipe.caloriesPerServing} cal
                      </div>
                    </div>
                    <Button asChild className="w-full mt-4">
                      <Link href={`/recipes/${recipe.id}`}>Voir la recette</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
