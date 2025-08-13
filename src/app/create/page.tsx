'use client';

import React, { useState, useEffect } from 'react';
import { ChefHat, Clock, Users, BarChart3, Edit3, Plus, Download, Upload } from 'lucide-react';

interface Ingredient {
  id: string;
  quantity: string;
  unit: string;
  name: string;
}

interface Instruction {
  id: string;
  step: number;
  description: string;
}

interface RecipeData {
  name: string;
  category: string;
  description: string;
  prepTime: number;
  cookTime: number;
  servings: number;
  difficulty: string;
  ingredients: Ingredient[];
  instructions: Instruction[];
}

interface Recipe {
  id: number;
  name: string;
  ingredients: string[];
  instructions: string[];
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  servings: number;
  difficulty: string;
  cuisine: string;
  caloriesPerServing: number;
  tags: string[];
  userId: number;
  image: string;
  rating: number;
  reviewCount: number;
  mealType: string[];
}

interface RecipeDatabase {
  recipes: Recipe[];
  total: number;
}

export default function CreateRecipePage() {
  const [recipe, setRecipe] = useState<RecipeData>({
    name: '',
    category: '',
    description: '',
    prepTime: 30,
    cookTime: 45,
    servings: 4,
    difficulty: 'Niveau',
    ingredients: [],
    instructions: [{ id: '1', step: 1, description: '' }]
  });

  const [newIngredient, setNewIngredient] = useState({
    quantity: '',
    unit: 'Unité',
    name: ''
  });

  // Stockage local des recettes ajoutées
  const [recipeDatabase, setRecipeDatabase] = useState<RecipeDatabase>({
    recipes: [],
    total: 0
  });

  // Charger les recettes au démarrage
  useEffect(() => {
    const savedRecipes = localStorage.getItem('personalRecipeDB');
    if (savedRecipes) {
      try {
        const parsedDB = JSON.parse(savedRecipes);
        setRecipeDatabase(parsedDB);
      } catch (error) {
        console.error('Erreur lors du chargement des recettes:', error);
        // Initialiser avec une base vide
        const emptyDB = { recipes: [], total: 0 };
        setRecipeDatabase(emptyDB);
        localStorage.setItem('personalRecipeDB', JSON.stringify(emptyDB));
      }
    } else {
      // Initialiser avec une base vide
      const emptyDB = { recipes: [], total: 0 };
      setRecipeDatabase(emptyDB);
      localStorage.setItem('personalRecipeDB', JSON.stringify(emptyDB));
    }
  }, []);

  // Sauvegarder dans localStorage à chaque modification
  const saveToLocalStorage = (database: RecipeDatabase) => {
    localStorage.setItem('personalRecipeDB', JSON.stringify(database));
  };

  // Télécharger le fichier JSON
  const downloadJSON = () => {
    const dataStr = JSON.stringify(recipeDatabase, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = 'personal-recipes.json';
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  // Importer un fichier JSON
  const handleFileImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type === 'application/json') {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const importedData = JSON.parse(e.target?.result as string);
          if (importedData.recipes && Array.isArray(importedData.recipes)) {
            setRecipeDatabase(importedData);
            saveToLocalStorage(importedData);
            alert(`${importedData.total} recettes importées avec succès !`);
          } else {
            alert('Format de fichier invalide. Le fichier doit contenir un objet avec une propriété "recipes".');
          }
        } catch (error) {
          alert('Erreur lors de l\'importation du fichier JSON.');
        }
      };
      reader.readAsText(file);
    } else {
      alert('Veuillez sélectionner un fichier JSON valide.');
    }
    // Reset input
    event.target.value = '';
  };

  const categories = [
    'Choisir une catégorie',
    'Entrées',
    'Plats principaux',
    'Desserts',
    'Boissons',
    'Apéritifs',
    'Soupes',
    'Salades'
  ];

  const units = [
    'Unité',
    'g',
    'kg',
    'ml',
    'l',
    'cuillère à soupe',
    'cuillère à café',
    'tasse',
    'pièce(s)'
  ];

  const difficulties = [
    'Niveau',
    'Facile',
    'Moyen',
    'Difficile'
  ];

  const addIngredient = () => {
    if (newIngredient.name.trim()) {
      const ingredient: Ingredient = {
        id: Date.now().toString(),
        quantity: newIngredient.quantity,
        unit: newIngredient.unit === 'Unité' ? '' : newIngredient.unit,
        name: newIngredient.name
      };
      
      setRecipe(prev => ({
        ...prev,
        ingredients: [...prev.ingredients, ingredient]
      }));
      
      setNewIngredient({ quantity: '', unit: 'Unité', name: '' });
    }
  };

  const removeIngredient = (id: string) => {
    setRecipe(prev => ({
      ...prev,
      ingredients: prev.ingredients.filter(ing => ing.id !== id)
    }));
  };

  const addInstruction = () => {
    const newStep = recipe.instructions.length + 1;
    const newInstruction: Instruction = {
      id: Date.now().toString(),
      step: newStep,
      description: ''
    };
    
    setRecipe(prev => ({
      ...prev,
      instructions: [...prev.instructions, newInstruction]
    }));
  };

  const updateInstruction = (id: string, description: string) => {
    setRecipe(prev => ({
      ...prev,
      instructions: prev.instructions.map(inst =>
        inst.id === id ? { ...inst, description } : inst
      )
    }));
  };

  const removeInstruction = (id: string) => {
    setRecipe(prev => ({
      ...prev,
      instructions: prev.instructions
        .filter(inst => inst.id !== id)
        .map((inst, index) => ({ ...inst, step: index + 1 }))
    }));
  };

  const createRecipe = async () => {
    try {
      // Validation des champs requis
      if (!recipe.name.trim()) {
        alert('Veuillez saisir un nom de recette');
        return;
      }
      
      if (recipe.category === 'Choisir une catégorie' || !recipe.category) {
        alert('Veuillez choisir une catégorie');
        return;
      }

      if (recipe.ingredients.length === 0) {
        alert('Veuillez ajouter au moins un ingrédient');
        return;
      }

      if (recipe.instructions.some(inst => !inst.description.trim())) {
        alert('Veuillez remplir toutes les étapes de préparation');
        return;
      }

      // Générer un nouvel ID (le plus haut ID + 1)
      const newId = recipeDatabase.recipes.length > 0 
        ? Math.max(...recipeDatabase.recipes.map(r => r.id)) + 1 
        : 1;

      // Créer la nouvelle recette avec la structure exacte de DummyJSON
      const newRecipe: Recipe = {
        id: newId,
        name: recipe.name,
        ingredients: recipe.ingredients.map(ing => 
          `${ing.quantity} ${ing.unit} ${ing.name}`.replace(/\s+/g, ' ').trim()
        ),
        instructions: recipe.instructions.map(inst => inst.description),
        prepTimeMinutes: recipe.prepTime,
        cookTimeMinutes: recipe.cookTime,
        servings: recipe.servings,
        difficulty: recipe.difficulty === 'Niveau' ? 'Easy' : recipe.difficulty,
        cuisine: recipe.category,
        caloriesPerServing: Math.floor(Math.random() * 400) + 200,
        tags: [
          recipe.category.toLowerCase().replace(/\s+/g, ''),
          recipe.difficulty.toLowerCase()
        ].filter(tag => tag !== 'niveau'),
        userId: 1,
        image: `https://cdn.dummyjson.com/recipe-images/${Math.floor(Math.random() * 30) + 1}.webp`,
        rating: Number((Math.random() * 2 + 3).toFixed(1)), // Rating entre 3.0 et 5.0
        reviewCount: Math.floor(Math.random() * 150) + 10,
        mealType: [recipe.category]
      };

      // Mettre à jour la base de données
      const updatedDatabase: RecipeDatabase = {
        recipes: [...recipeDatabase.recipes, newRecipe],
        total: recipeDatabase.total + 1
      };

      // Sauvegarder dans l'état et localStorage
      setRecipeDatabase(updatedDatabase);
      saveToLocalStorage(updatedDatabase);

      console.log('Nouvelle recette ajoutée:', newRecipe);
      console.log('Base de données mise à jour:', updatedDatabase);

      alert(`Recette "${recipe.name}" créée avec succès !\nID: ${newId}\nTotal de recettes: ${updatedDatabase.total}`);
      
      // Réinitialiser le formulaire
      setRecipe({
        name: '',
        category: '',
        description: '',
        prepTime: 30,
        cookTime: 45,
        servings: 4,
        difficulty: 'Niveau',
        ingredients: [],
        instructions: [{ id: '1', step: 1, description: '' }]
      });

    } catch (error) {
      console.error('Erreur lors de la création de la recette:', error);
      alert('Erreur lors de la création de la recette. Veuillez réessayer.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-orange-100 p-4">
      <div className="max-w-2xl mx-auto">
        {/* Header avec contrôles JSON */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <ChefHat className="w-8 h-8 text-orange-500" />
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Créer une recette</h1>
              <p className="text-sm text-gray-600">
                Base de données: {recipeDatabase.total} recette{recipeDatabase.total > 1 ? 's' : ''}
              </p>
            </div>
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={downloadJSON}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium transition-colors"
            >
              <Download className="w-4 h-4" />
              Télécharger JSON
            </button>
            <label className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium transition-colors cursor-pointer">
              <Upload className="w-4 h-4" />
              Importer JSON
              <input
                type="file"
                accept=".json"
                onChange={handleFileImport}
                className="hidden"
              />
            </label>
          </div>
        </div>
        
        <p className="text-gray-600 mb-8">Partagez votre création culinaire avec la communauté</p>

        {/* Informations générales */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-6 h-6 bg-gray-100 rounded flex items-center justify-center">
              <span className="text-sm">📝</span>
            </div>
            <h2 className="text-lg font-semibold text-gray-800">Informations générales</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nom de la recette *
              </label>
              <input
                type="text"
                placeholder="Ex: Tarte aux pommes"
                value={recipe.name}
                onChange={(e) => setRecipe(prev => ({ ...prev, name: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Catégorie
              </label>
              <select
                value={recipe.category}
                onChange={(e) => setRecipe(prev => ({ ...prev, category: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              placeholder="Décrivez votre recette en quelques mots..."
              value={recipe.description}
              onChange={(e) => setRecipe(prev => ({ ...prev, description: e.target.value }))}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
            />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Clock className="w-4 h-4 inline mr-1" />
                Préparation (min)
              </label>
              <input
                type="number"
                value={recipe.prepTime}
                onChange={(e) => setRecipe(prev => ({ ...prev, prepTime: parseInt(e.target.value) || 0 }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Clock className="w-4 h-4 inline mr-1" />
                Cuisson (min)
              </label>
              <input
                type="number"
                value={recipe.cookTime}
                onChange={(e) => setRecipe(prev => ({ ...prev, cookTime: parseInt(e.target.value) || 0 }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Users className="w-4 h-4 inline mr-1" />
                Portions
              </label>
              <input
                type="number"
                value={recipe.servings}
                onChange={(e) => setRecipe(prev => ({ ...prev, servings: parseInt(e.target.value) || 1 }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <BarChart3 className="w-4 h-4 inline mr-1" />
                Difficulté
              </label>
              <select
                value={recipe.difficulty}
                onChange={(e) => setRecipe(prev => ({ ...prev, difficulty: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                {difficulties.map(diff => (
                  <option key={diff} value={diff}>{diff}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Ingrédients */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Edit3 className="w-5 h-5 text-orange-500" />
              <h2 className="text-lg font-semibold text-gray-800">Ingrédients</h2>
            </div>
            <button
              onClick={addIngredient}
              className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium transition-colors"
            >
              <Plus className="w-4 h-4" />
              Ajouter ingrédient
            </button>
          </div>

          <div className="grid grid-cols-12 gap-2 mb-3">
            <input
              type="text"
              placeholder="Qté"
              value={newIngredient.quantity}
              onChange={(e) => setNewIngredient(prev => ({ ...prev, quantity: e.target.value }))}
              className="col-span-2 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
            />
            
            <select
              value={newIngredient.unit}
              onChange={(e) => setNewIngredient(prev => ({ ...prev, unit: e.target.value }))}
              className="col-span-3 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
            >
              {units.map(unit => (
                <option key={unit} value={unit}>{unit}</option>
              ))}
            </select>
            
            <input
              type="text"
              placeholder="Nom de l'ingrédient"
              value={newIngredient.name}
              onChange={(e) => setNewIngredient(prev => ({ ...prev, name: e.target.value }))}
              onKeyPress={(e) => e.key === 'Enter' && addIngredient()}
              className="col-span-7 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
            />
          </div>

          {recipe.ingredients.length > 0 && (
            <div className="space-y-2 mt-4">
              {recipe.ingredients.map((ingredient) => (
                <div key={ingredient.id} className="flex items-center justify-between bg-gray-50 px-3 py-2 rounded-lg">
                  <span className="text-sm">
                    {ingredient.quantity} {ingredient.unit} {ingredient.name}
                  </span>
                  <button
                    onClick={() => removeIngredient(ingredient.id)}
                    className="text-red-500 hover:text-red-700 text-sm"
                  >
                    Supprimer
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Instructions */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-gray-100 rounded flex items-center justify-center">
                <span className="text-sm">📋</span>
              </div>
              <h2 className="text-lg font-semibold text-gray-800">Instructions</h2>
            </div>
            <button
              onClick={addInstruction}
              className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium transition-colors"
            >
              <Plus className="w-4 h-4" />
              Ajouter étape
            </button>
          </div>

          <div className="space-y-3">
            {recipe.instructions.map((instruction) => (
              <div key={instruction.id} className="flex gap-3">
                <div className="w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center font-semibold text-sm flex-shrink-0 mt-1">
                  {instruction.step}
                </div>
                <div className="flex-1">
                  <textarea
                    placeholder={`Étape ${instruction.step}: Décrivez cette étape de préparation...`}
                    value={instruction.description}
                    onChange={(e) => updateInstruction(instruction.id, e.target.value)}
                    rows={2}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none text-sm"
                  />
                  {recipe.instructions.length > 1 && (
                    <button
                      onClick={() => removeInstruction(instruction.id)}
                      className="text-red-500 hover:text-red-700 text-sm mt-1"
                    >
                      Supprimer cette étape
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* Bouton de création */}
        <div className="text-center">
          <button
            onClick={createRecipe}
            className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold text-lg transition-colors shadow-lg hover:shadow-xl"
          >
            🍳 Créer la recette
          </button>
        </div>
      </div>
    </div>
  );
}