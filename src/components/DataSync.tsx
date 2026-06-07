import { useState } from 'react'
import { Download, Upload, AlertCircle, CheckCircle2 } from 'lucide-react'
import { exportData, importData } from '../utils/exportImport'

export default function DataSync() {
  const [isImporting, setIsImporting] = useState(false)
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [statusMessage, setStatusMessage] = useState('')

  const handleExport = () => {
    try {
      exportData()
      setStatus('success')
      setStatusMessage('数据导出成功！')
      setTimeout(() => setStatus('idle'), 3000)
    } catch (err) {
      setStatus('error')
      setStatusMessage('导出失败，请重试')
      setTimeout(() => setStatus('idle'), 3000)
    }
  }

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setIsImporting(true)
    importData(file)
      .then(() => {
        setStatus('success')
        setStatusMessage('数据导入成功！')
        setTimeout(() => setStatus('idle'), 3000)
      })
      .catch(() => {
        setStatus('error')
        setStatusMessage('导入失败，请检查文件格式')
        setTimeout(() => setStatus('idle'), 3000)
      })
      .finally(() => {
        setIsImporting(false)
        e.target.value = ''
      })
  }

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h3 className="text-lg font-bold text-gray-800 mb-4">📥 数据同步</h3>
      <p className="text-sm text-gray-600 mb-4">
        导出数据备份，或导入数据到其他设备
      </p>
      
      <div className="flex flex-wrap gap-3">
        <button
          onClick={handleExport}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
        >
          <Download className="h-4 w-4" />
          导出数据
        </button>
        
        <label className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors cursor-pointer">
          <Upload className="h-4 w-4" />
          导入数据
          <input
            type="file"
            accept=".json"
            onChange={handleImport}
            disabled={isImporting}
            className="hidden"
          />
        </label>
      </div>

      {status !== 'idle' && (
        <div className={`mt-4 flex items-center gap-2 text-sm ${
          status === 'success' ? 'text-green-600' : 'text-red-600'
        }`}>
          {status === 'success' ? (
            <CheckCircle2 className="h-4 w-4" />
          ) : (
            <AlertCircle className="h-4 w-4" />
          )}
          <span>{statusMessage}</span>
        </div>
      )}

      <div className="mt-4 p-3 bg-gray-50 rounded-lg text-xs text-gray-500">
        <p>💡 <strong>使用提示：</strong></p>
        <p>• 点击"导出数据"下载 JSON 备份文件</p>
        <p>• 在另一台设备上点击"导入数据"选择该文件</p>
        <p>• 可以通过微信、AirDrop、邮件等方式传输文件</p>
      </div>
    </div>
  )
}
