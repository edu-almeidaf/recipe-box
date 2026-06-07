import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Recipe } from '../recipe';

@Component({
  selector: 'app-recipe-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './recipe-form.html'
})
export class RecipeForm {
  private readonly recipeService = inject(Recipe);
  private readonly router = inject(Router);

  protected readonly recipeForm = new FormGroup({
    name: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3)]
    }),
    description: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(5)]
    }),
    imgUrl: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required]
    }),
    difficulty: new FormControl<'facil' | 'medio' | 'dificil'>('facil', {
      nonNullable: true,
      validators: [Validators.required]
    })
  });

  protected onSubmit(): void {
    if (this.recipeForm.valid) {
      const formValue = this.recipeForm.getRawValue();
      void this.recipeService.addRecipe({
        name: formValue.name,
        description: formValue.description,
        imgUrl: formValue.imgUrl,
        difficulty: formValue.difficulty
      });
      void this.router.navigate(['/recipes']);
    }
  }
}
