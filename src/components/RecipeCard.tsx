import { Link } from 'react-router-dom';
import { Recipe, Material } from '../types';
import { ChevronRight } from 'lucide-react';

interface RecipeCardProps {
  recipe: Recipe;
  materials: Material[];
  matchPercentage?: number;
}

export default function RecipeCard({ recipe, materials, matchPercentage }: RecipeCardProps) {
  return (
    <Link
      to={`/recipes/${recipe.id}`}
      className="group bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={recipe.image}
          alt={recipe.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {matchPercentage !== undefined && (
          <div className="absolute top-3 right-3 bg-secondary text-primary px-3 py-1 rounded-full text-sm font-bold">
            {matchPercentage}% 匹配
          </div>
        )}
      </div>
      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-800 mb-3">{recipe.name}</h3>
        <div className="flex flex-wrap gap-2 mb-4">
          {recipe.ingredients.slice(0, 4).map((ingredient) => {
            const material = materials.find(m => m.id === ingredient.materialId);
            return (
              <span
                key={ingredient.id}
                className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full"
              >
                {material?.name || '未知材料'}
              </span>
            );
          })}
          {recipe.ingredients.length > 4 && (
            <span className="px-2 py-1 bg-gray-100 text-gray-500 text-xs rounded-full">
              +{recipe.ingredients.length - 4}
            </span>
          )}
        </div>
        <div className="flex items-center text-primary font-medium group-hover:gap-3 transition-all">
          <span>查看详情</span>
          <ChevronRight className="h-4 w-4" />
        </div>
      </div>
    </Link>
  );
}
