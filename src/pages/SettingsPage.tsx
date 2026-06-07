import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import DataSync from '../components/DataSync'
import CloudSync from '../components/CloudSync'

export default function SettingsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-8">
        <Link
          to="/"
          className="flex items-center gap-2 text-gray-600 hover:text-primary transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
          返回
        </Link>
      </div>

      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">设置</h1>
          <p className="text-gray-600">管理你的数据和偏好</p>
        </div>

        <CloudSync />
        <DataSync />

        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">ℹ️ 关于</h3>
          <div className="space-y-2 text-sm text-gray-600">
            <p><strong>Drunker</strong> - 鸡尾酒配方记录器</p>
            <p>帮助你管理材料、探索配方，发现新配方！</p>
            <p className="text-gray-400 mt-4">数据保存在浏览器本地</p>
          </div>
        </div>
      </div>
    </div>
  )
}
