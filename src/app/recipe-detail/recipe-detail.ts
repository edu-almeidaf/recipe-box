import { Component, input, computed, signal, effect } from '@angular/core';
import { RecipeModel, Ingredient } from '../models';

@Component({
  selector: 'app-recipe-detail',
  imports: [],
  templateUrl: './recipe-detail.html',
  styleUrl: './recipe-detail.css'
})
export class RecipeDetail {
  readonly recipe = input.required<RecipeModel>();
  readonly servings = input.required<number>();

  protected readonly isFavorite = signal<boolean>(false);

  constructor() {
    effect(() => {
      this.isFavorite.set(this.recipe().isFavorite);
    });
  }

  protected toggleFavorite(): void {
    this.isFavorite.update((fav: boolean): boolean => !fav);
  }

  protected readonly adjustedIngredients = computed<Ingredient[]>(() => {
    const currentRecipe = this.recipe();
    const currentServings = this.servings();
    
    return currentRecipe.ingredients.map((ing: Ingredient): Ingredient => ({
      ...ing,
      quantity: ing.quantity * (currentServings / 4)
    }));
  });
}
