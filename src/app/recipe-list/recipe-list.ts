import { Component, signal, computed, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { RecipeModel } from '../models';
import { Recipe } from '../recipe';
import { DifficultyBadgePipe } from '../difficulty-badge-pipe';

@Component({
  selector: 'app-recipe-list',
  imports: [FormsModule, RouterLink, DifficultyBadgePipe],
  templateUrl: './recipe-list.html'
})
export class RecipeList {
  private readonly recipeService = inject(Recipe);

  protected readonly searchTerm = signal<string>('');

  protected readonly filteredRecipes = computed<RecipeModel[]>(() => {
    const term = this.searchTerm().toLowerCase();
    return this.recipeService.getRecipes().filter((r: RecipeModel): boolean =>
      r.name.toLowerCase().includes(term)
    );
  });
}
