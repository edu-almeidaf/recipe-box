import { Component, signal } from '@angular/core';
import { RecipeDetail } from '../recipe-detail/recipe-detail';
import { RecipeModel } from '../models';
import { MOCK_RECIPES } from '../mock-recipes';

@Component({
  selector: 'app-recipe-list',
  imports: [RecipeDetail],
  templateUrl: './recipe-list.html',
  styleUrl: './recipe-list.css'
})
export class RecipeList {
  protected readonly recipe = signal<RecipeModel>(MOCK_RECIPES[0]);
  protected readonly servings = signal<number>(4);

  protected selectCarbonara(): void {
    this.recipe.set(MOCK_RECIPES[0]);
  }

  protected selectCaprese(): void {
    this.recipe.set(MOCK_RECIPES[1]);
  }

  protected incrementServings(): void {
    this.servings.update((s: number): number => s + 1);
  }

  protected decrementServings(): void {
    this.servings.update((s: number): number => s > 1 ? s - 1 : 1);
  }
}
