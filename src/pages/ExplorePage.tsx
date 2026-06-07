import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDrunkerStore } from '../store';
import { Wine, GlassWater, AlertCircle } from 'lucide-react';

export default function ExplorePage() {
  const { materials, cabinet, getRecipesByCabinet } = useDrunkerStore();
  const [maxMissing, setMaxMissing] = useState(0);
  const cabinetMaterials = materials.filter(m => cabinet.includes(m.id));
  
  const recipes = getRecipesByCabinet(maxMissing);

  const getMatchText = (missingCount: number) => {
    if (missingCount === 0) return '可以制作';
    if (missingCount === 1) return '差1种材料';
    if (missingCount === 2) return '差2种材料';
    if (missingCount === 3) return '差3种材料';
    return '';
  };

  const getMatchColor = (missingCount: number) => {
    if (missingCount === 0) return 'bg-green-500';
    if (missingCount === 1) return 'bg-yellow-500';
    if (missingCount === 2) return 'bg-orange-500';
    if (missingCount === 3) return 'bg-red-500';
    return 'bg-gray-500';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-3">探索鸡尾酒</h1>
        <p className="text-gray-600">根据你的酒柜材料，智能推荐可以制作的鸡尾酒</p>
      </div>

      {/* 酒柜状态卡片 */}
      <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl shadow-md p-6 mb-8">
        <div className="flex items-center gap-3 mb-4">
          <Wine className="h-7 w-7 text-primary" />
          <h2 className="text-xl font-bold text-gray-800">我的酒柜</h2>
          <span className="px-3 py-1 bg-primary text-white rounded-full text-sm">
            {cabinetMaterials.length} 种材料
          </span>
        </div>
        
        {cabinetMaterials.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {cabinetMaterials.map((material) => (
              <div
                key={material.id}
                className="flex items-center gap-2 px-3 py-2 bg-white rounded-lg shadow-sm"
              >
                <GlassWater className="h-4 w-4 text-primary" />
                <span className="text-gray-800 font-medium">{material.name}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-4">
            <AlertCircle className="h-12 w-12 text-gray-300 mx-auto mb-2" />
            <p className="text-gray-500 mb-3">酒柜是空的，先去添加一些材料吧！</p>
            <Link
              to="/materials"
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
            >
              去管理材料
            </Link>
          </div>
        )}
      </div>

      {/* 筛选选项 */}
      <div className="bg-white rounded-2xl shadow-md p-6 mb-8">
        <h3 className="text-lg font-bold text-gray-800 mb-4">筛选选项</h3>
        <div className="flex flex-wrap gap-3">
          {[0, 1, 2, 3].map((count) => (
            <button
              key={count}
              onClick={() => setMaxMissing(count)}
              className={`px-5 py-2 rounded-xl font-medium transition-all ${
                maxMissing === count
                  ? 'bg-primary text-white shadow-md'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {count === 0 ? '全部材料齐全' : `差${count}种材料`}
            </button>
          ))}
        </div>
      </div>

      {/* 配方列表 */}
      {cabinetMaterials.length > 0 ? (
        recipes.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recipes.map(({ recipe, missingCount, missingMaterials }) => (
              <Link
                key={recipe.id}
                to={`/recipes/${recipe.id}`}
                className="group bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={recipe.image}
                    alt={recipe.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className={`absolute top-3 right-3 ${getMatchColor(missingCount)} text-white px-3 py-1 rounded-full text-sm font-bold`}>
                    {getMatchText(missingCount)}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{recipe.name}</h3>
                  
                  {missingCount > 0 && (
                    <div className="mb-3">
                      <p className="text-sm text-gray-500 mb-1">缺少材料：</p>
                      <div className="flex flex-wrap gap-1">
                        {missingMaterials.map((mat, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-1 bg-red-50 text-red-600 text-xs rounded-full"
                          >
                            {mat}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  <div className="flex flex-wrap gap-2 mb-3">
                    {recipe.ingredients.slice(0, 4).map((ingredient) => {
                      const material = materials.find(m => m.id === ingredient.materialId);
                      const hasMaterial = cabinet.includes(ingredient.materialId);
                      return (
                        <span
                          key={ingredient.id}
                          className={`px-2 py-1 text-xs rounded-full ${
                            hasMaterial
                              ? 'bg-green-50 text-green-600'
                              : 'bg-gray-100 text-gray-500'
                          }`}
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
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-gray-50 rounded-2xl">
            <AlertCircle className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">没有找到匹配的鸡尾酒</p>
            <p className="text-gray-400 mt-2">尝试调整筛选条件或添加更多材料到酒柜</p>
          </div>
        )
      ) : null}
    </div>
  );
}
