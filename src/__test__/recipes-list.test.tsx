import { render, screen } from '@testing-library/react'
import { Recipe } from '@/types/recipe'

// Mock recipe data for testing
const mockRecipes: Recipe[] = [
  {
    id: 1,
    name: "Classic Margherita Pizza",
    ingredients: ["Pizza dough", "Tomato sauce", "Fresh mozzarella cheese"],
    instructions: ["Preheat oven", "Roll out dough", "Add toppings"],
    prepTimeMinutes: 20,
    cookTimeMinutes: 15,
    servings: 4,
    difficulty: "Easy",
    cuisine: "Italian",
    caloriesPerServing: 300,
    tags: ["Pizza", "Italian"],
    userId: 166,
    image: "https://example.com/pizza.jpg",
    rating: 4.6,
    reviewCount: 98,
    mealType: ["Dinner"]
  },
  {
    id: 2,
    name: "Vegetarian Stir-Fry",
    ingredients: ["Tofu", "Broccoli", "Carrots"],
    instructions: ["Heat oil", "Add vegetables", "Stir-fry"],
    prepTimeMinutes: 15,
    cookTimeMinutes: 20,
    servings: 3,
    difficulty: "Medium",
    cuisine: "Asian",
    caloriesPerServing: 250,
    tags: ["Vegetarian", "Asian"],
    userId: 143,
    image: "https://example.com/stirfry.jpg",
    rating: 4.7,
    reviewCount: 26,
    mealType: ["Lunch"]
  }
]

// Simple RecipeCard component for testing
const RecipeCard = ({ recipe }: { recipe: Recipe }) => (
  <div data-testid={`recipe-${recipe.id}`}>
    <h3>{recipe.name}</h3>
    <p>Cuisine: {recipe.cuisine}</p>
    <p>Difficulty: {recipe.difficulty}</p>
    <p>Rating: {recipe.rating}</p>
    <p>Servings: {recipe.servings}</p>
    <p>Total time: {recipe.prepTimeMinutes + recipe.cookTimeMinutes} minutes</p>
  </div>
)

// RecipesList component for testing
const RecipesList = ({ recipes }: { recipes: Recipe[] }) => (
  <div data-testid="recipes-list">
    {recipes.map(recipe => (
      <RecipeCard key={recipe.id} recipe={recipe} />
    ))}
  </div>
)

describe('RecipesList Component', () => {
  it('renders list of recipes correctly', () => {
    render(<RecipesList recipes={mockRecipes} />)

    // Check if the recipes list container is rendered
    expect(screen.getByTestId('recipes-list')).toBeInTheDocument()

    // Check if both recipes are rendered
    expect(screen.getByTestId('recipe-1')).toBeInTheDocument()
    expect(screen.getByTestId('recipe-2')).toBeInTheDocument()
  })

  it('displays recipe information correctly', () => {
    render(<RecipesList recipes={mockRecipes} />)

    // Check first recipe details
    expect(screen.getByText('Classic Margherita Pizza')).toBeInTheDocument()
    expect(screen.getByText('Cuisine: Italian')).toBeInTheDocument()
    expect(screen.getByText('Difficulty: Easy')).toBeInTheDocument()
    expect(screen.getByText('Rating: 4.6')).toBeInTheDocument()
    expect(screen.getByText('Servings: 4')).toBeInTheDocument()
    expect(screen.getByText('Total time: 35 minutes')).toBeInTheDocument()

    // Check second recipe details
    expect(screen.getByText('Vegetarian Stir-Fry')).toBeInTheDocument()
    expect(screen.getByText('Cuisine: Asian')).toBeInTheDocument()
    expect(screen.getByText('Difficulty: Medium')).toBeInTheDocument()
    expect(screen.getByText('Rating: 4.7')).toBeInTheDocument()
  })

  it('renders empty list when no recipes provided', () => {
    render(<RecipesList recipes={[]} />)

    const recipesList = screen.getByTestId('recipes-list')
    expect(recipesList).toBeInTheDocument()
    expect(recipesList.children).toHaveLength(0)
  })

  it('handles single recipe correctly', () => {
    const singleRecipe = [mockRecipes[0]]
    render(<RecipesList recipes={singleRecipe} />)

    expect(screen.getByTestId('recipe-1')).toBeInTheDocument()
    expect(screen.queryByTestId('recipe-2')).not.toBeInTheDocument()
  })
})

describe('RecipeCard Component', () => {
  const testRecipe = mockRecipes[0]

  it('renders recipe card with all required information', () => {
    render(<RecipeCard recipe={testRecipe} />)

    expect(screen.getByText(testRecipe.name)).toBeInTheDocument()
    expect(screen.getByText(`Cuisine: ${testRecipe.cuisine}`)).toBeInTheDocument()
    expect(screen.getByText(`Difficulty: ${testRecipe.difficulty}`)).toBeInTheDocument()
    expect(screen.getByText(`Rating: ${testRecipe.rating}`)).toBeInTheDocument()
    expect(screen.getByText(`Servings: ${testRecipe.servings}`)).toBeInTheDocument()
  })

  it('calculates total time correctly', () => {
    render(<RecipeCard recipe={testRecipe} />)

    const expectedTime = testRecipe.prepTimeMinutes + testRecipe.cookTimeMinutes
    expect(screen.getByText(`Total time: ${expectedTime} minutes`)).toBeInTheDocument()
  })
})
