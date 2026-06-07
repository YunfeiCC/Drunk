import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDrunkerStore } from '../store';
import RecipeCard from '../components/RecipeCard';
import { Search, Plus, BookOpen } from 'lucide-react';

export default function RecipesPage() {
  const { materials, recipes } = useDrunkerStore();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredRecipes = recipes.filter(recipe =>
    recipe.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">我的配方</h1>
          <p className="text-gray-600 mt-1">管理你的鸡尾酒配方库</p>
        </div>
        <Link
          to="/recipes/new"
          className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl"
        >
          <Plus className="h-5 w-5" />
          新建配方
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow-md p-6 mb-8">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
          <input
            type="text"
            placeholder="搜索配方..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>
      </div>

      {filteredRecipes.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRecipes.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              materials={materials}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-gray-50 rounded-2xl">
          <BookOpen className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-lg">
            {searchTerm ? '没有找到匹配的配方' : '还没有任何配方'}
          </p>
          <p className="text-gray-400 mt-2">
            {searchTerm ? '尝试其他搜索词' : '开始创建你的第一个配方吧'}
          </p>
          {!searchTerm && (
            <Link
              to="/recipes/new"
              className="inline-flex items-center gap-2 mt-6 px-6 py-3 bg-primary text-white rounded-xl hover:bg-primary/90 transition-all"
            >
              <Plus className="h-5 w-5" />
              创建配方
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
