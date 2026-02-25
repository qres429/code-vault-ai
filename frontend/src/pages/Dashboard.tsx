import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Code2, FolderOpen, Search, Star, Clock, TrendingUp, Plus } from 'lucide-react'
import { snippetApi, projectApi } from '../utils/api'

interface Stats {
  totalSnippets: number
  totalProjects: number
  favorites: number
  thisMonth: number
}

export default function Dashboard() {
  const [stats, setStats] = useState<Stats>({
    totalSnippets: 0,
    totalProjects: 0,
    favorites: 0,
    thisMonth: 0,
  })
  const [recentSnippets, setRecentSnippets] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadDashboardData()
  }, [])

  const loadDashboardData = async () => {
    try {
      setLoading(true)
      // 模拟数据 - 实际项目中应该调用API
      setStats({
        totalSnippets: 42,
        totalProjects: 5,
        favorites: 12,
        thisMonth: 8,
      })
      setRecentSnippets([
        {
          id: '1',
          title: 'React useState 自定义Hook',
          language: 'typescript',
          updatedAt: '2026-02-25',
        },
        {
          id: '2',
          title: 'Python 异步请求示例',
          language: 'python',
          updatedAt: '2026-02-24',
        },
        {
          id: '3',
          title: 'Go Gin 路由配置',
          language: 'go',
          updatedAt: '2026-02-23',
        },
      ])
    } catch (error) {
      console.error('Failed to load dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const statCards = [
    {
      label: '代码片段',
      value: stats.totalSnippets,
      icon: Code2,
      color: 'bg-blue-500',
      link: '/snippets',
    },
    {
      label: '项目',
      value: stats.totalProjects,
      icon: FolderOpen,
      color: 'bg-green-500',
      link: '/projects',
    },
    {
      label: '收藏',
      value: stats.favorites,
      icon: Star,
      color: 'bg-yellow-500',
      link: '/snippets?filter=favorites',
    },
    {
      label: '本月新增',
      value: stats.thisMonth,
      icon: TrendingUp,
      color: 'bg-purple-500',
      link: '/snippets',
    },
  ]

  const languageColors: Record<string, string> = {
    typescript: 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300',
    javascript: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300',
    python: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300',
    go: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900 dark:text-cyan-300',
    rust: 'bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300',
    java: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300',
  }

  return (
    <div className="space-y-6">
      {/* 欢迎标题 */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            仪表盘
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            欢迎回到 CodeVault AI
          </p>
        </div>
        <Link
          to="/snippets/new"
          className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors"
        >
          <Plus className="w-5 h-5" />
          新建片段
        </Link>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat) => {
          const Icon = stat.icon
          return (
            <Link
              key={stat.label}
              to={stat.link}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {stat.label}
                  </p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                    {stat.value}
                  </p>
                </div>
                <div className={`p-3 rounded-xl ${stat.color}`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </Link>
          )
        })}
      </div>

      {/* 最近片段 */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            最近片段
          </h2>
        </div>
        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {recentSnippets.map((snippet) => (
            <Link
              key={snippet.id}
              to={`/snippets/${snippet.id}`}
              className="flex items-center justify-between px-6 py-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
            >
              <div className="flex items-center gap-4">
                <Code2 className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {snippet.title}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`px-2 py-0.5 text-xs rounded-full ${languageColors[snippet.language] || 'bg-gray-100 text-gray-700'}`}>
                      {snippet.language}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-gray-500">
                      <Clock className="w-3 h-3" />
                      {snippet.updatedAt}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
          {recentSnippets.length === 0 && (
            <div className="px-6 py-12 text-center text-gray-500">
              <Code2 className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>还没有代码片段</p>
              <Link to="/snippets/new" className="text-primary-600 hover:underline mt-2 inline-block">
                创建第一个片段
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* 快捷操作 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link
          to="/snippets"
          className="flex items-center gap-3 p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-primary-500 transition-colors"
        >
          <Search className="w-8 h-8 text-primary-600" />
          <div>
            <p className="font-medium text-gray-900 dark:text-white">搜索代码</p>
            <p className="text-sm text-gray-500">语义搜索代码片段</p>
          </div>
        </Link>
        <Link
          to="/projects"
          className="flex items-center gap-3 p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-green-500 transition-colors"
        >
          <FolderOpen className="w-8 h-8 text-green-600" />
          <div>
            <p className="font-medium text-gray-900 dark:text-white">管理项目</p>
            <p className="text-sm text-gray-500">同步 GitHub 仓库</p>
          </div>
        </Link>
        <Link
          to="/settings"
          className="flex items-center gap-3 p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-purple-500 transition-colors"
        >
          <Plus className="w-8 h-8 text-purple-600" />
          <div>
            <p className="font-medium text-gray-900 dark:text-white">AI 设置</p>
            <p className="text-sm text-gray-500">配置 API Key</p>
          </div>
        </Link>
      </div>
    </div>
  )
}
