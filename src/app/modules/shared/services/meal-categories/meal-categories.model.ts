export enum CategoriesE {
  tacos = 'Tacos',
  crepes = 'Crepes',
  burgers = 'Burgers',
  drinks = 'Drinks',
  dessert = 'Dessert',
  chicken = 'Chicken',
}

export type MealCategoriesT = {
  name: CategoriesE;
  picture: string;
  key: keyof typeof CategoriesE;
};
