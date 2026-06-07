import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Material, Recipe } from './types';
import { hasSyncConfig, syncToCloud } from './utils/supabaseSync';

// 自动同步到云端（防抖）
let syncTimeout: ReturnType<typeof setTimeout> | null = null;
const autoSyncToCloud = () => {
  if (!hasSyncConfig()) return;
  
  if (syncTimeout) clearTimeout(syncTimeout);
  syncTimeout = setTimeout(() => {
    syncToCloud();
  }, 1000); // 延迟1秒后同步，避免频繁操作
};

interface DrunkerStore {
  materials: Material[];
  recipes: Recipe[];
  cabinet: string[]; // 酒柜中的材料ID
  addMaterial: (material: Omit<Material, 'id'>) => void;
  updateMaterial: (id: string, material: Omit<Material, 'id'>) => void;
  deleteMaterial: (id: string) => void;
  addRecipe: (recipe: Omit<Recipe, 'id'>) => void;
  updateRecipe: (id: string, recipe: Omit<Recipe, 'id'>) => void;
  deleteRecipe: (id: string) => void;
  // 酒柜操作
  addToCabinet: (materialId: string) => void;
  removeFromCabinet: (materialId: string) => void;
  toggleInCabinet: (materialId: string) => void;
  // 获取配方，支持差N种材料
  getRecipesByCabinet: (maxMissing: number) => Array<{
    recipe: Recipe;
    missingCount: number;
    missingMaterials: string[];
  }>;
  // 数据导入导出
  importData: (data: { materials?: Material[]; recipes?: Recipe[]; cabinet?: string[] }) => void;
}

const initialMaterials: Material[] = [
  { id: '1', name: '伏特加', category: '基酒' },
  { id: '2', name: '金酒', category: '基酒' },
  { id: '3', name: '朗姆酒', category: '基酒' },
  { id: '4', name: '龙舌兰', category: '基酒' },
  { id: '5', name: '威士忌', category: '基酒' },
  { id: '6', name: '白兰地', category: '基酒' },
  { id: '7', name: '橙皮甜酒', category: '利口酒' },
  { id: '8', name: '薄荷甜酒', category: '利口酒' },
  { id: '9', name: '咖啡利口酒', category: '利口酒' },
  { id: '10', name: '糖浆', category: '糖类' },
  { id: '11', name: '青柠', category: '蔬果类' },
  { id: '12', name: '柠檬', category: '蔬果类' },
  { id: '13', name: '薄荷叶', category: '香料' },
  { id: '14', name: '冰块', category: '其他' },
];

const initialRecipes: Recipe[] = [
  {
    id: '1',
    name: '莫吉托',
    image: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=400&h=300&fit=crop',
    ingredients: [
      { id: 'i1', materialId: '3', amount: '60ml' },
      { id: 'i2', materialId: '10', amount: '20ml' },
      { id: 'i3', materialId: '11', amount: '1个' },
      { id: 'i4', materialId: '13', amount: '8-10片' },
      { id: 'i5', materialId: '14', amount: '适量' },
    ],
    steps: [
      '将薄荷叶和青柠块放入杯中轻轻捣压',
      '加入糖浆和朗姆酒',
      '加入冰块至八分满',
      '用苏打水填满，轻轻搅拌',
      '用薄荷叶和青柠片装饰'
    ]
  },
  {
    id: '2',
    name: '马天尼',
    image: 'https://images.unsplash.com/photo-1575023782549-62ca0d244b39?w=400&h=300&fit=crop',
    ingredients: [
      { id: 'i1', materialId: '2', amount: '60ml' },
      { id: 'i2', materialId: '7', amount: '10ml' },
    ],
    steps: [
      '将金酒和橙皮甜酒放入调酒杯',
      '加入冰块搅拌冷却',
      '滤入冰镇的马天尼杯',
      '用橄榄或柠檬皮装饰'
    ]
  },
  {
    id: '3',
    name: '长岛冰茶',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400&h=300&fit=crop',
    ingredients: [
      { id: 'i1', materialId: '1', amount: '15ml' },
      { id: 'i2', materialId: '2', amount: '15ml' },
      { id: 'i3', materialId: '3', amount: '15ml' },
      { id: 'i4', materialId: '4', amount: '15ml' },
      { id: 'i5', materialId: '7', amount: '15ml' },
      { id: 'i6', materialId: '10', amount: '20ml' },
      { id: 'i7', materialId: '11', amount: '半个' },
      { id: 'i8', materialId: '14', amount: '适量' },
    ],
    steps: [
      '将所有基酒和橙皮甜酒倒入柯林斯杯',
      '加入糖浆和青柠汁',
      '加入冰块至八分满',
      '用可乐填满，轻轻搅拌',
      '用柠檬片装饰'
    ]
  }
];

export const useDrunkerStore = create<DrunkerStore>()(
  persist(
    (set, get) => ({
      materials: initialMaterials,
      recipes: initialRecipes,
      cabinet: [], // 初始酒柜为空
      
      addMaterial: (material) => set((state) => {
        autoSyncToCloud();
        return {
          materials: [...state.materials, { ...material, id: Date.now().toString() }]
        };
      }),
      
      updateMaterial: (id, material) => set((state) => {
        autoSyncToCloud();
        return {
          materials: state.materials.map(m => m.id === id ? { ...material, id } : m)
        };
      }),
      
      deleteMaterial: (id) => set((state) => {
        autoSyncToCloud();
        return {
          materials: state.materials.filter(m => m.id !== id),
          cabinet: state.cabinet.filter(cid => cid !== id)
        };
      }),
      
      addRecipe: (recipe) => set((state) => {
        autoSyncToCloud();
        return {
          recipes: [...state.recipes, { ...recipe, id: Date.now().toString() }]
        };
      }),
      
      updateRecipe: (id, recipe) => set((state) => {
        autoSyncToCloud();
        return {
          recipes: state.recipes.map(r => r.id === id ? { ...recipe, id } : r)
        };
      }),
      
      deleteRecipe: (id) => set((state) => {
        autoSyncToCloud();
        return {
          recipes: state.recipes.filter(r => r.id !== id)
        };
      }),
      
      // 酒柜操作
      addToCabinet: (materialId) => set((state) => {
        autoSyncToCloud();
        if (state.cabinet.includes(materialId)) return state;
        return { cabinet: [...state.cabinet, materialId] };
      }),
      
      removeFromCabinet: (materialId) => set((state) => {
        autoSyncToCloud();
        return { cabinet: state.cabinet.filter(id => id !== materialId) };
      }),
      
      toggleInCabinet: (materialId) => set((state) => {
        autoSyncToCloud();
        if (state.cabinet.includes(materialId)) {
          return { cabinet: state.cabinet.filter(id => id !== materialId) };
        } else {
          return { cabinet: [...state.cabinet, materialId] };
        }
      }),
      
      getRecipesByCabinet: (maxMissing) => {
        const { recipes, cabinet, materials } = get();
        const result = [];
        
        for (const recipe of recipes) {
          const recipeMaterialIds = recipe.ingredients.map(i => i.materialId);
          const missingMaterials = recipeMaterialIds.filter(id => !cabinet.includes(id));
          
          if (missingMaterials.length <= maxMissing) {
            const missingMaterialNames = missingMaterials.map(id => {
              const mat = materials.find(m => m.id === id);
              return mat?.name || '未知材料';
            });
            
            result.push({
              recipe,
              missingCount: missingMaterials.length,
              missingMaterials: missingMaterialNames
            });
          }
        }
        
        // 按缺少材料数量排序
        result.sort((a, b) => a.missingCount - b.missingCount);
        return result;
      },
      
      importData: (data) => set((state) => ({
        materials: data.materials || state.materials,
        recipes: data.recipes || state.recipes,
        cabinet: data.cabinet || state.cabinet
      }))
    }),
    {
      name: 'drunker-storage'
    }
  )
);
