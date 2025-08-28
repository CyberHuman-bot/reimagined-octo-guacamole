import { Component, OnInit } from '@angular/core';
import { MealCategoriesService } from 'src/app/modules/shared/services/meal-categories/meal-categories.service';
import { MealOptionsService } from 'src/app/modules/shared/services/meal-options/meal-options.service';
import { MealListT } from 'src/app/modules/shared/services/meal-list/meal-list.model';
import { MealListService } from 'src/app/modules/shared/services/meal-list/meal-list.service';

@Component({
  selector: 'app-meal-list',
  templateUrl: './meal-list.component.html',
  styleUrls: ['./meal-list.component.scss'],
})
export class MealListComponent implements OnInit {
  categories = [
    { name: 'Tacos', key: 'tacos' },
    { name: 'Crepes', key: 'Crepes' },
    { name: 'Burgers', key: 'Burgers' },
    { name: 'Drinks', key: 'drinks' },
    { name: 'Dessert', key: 'Dessert' },
    { name: 'Chicken', key: 'Chicken' },
  ];

  // strongly type groupedMeals
  groupedMeals: { [key: string]: MealListT[] } = {};

  constructor(
    private mealListService: MealListService,
    private mealOptionsService: MealOptionsService,
    private mealCategoriesService: MealCategoriesService
  ) {}

  ngOnInit(): void {
    this.updateLists();

    this.mealCategoriesService.selectedMealCategory.subscribe(() => {
      this.updateLists();
    });
  }

  selectMeal(meal: MealListT): void {
    this.mealOptionsService.setSelectedMeal(meal);
  }

  private updateLists(): void {
    const allItems = this.mealListService.mealList;

    this.groupedMeals = allItems.reduce<{ [key: string]: MealListT[] }>(
      (groups, item) => {
        const key = item.categoryKey.toLowerCase();
        if (!groups[key]) {
          groups[key] = [];
        }
        groups[key].push(item);
        return groups;
      },
      {}
    );
  }
}
