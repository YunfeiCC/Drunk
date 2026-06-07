import { useDrunkerStore } from '../store'

// 同步状态
let isSyncing = false
let supabaseUrl = localStorage.getItem('supabase_url') || ''
let supabaseKey = localStorage.getItem('supabase_key') || ''

// 保存配置
export const saveSupabaseConfig = (url: string, key: string) => {
  supabaseUrl = url
  supabaseKey = key
  localStorage.setItem('supabase_url', url)
  localStorage.setItem('supabase_key', key)
}

// 获取配置
export const getSupabaseConfig = () => ({
  url: supabaseUrl,
  key: supabaseKey
})

// 检查是否配置了同步
export const hasSyncConfig = (): boolean => !!supabaseUrl && !!supabaseKey

// 同步数据到云端
export const syncToCloud = async () => {
  if (!hasSyncConfig() || isSyncing) return false

  isSyncing = true
  try {
    const state = useDrunkerStore.getState()
    const data = {
      materials: state.materials,
      recipes: state.recipes,
      cabinet: state.cabinet,
      updatedAt: new Date().toISOString()
    }

    const response = await fetch(`${supabaseUrl}/rest/v1/drunker_data?id=eq.single`, {
      method: 'PUT',
      headers: {
        'apikey': supabaseKey,
        'Authorization': `Bearer ${supabaseKey}`,
        'Content-Type': 'application/json',
        'Prefer': 'resolution=merge-duplicates'
      },
      body: JSON.stringify({ id: 'single', ...data })
    })

    if (!response.ok) throw new Error('Sync failed')
    return true
  } catch (err) {
    console.error('Sync to cloud error:', err)
    return false
  } finally {
    isSyncing = false
  }
}

// 从云端获取数据
export const syncFromCloud = async () => {
  if (!hasSyncConfig() || isSyncing) return null

  isSyncing = true
  try {
    const response = await fetch(`${supabaseUrl}/rest/v1/drunker_data?id=eq.single`, {
      headers: {
        'apikey': supabaseKey,
        'Authorization': `Bearer ${supabaseKey}`
      }
    })

    if (!response.ok) throw new Error('Fetch failed')
    const result = await response.json()
    
    if (result.length > 0) {
      const data = result[0]
      const { importData } = useDrunkerStore.getState()
      importData(data)
      return data.updatedAt
    }
    return null
  } catch (err) {
    console.error('Sync from cloud error:', err)
    return null
  } finally {
    isSyncing = false
  }
}

// 初始化自动同步（定时同步）
let syncInterval: ReturnType<typeof setInterval> | null = null

export const startAutoSync = () => {
  if (syncInterval) return
  
  // 每30秒自动同步一次
  syncInterval = setInterval(() => {
    if (hasSyncConfig()) {
      syncToCloud()
    }
  }, 30000)
}

export const stopAutoSync = () => {
  if (syncInterval) {
    clearInterval(syncInterval)
    syncInterval = null
  }
}
