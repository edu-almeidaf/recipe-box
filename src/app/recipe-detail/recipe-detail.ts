import { Component, inject, signal, computed } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Recipe } from '../recipe';
import { RecipeModel, Ingredient } from '../models';

@Component({
  selector: 'app-recipe-detail',
  imports: [RouterLink],
  templateUrl: './recipe-detail.html'
})
export class RecipeDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly recipeService = inject(Recipe);

  protected readonly recipe = signal<RecipeModel | null>(null);
  protected readonly servings = signal<number>(4);
  protected readonly isFavorite = signal<boolean>(false);

  constructor() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id !== null) {
      void this.loadRecipe(id);
    }
  }

  private async loadRecipe(id: string): Promise<void> {
    const found = await this.recipeService.fetchRecipeById(id);
    if (found) {
      this.recipe.set(found);
      this.isFavorite.set(found.isFavorite);
    }
  }

  protected async toggleFavorite(): Promise<void> {
    const current = this.recipe();
    if (current) {
      const nextFav = !this.isFavorite();
      this.isFavorite.set(nextFav);
      await this.recipeService.toggleFavoriteOnBackend(current.id, nextFav);
    }
  }

  protected incrementServings(): void {
    this.servings.update((s: number): number => s + 1);
  }

  protected decrementServings(): void {
    this.servings.update((s: number): number => s > 1 ? s - 1 : 1);
  }

  protected readonly adjustedIngredients = computed<Ingredient[]>(() => {
    const currentRecipe = this.recipe();
    if (!currentRecipe) {
      return [];
    }
    const currentServings = this.servings();
    
    return currentRecipe.ingredients.map((ing: Ingredient): Ingredient => ({
      ...ing,
      quantity: ing.quantity * (currentServings / 4)
    }));
  });
}
