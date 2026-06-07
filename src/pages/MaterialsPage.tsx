import { useState } from 'react';
import { useDrunkerStore } from '../store';
import { CATEGORIES, Category } from '../types';
import { Plus, Edit2, Trash2, Search, FlaskConical, Wine, X } from 'lucide-react';

export default function MaterialsPage() {
  const { materials, cabinet, addMaterial, updateMaterial, deleteMaterial, toggleInCabinet } = useDrunkerStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | 'all'>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMaterial, setEditingMaterial] = useState<{ id: string; name: string; category: Category } | null>(null);
  const [formData, setFormData] = useState({ name: '', category: CATEGORIES[0] as Category });

  const filteredMaterials = materials.filter(material => {
    const matchesSearch = material.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || material.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingMaterial) {
      updateMaterial(editingMaterial.id, formData);
    } else {
      addMaterial(formData);
    }
    resetForm();
  };

  const handleEdit = (material: typeof materials[0]) => {
    setEditingMaterial(material);
    setFormData({ name: material.name, category: material.category });
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('确定要删除这个材料吗？')) {
      deleteMaterial(id);
    }
  };

  const resetForm = () => {
    setFormData({ name: '', category: CATEGORIES[0] });
    setEditingMaterial(null);
    setIsModalOpen(false);
  };

  const cabinetMaterials = materials.filter(m => cabinet.includes(m.id));

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">材料管理</h1>
          <p className="text-gray-600 mt-1">管理你的鸡尾酒材料库</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl"
        >
          <Plus className="h-5 w-5" />
          添加材料
        </button>
      </div>

      {/* 酒柜展示区 */}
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
                <span className="text-gray-800 font-medium">{material.name}</span>
                <button
                  onClick={() => toggleInCabinet(material.id)}
                  className="text-gray-400 hover:text-red-500 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">酒柜是空的，点击下面材料旁边的酒杯图标添加材料到酒柜</p>
        )}
      </div>

      <div className="bg-white rounded-2xl shadow-md p-6 mb-8">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="搜索材料..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 rounded-xl transition-all ${
                selectedCategory === 'all'
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              全部
            </button>
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-xl transition-all ${
                  selectedCategory === category
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {filteredMaterials.map((material) => {
          const inCabinet = cabinet.includes(material.id);
          return (
            <div
              key={material.id}
              className={`bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition-all group ${
                inCabinet ? 'ring-2 ring-primary' : ''
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-12 h-12 ${inCabinet ? 'bg-primary/20' : 'bg-primary/10'} rounded-xl flex items-center justify-center`}>
                  <FlaskConical className={`h-6 w-6 ${inCabinet ? 'text-primary' : 'text-primary'}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-gray-800 truncate">{material.name}</h3>
                  <span className="text-xs text-gray-500">{material.category}</span>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(material)}
                    className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    <Edit2 className="h-4 w-4" />
                    <span className="text-sm">编辑</span>
                  </button>
                  <button
                    onClick={() => handleDelete(material.id)}
                    className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                    <span className="text-sm">删除</span>
                  </button>
                </div>
                <button
                  onClick={() => toggleInCabinet(material.id)}
                  className={`w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                    inCabinet
                      ? 'bg-primary text-white hover:bg-primary/90'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <Wine className="h-4 w-4" />
                  <span className="text-sm">{inCabinet ? '已在酒柜' : '加入酒柜'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filteredMaterials.length === 0 && (
        <div className="text-center py-20 bg-gray-50 rounded-2xl">
          <FlaskConical className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-lg">没有找到材料</p>
          <p className="text-gray-400 mt-2">尝试调整搜索条件或添加新材料</p>
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-800">
                  {editingMaterial ? '编辑材料' : '添加材料'}
                </h2>
                <button
                  onClick={resetForm}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    材料名称
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50"
                    placeholder="例如：伏特加"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    分类
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as Category })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50"
                  >
                    {CATEGORIES.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors"
                  >
                    取消
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-6 py-3 bg-primary text-white rounded-xl hover:bg-primary/90 transition-colors"
                  >
                    {editingMaterial ? '保存' : '添加'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
