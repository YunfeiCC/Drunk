import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDrunkerStore } from '../store';
import { ArrowLeft, Plus, X } from 'lucide-react';

export default function NewRecipePage() {
  const navigate = useNavigate();
  const { materials, addRecipe } = useDrunkerStore();
  const [formData, setFormData] = useState({
    name: '',
    image: '',
    ingredients: [{ id: '1', materialId: '', amount: '' }],
    steps: ['']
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
      ingredients: formData.ingredients.filter((i) => i.materialId && i.amount),
      steps: formData.steps.filter((s) => s.trim())
    };
    addRecipe(cleanedData);
    navigate('/recipes');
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
      ingredients: formData.ingredients.filter((_, i) => i !== index)
    });
  };

  const updateIngredient = (index: number, field: string, value: string) => {
    setFormData({
      ...formData,
      ingredients: formData.ingredients.map((ing, i) =>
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
      steps: formData.steps.filter((_, i) => i !== index)
    });
  };

  const updateStep = (index: number, value: string) => {
    setFormData({
      ...formData,
      steps: formData.steps.map((s, i) => i === index ? value : s)
    });
  };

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

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-md p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">创建新配方</h1>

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
              {formData.ingredients.map((ingredient, index) => (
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
                  {formData.ingredients.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeIngredient(index)}
                      className="p-3 text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  )}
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
              {formData.steps.map((step, index) => (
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
                  {formData.steps.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeStep(index)}
                      className="p-3 text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <Link
              to="/recipes"
              className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors text-center"
            >
              取消
            </Link>
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-primary text-white rounded-xl hover:bg-primary/90 transition-colors"
            >
              创建配方
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
