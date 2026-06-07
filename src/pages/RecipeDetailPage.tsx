import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useDrunkerStore } from '../store';
import { ArrowLeft, Edit2, Trash2, Plus, X, CheckCircle2 } from 'lucide-react';

export default function RecipeDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { materials, recipes, updateRecipe, deleteRecipe } = useDrunkerStore();
  const [isEditing, setIsEditing] = useState(false);
  
  const recipe = recipes.find(r => r.id === id);

  if (!recipe) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8 text-center">
        <p className="text-gray-500 text-lg">配方不存在</p>
        <Link
          to="/recipes"
          className="inline-flex items-center gap-2 mt-4 text-primary hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          返回配方列表
        </Link>
      </div>
    );
  }

  const handleDelete = () => {
    if (confirm('确定要删除这个配方吗？')) {
      deleteRecipe(recipe.id);
      navigate('/recipes');
    }
  };

  if (isEditing) {
    return <RecipeForm recipe={recipe} onCancel={() => setIsEditing(false)} onSave={updateRecipe} />;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-6">
        <Link
          to="/recipes"
          className="flex items-center gap-2 text-gray-600 hover:text-primary transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
          返回
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow-md overflow-hidden">
        <div className="relative h-80">
          <img
            src={recipe.image}
            alt={recipe.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <h1 className="text-4xl font-bold text-white">{recipe.name}</h1>
          </div>
        </div>

        <div className="p-8">
          <div className="flex gap-3 mb-8">
            <button
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl hover:bg-primary/90 transition-all"
            >
              <Edit2 className="h-5 w-5" />
              编辑配方
            </button>
            <button
              onClick={handleDelete}
              className="flex items-center gap-2 px-6 py-3 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-all"
            >
              <Trash2 className="h-5 w-5" />
              删除配方
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">材料</h2>
              <div className="space-y-3">
                {recipe.ingredients.map((ingredient) => {
                  const material = materials.find(m => m.id === ingredient.materialId);
                  return (
                    <div
                      key={ingredient.id}
                      className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl"
                    >
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                      <span className="font-medium text-gray-800">
                        {material?.name || '未知材料'}
                      </span>
                      <span className="text-gray-500 ml-auto">{ingredient.amount}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">制作步骤</h2>
              <div className="space-y-4">
                {recipe.steps.map((step, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold">
                      {index + 1}
                    </div>
                    <p className="text-gray-700 pt-1">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface RecipeFormProps {
  recipe?: any;
  onCancel: () => void;
  onSave: (id: string, data: any) => void;
}

function RecipeForm({ recipe, onCancel, onSave }: RecipeFormProps) {
  const { materials } = useDrunkerStore();
  const [formData, setFormData] = useState({
    name: recipe?.name || '',
    image: recipe?.image || '',
    ingredients: recipe?.ingredients || [],
    steps: recipe?.steps || ['']
  });

  // 图片文件转Base64
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target?.result as string;
      setFormData({ ...formData, image: base64 });
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedData = {
      ...formData,
      ingredients: formData.ingredients.filter((i: any) => i.materialId && i.amount),
      steps: formData.steps.filter((s: string) => s.trim())
    };
    if (recipe) {
      onSave(recipe.id, cleanedData);
    }
    onCancel();
  };

  const addIngredient = () => {
    setFormData({
      ...formData,
      ingredients: [...formData.ingredients, { id: Date.now().toString(), materialId: '', amount: '' }]
    });
  };

  const removeIngredient = (index: number) => {
    setFormData({
      ...formData,
      ingredients: formData.ingredients.filter((_: any, i: number) => i !== index)
    });
  };

  const updateIngredient = (index: number, field: string, value: string) => {
    setFormData({
      ...formData,
      ingredients: formData.ingredients.map((ing: any, i: number) =>
        i === index ? { ...ing, [field]: value } : ing
      )
    });
  };

  const addStep = () => {
    setFormData({
      ...formData,
      steps: [...formData.steps, '']
    });
  };

  const removeStep = (index: number) => {
    setFormData({
      ...formData,
      steps: formData.steps.filter((_: any, i: number) => i !== index)
    });
  };

  const updateStep = (index: number, value: string) => {
    setFormData({
      ...formData,
      steps: formData.steps.map((s: string, i: number) => i === index ? value : s)
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={onCancel}
          className="flex items-center gap-2 text-gray-600 hover:text-primary transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
          取消
        </button>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-md p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">
          {recipe ? '编辑配方' : '创建新配方'}
        </h1>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              配方名称
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50"
              placeholder="例如：莫吉托"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              配方图片
            </label>
            <div className="space-y-4">
              {/* 上传按钮 */}
              <label className="flex items-center justify-center gap-2 w-full px-4 py-6 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-primary hover:bg-gray-50 transition-colors">
                <Plus className="h-5 w-5 text-gray-500" />
                <span className="text-gray-600">点击选择图片 / 拖拽到这里</span>
                <input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>

              {/* 或手动输入 URL */}
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <div className="flex-1 h-px bg-gray-200" />
                或者输入图片 URL
                <div className="flex-1 h-px bg-gray-200" />
              </div>

              <input
                type="url"
                value={formData.image.startsWith('data:image') ? '' : formData.image}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50"
                placeholder="https://example.com/image.jpg"
              />
            </div>

            {/* 图片预览 */}
            {formData.image && (
              <div className="mt-4 relative group">
                <img
                  src={formData.image}
                  alt="预览"
                  className="w-full h-48 object-cover rounded-xl"
                />
              </div>
            )}
          </div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <label className="text-sm font-medium text-gray-700">材料</label>
              <button
                type="button"
                onClick={addIngredient}
                className="flex items-center gap-1 text-primary hover:underline"
              >
                <Plus className="h-4 w-4" />
                添加材料
              </button>
            </div>
            <div className="space-y-3">
              {formData.ingredients.map((ingredient: any, index: number) => (
                <div key={ingredient.id} className="flex gap-3">
                  <select
                    value={ingredient.materialId}
                    onChange={(e) => updateIngredient(index, 'materialId', e.target.value)}
                    className="flex-1 px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50"
                  >
                    <option value="">选择材料</option>
                    {materials.map((material) => (
                      <option key={material.id} value={material.id}>
                        {material.name} ({material.category})
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={ingredient.amount}
                    onChange={(e) => updateIngredient(index, 'amount', e.target.value)}
                    className="w-32 px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50"
                    placeholder="用量"
                  />
                  <button
                    type="button"
                    onClick={() => removeIngredient(index)}
                    className="p-3 text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <label className="text-sm font-medium text-gray-700">制作步骤</label>
              <button
                type="button"
                onClick={addStep}
                className="flex items-center gap-1 text-primary hover:underline"
              >
                <Plus className="h-4 w-4" />
                添加步骤
              </button>
            </div>
            <div className="space-y-3">
              {formData.steps.map((step: string, index: number) => (
                <div key={index} className="flex gap-3">
                  <div className="flex-shrink-0 w-10 h-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center font-bold">
                    {index + 1}
                  </div>
                  <input
                    type="text"
                    value={step}
                    onChange={(e) => updateStep(index, e.target.value)}
                    className="flex-1 px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50"
                    placeholder="描述这一步..."
                  />
                  <button
                    type="button"
                    onClick={() => removeStep(index)}
                    className="p-3 text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors"
            >
              取消
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-primary text-white rounded-xl hover:bg-primary/90 transition-colors"
            >
              保存配方
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
