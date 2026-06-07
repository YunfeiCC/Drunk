import { useState, useEffect } from 'react'
import { Cloud, RefreshCw, Check, AlertCircle } from 'lucide-react'
import {
  saveSupabaseConfig,
  getSupabaseConfig,
  hasSyncConfig,
  syncToCloud,
  syncFromCloud,
  startAutoSync
} from '../utils/supabaseSync'

export default function CloudSync() {
  const [url, setUrl] = useState('')
  const [key, setKey] = useState('')
  const [isSyncing, setIsSyncing] = useState(false)
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [lastSync, setLastSync] = useState<string | null>(null)
  const [isConfigured, setIsConfigured] = useState(false)

  useEffect(() => {
    const config = getSupabaseConfig()
    setUrl(config.url)
    setKey(config.key)
    setIsConfigured(hasSyncConfig())
    
    if (hasSyncConfig()) {
      startAutoSync()
    }
  }, [])

  const handleSaveConfig = () => {
    saveSupabaseConfig(url, key)
    setIsConfigured(true)
    setStatus('success')
    setTimeout(() => setStatus('idle'), 3000)
    startAutoSync()
  }

  const handleSyncNow = async () => {
    setIsSyncing(true)
    setStatus('idle')
    
    try {
      // 先下载云端数据
      const updatedAt = await syncFromCloud()
      // 再上传当前数据
      await syncToCloud()
      
      setLastSync(updatedAt || new Date().toISOString())
      setStatus('success')
    } catch {
      setStatus('error')
    } finally {
      setIsSyncing(false)
      setTimeout(() => setStatus('idle'), 3000)
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
        <Cloud className="h-5 w-5 text-primary" />
        云同步
      </h3>

      {!isConfigured ? (
        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            配置 Supabase 实现自动同步数据到云端，手机和电脑可以实时同步！
          </p>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Supabase URL
            </label>
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://xxxxx.supabase.co"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Supabase Anon Key
            </label>
            <input
              type="password"
              value={key}
              onChange={(e) => setKey(e.target.value)}
              placeholder="eyJhbGc..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>

          <button
            onClick={handleSaveConfig}
            className="w-full px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
          >
            保存配置
          </button>

          <div className="text-xs text-gray-500 mt-4 p-3 bg-gray-50 rounded-lg">
            <p className="font-medium mb-1">配置步骤：</p>
            <ol className="list-decimal list-inside space-y-1">
              <li>访问 <a href="https://supabase.com" target="_blank" className="text-primary hover:underline">supabase.com</a> 注册免费账号</li>
              <li>创建新项目</li>
              <li>在 Project Settings -&gt; API 中获取 URL 和 Anon Key</li>
              <li>在 SQL Editor 中执行建表语句（见帮助文档）</li>
            </ol>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">已配置自动同步</p>
              <p className="text-xs text-gray-400 mt-1">每30秒自动同步一次</p>
            </div>
            <button
              onClick={() => {
                setIsConfigured(false)
                saveSupabaseConfig('', '')
              }}
              className="text-sm text-red-500 hover:text-red-600"
            >
              重新配置
            </button>
          </div>

          <button
            onClick={handleSyncNow}
            disabled={isSyncing}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50"
          >
            {isSyncing ? (
              <>
                <RefreshCw className="h-4 w-4 animate-spin" />
                同步中...
              </>
            ) : (
              <>
                <RefreshCw className="h-4 w-4" />
                立即同步
              </>
            )}
          </button>

          {status !== 'idle' && (
            <div className={`flex items-center gap-2 text-sm ${
              status === 'success' ? 'text-green-600' : 'text-red-600'
            }`}>
              {status === 'success' ? (
                <>
                  <Check className="h-4 w-4" />
                  同步成功！
                </>
              ) : (
                <>
                  <AlertCircle className="h-4 w-4" />
                  同步失败，请检查配置
                </>
              )}
            </div>
          )}

          {lastSync && (
            <p className="text-xs text-gray-400">
              最后同步：{new Date(lastSync).toLocaleString()}
            </p>
          )}
        </div>
      )}
    </div>
  )
}
