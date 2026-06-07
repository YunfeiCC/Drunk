import { useDrunkerStore } from '../store'

// 导出数据
export const exportData = () => {
  const state = useDrunkerStore.getState()
  const data = {
    materials: state.materials,
    recipes: state.recipes,
    cabinet: state.cabinet,
    exportedAt: new Date().toISOString()
  }
  
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `drunker-backup-${new Date().toISOString().slice(0, 10)}.json`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

// 导入数据
export const importData = (file: File) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string)
        const { importData: importToStore } = useDrunkerStore.getState()
        
        importToStore(data)
        resolve(true)
      } catch (err) {
        reject(err)
      }
    }
    reader.onerror = reject
    reader.readAsText(file)
  })
}
