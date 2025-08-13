import { Recipe, RecipesResponse } from "@/types/recipe";
import Image from "next/image";
import Head from "next/head";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Clock, Users, Flame, Star, ChefHat, Heart } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

async function getRecipe(id: string): Promise<Recipe | null> {
  try {
    const res = await fetch(`https://dummyjson.com/recipes/${id}`, {
      next: { revalidate: 86400 } // ISR: revalidate every 24 hours
    });

    if (!res.ok) {
      return null;
    }

    return res.json();
  } catch (error) {
    return null;
  }
}

async function getAllRecipeIds(): Promise<string[]> {
  try {
    const res = await fetch("https://dummyjson.com/recipes?limit=30");
    const data: RecipesResponse = await res.json();
    return data.recipes.map(recipe => recipe.id.toString());
  } catch (error) {
    return [];
  }
}

export async function generateStaticParams() {
  const ids = await getAllRecipeIds();
  return ids.map((id) => ({
    id: id,
  }));
}

export async function generateMetadata({ params }: { params: { id: string } }) {
  const recipe = await getRecipe(params.id);

  if (!recipe) {
    return {
      title: "Recette non trouvée - Recettes4U"
    };
  }

  return {
    title: `${recipe.name} - Recettes4U`,
    description: `Découvrez comment préparer ${recipe.name}. Recette ${recipe.cuisine.toLowerCase()} pour ${recipe.servings} personnes en ${recipe.prepTimeMinutes + recipe.cookTimeMinutes} minutes.`,
    openGraph: {
      title: recipe.name,
      description: `Recette ${recipe.cuisine.toLowerCase()} - ${recipe.difficulty}`,
      images: [recipe.image],
    },
  };
}

export default async function RecipeDetailPage({ params }: { params: { id: string } }) {
  const recipe = await getRecipe(params.id);

  if (!recipe) {
    notFound();
  }

  return (
    <>
      <Head>
        <title>{recipe.name} - Recettes4U</title>
        <meta name="description" content={`Découvrez comment préparer ${recipe.name}`} />
      </Head>

      <div className="min-h-screen bg-background">
        <Header />

        <main className="py-8">
          {/* Hero Section */}
          <section className="px-4">
            <div className="container mx-auto">
              <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
                {/* Image */}
                <div className="relative">
                  <Image
                    src={recipe.image}
                    alt={recipe.name}
                    width={600}
                    height={400}
                    className="w-full h-96 object-cover rounded-2xl"
                    priority
                  />
                  <div className="absolute top-4 right-4">
                    <Button size="icon" variant="secondary" className="rounded-full">
                      <Heart className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* Recipe Info */}
                <div className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge variant="outline">{recipe.cuisine}</Badge>
                      <Badge
                        variant={recipe.difficulty === "Easy" ? "default" :
                                recipe.difficulty === "Medium" ? "secondary" : "destructive"}
                      >
                        {recipe.difficulty}
                      </Badge>
                      {recipe.tags.slice(0, 2).map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <h1 className="text-3xl md:text-4xl font-bold">{recipe.name}</h1>

                    <div className="flex items-center gap-1">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-5 h-5 ${i < Math.floor(recipe.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-muted-foreground ml-2">
                        {recipe.rating} ({recipe.reviewCount} avis)
                      </span>
                    </div>
                  </div>

                  {/* Recipe Stats */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <Card>
                      <CardContent className="p-4 text-center">
                        <Clock className="w-6 h-6 mx-auto mb-2 text-primary" />
                        <div className="text-sm font-medium">Préparation</div>
                        <div className="text-xs text-muted-foreground">{recipe.prepTimeMinutes} min</div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="p-4 text-center">
                        <ChefHat className="w-6 h-6 mx-auto mb-2 text-primary" />
                        <div className="text-sm font-medium">Cuisson</div>
                        <div className="text-xs text-muted-foreground">{recipe.cookTimeMinutes} min</div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="p-4 text-center">
                        <Users className="w-6 h-6 mx-auto mb-2 text-primary" />
                        <div className="text-sm font-medium">Portions</div>
                        <div className="text-xs text-muted-foreground">{recipe.servings} pers.</div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="p-4 text-center">
                        <Flame className="w-6 h-6 mx-auto mb-2 text-primary" />
                        <div className="text-sm font-medium">Calories</div>
                        <div className="text-xs text-muted-foreground">{recipe.caloriesPerServing}/portion</div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Recipe Details */}
          <section className="px-4 py-12">
            <div className="container mx-auto max-w-4xl">
              <Tabs defaultValue="ingredients" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="ingredients">Ingrédients</TabsTrigger>
                  <TabsTrigger value="instructions">Instructions</TabsTrigger>
                </TabsList>

                <TabsContent value="ingredients" className="mt-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <ChefHat className="w-5 h-5" />
                        Ingrédients ({recipe.servings} personnes)
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3">
                        {recipe.ingredients.map((ingredient, index) => (
                          <li key={index} className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0"></div>
                            <span>{ingredient}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="instructions" className="mt-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Star className="w-5 h-5" />
                        Instructions de préparation
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ol className="space-y-4">
                        {recipe.instructions.map((instruction, index) => (
                          <li key={index} className="flex gap-4">
                            <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-semibold flex-shrink-0">
                              {index + 1}
                            </div>
                            <p className="leading-relaxed pt-1">{instruction}</p>
                          </li>
                        ))}
                      </ol>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </section>

          {/* CTA Section */}
          <section className="px-4 py-12 bg-secondary/30">
            <div className="container mx-auto text-center">
              <div className="max-w-2xl mx-auto space-y-6">
                <h2 className="text-2xl font-bold">Vous avez aimé cette recette ?</h2>
                <p className="text-muted-foreground">
                  Découvrez d'autres recettes délicieuses dans notre collection
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button asChild>
                    <Link href="/recipes">
                      Voir plus de recettes
                    </Link>
                  </Button>
                  <Button variant="outline" asChild>
                    <Link href="/create">
                      Partager ma recette
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}
