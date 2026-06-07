import { Injectable, signal } from '@angular/core';
import { RecipeModel } from './models';

@Injectable({
  providedIn: 'root'
})
export class Recipe {
  private readonly apiUrl = 'http://localhost:3000/recipes';
  private readonly recipesList = signal<RecipeModel[]>([]);

  constructor() {
    void this.loadRecipes();
  }

  async loadRecipes(): Promise<void> {
    try {
      const response = await fetch(this.apiUrl);
      if (response.ok) {
        const data = await response.json() as RecipeModel[];
        this.recipesList.set(data);
      }
    } catch (error) {
      console.error('Erro ao carregar receitas:', error);
    }
  }

  getRecipes(): RecipeModel[] {
    return this.recipesList();
  }

  async fetchRecipeById(id: string): Promise<RecipeModel | null> {
    try {
      const response = await fetch(`${this.apiUrl}/${id}`);
      if (response.ok) {
        return await response.json() as RecipeModel;
      }
    } catch (error) {
      console.error('Erro ao carregar receita por ID:', error);
    }
    return null;
  }

  getRecipeById(id: string): RecipeModel | undefined {
    return this.recipesList().find((r: RecipeModel): boolean => r.id === id);
  }

  async addRecipe(newRecipe: Omit<RecipeModel, 'id' | 'isFavorite' | 'ingredients'>): Promise<void> {
    const recipeToAdd: Omit<RecipeModel, 'id'> = {
      ...newRecipe,
      isFavorite: false,
      ingredients: [
        { name: 'Ingrediente Padrão', quantity: 1, unit: 'unidade' }
      ]
    };

    try {
      const response = await fetch(this.apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(recipeToAdd)
      });

      if (response.ok) {
        await this.loadRecipes();
      }
    } catch (error) {
      console.error('Erro ao adicionar receita:', error);
    }
  }

  async toggleFavoriteOnBackend(id: string, isFav: boolean): Promise<void> {
    try {
      const response = await fetch(`${this.apiUrl}/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ isFavorite: isFav })
      });
      if (response.ok) {
        await this.loadRecipes();
      }
    } catch (error) {
      console.error('Erro ao favoritar receita no backend:', error);
    }
  }
}
