export interface Material {
  id: string;
  name: string;
  category: Category;
}

export interface RecipeIngredient {
  id: string;
  materialId: string;
  amount: string;
}

export interface Recipe {
  id: string;
  name: string;
  image: string;
  ingredients: RecipeIngredient[];
  steps: string[];
}

export const CATEGORIES = [
  '基酒',
  '利口酒',
  '糖类',
  '蔬果类',
  '香料',
  '其他'
] as const;

export type Category = typeof CATEGORIES[number];
