import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { 
  Code2, Plus, Search, Filter, Star, Clock, Trash2, Edit, Tag,
  ChevronLeft, ChevronRight
} from 'lucide-react'
import { useSnippetStore, CodeSnippet } from '../stores/snippetStore'

const languages = [
  'all', 'javascript', 'typescript', 'python', 'go', 'rust', 'java', 'c++', 'php', 'ruby'
]

const languageColors: Record<string, string> = {
  typescript: 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300',
  javascript: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300',
  python: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300',
  go: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900 dark:text-cyan-300',
  rust: 'bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300',
  java: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300',
  c: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300',
  'c++': 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300',
  php: 'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300',
  ruby: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300',
}

export default function Snippets() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { snippets, loading, setSnippets, toggleFavorite, deleteSnippet } = useSnippetStore()
  const [search, setSearch] = useState('')
  const [selectedLanguage, setSelectedLanguage] = useState('all')
  const [page, setPage] = useState(1)
  const limit = 10

  useEffect(() => {
    loadSnippets()
  }, [selectedLanguage, page])

  const loadSnippets = async () => {
    // 模拟数据
    const mockSnippets: CodeSnippet[] = [
      {
        id: '1',
        title: 'React useState 自定义Hook',
        description: '一个优雅的useState封装，支持持久化',
        code: `import { useState, useEffect } from 'react';\n\nexport function useLocalStorage(key, initialValue) {\n  const [value, setValue] = useState(() => {\n    const item = localStorage.getItem(key);\n    return item ? JSON.parse(item) : initialValue;\n  });\n\n  useEffect(() => {\n    localStorage.setItem(key, JSON.stringify(value));\n  }, [key, value]);\n\n  return [value, setValue];\n}`,
        language: 'typescript',
        tags: ['react', 'hooks', 'localStorage'],
        isFavorite: true,
        isPublic: false,
        createdAt: '2026-02-20',
        updatedAt: '2026-02-25',
      },
      {
        id: '2',
        title: 'Python 异步请求示例',
        description: '使用aiohttp发送异步HTTP请求',
        code: `import aiohttp\nimport asyncio\n\nasync def fetch_url(url):\n    async with aiohttp.ClientSession() as session:\n        async with session.get(url) as response:\n            return await response.text()\n\nasync def main():\n    urls = [\n        'https://api.example.com/data1',\n        'https://api.example.com/data2',\n    ]\n    results = await asyncio.gather(*[fetch_url(url) for url in urls])\n    print(results)\n\nasyncio.run(main())`,
        language: 'python',
        tags: ['async', 'aiohttp', 'http'],
        isFavorite: false,
        isPublic: true,
        createdAt: '2026-02-18',
        updatedAt: '2026-02-24',
      },
      {
        id: '3',
        title: 'Go Gin 路由配置',
        description: 'Gin框架基础路由设置和中间件',
        code: `package main\n\nimport (\n    "github.com/gin-gonic/gin"\n)\n\nfunc main() {\n    r := gin.Default()\n    \n    // 中间件\n    r.Use(gin.Logger())\n    r.Use(gin.Recovery())\n    \n    // 路由组\n    api := r.Group("/api/v1")\n    {\n        api.GET("/users", getUsers)\n        api.POST("/users", createUser)\n        api.GET("/users/:id", getUser)\n    }\n    \n    r.Run(":8080")\n}`,
        language: 'go',
        tags: ['gin', 'router', 'api'],
        isFavorite: true,
        isPublic: false,
        createdAt: '2026-02-15',
        updatedAt: '2026-02-23',
      },
    ]
    setSnippets(mockSnippets)
  }

  const filteredSnippets = snippets.filter(snippet => {
    const matchSearch = search === '' || 
      snippet.title.toLowerCase().includes(search.toLowerCase()) ||
      snippet.description.toLowerCase().includes(search.toLowerCase())
    const matchLanguage = selectedLanguage === 'all' || snippet.language === selectedLanguage
    return matchSearch && matchLanguage
  })

  const paginatedSnippets = filteredSnippets.slice((page - 1) * limit, page * limit)
  const totalPages = Math.ceil(filteredSnippets.length / limit)

  const handleDelete = async (id: string) => {
    if (confirm('确定要删除这个代码片段吗？')) {
      deleteSnippet(id)
    }
  }

  return (
    <div className="space-y-6">
      {/* 头部 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            代码片段
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            管理你的代码片段收藏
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

      {/* 搜索和筛选 */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="搜索代码片段..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0">
          <Filter className="w-5 h-5 text-gray-400 flex-shrink-0" />
          {languages.map((lang) => (
            <button
              key={lang}
              onClick={() => setSelectedLanguage(lang)}
              className={`px-3 py-1.5 text-sm rounded-lg whitespace-nowrap transition-colors ${
                selectedLanguage === lang
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              {lang === 'all' ? '全部' : lang}
            </button>
          ))}
        </div>
      </div>

      {/* 片段列表 */}
      <div className="space-y-4">
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full mx-auto"></div>
            <p className="mt-2 text-gray-500">加载中...</p>
          </div>
        ) : paginatedSnippets.length === 0 ? (
          <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
            <Code2 className="w-12 h-12 mx-auto mb-3 text-gray-400" />
            <p className="text-gray-500">没有找到代码片段</p>
            <Link to="/snippets/new" className="text-primary-600 hover:underline mt-2 inline-block">
              创建第一个片段
            </Link>
          </div>
        ) : (
          paginatedSnippets.map((snippet) => (
            <div
              key={snippet.id}
              className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <Link
                    to={`/snippets/${snippet.id}`}
                    className="text-lg font-semibold text-gray-900 dark:text-white hover:text-primary-600 transition-colors"
                  >
                    {snippet.title}
                  </Link>
                  <p className="text-gray-600 dark:text-gray-400 mt-1 line-clamp-2">
                    {snippet.description}
                  </p>
                  <div className="flex items-center gap-3 mt-3 flex-wrap">
                    <span className={`px-2 py-0.5 text-xs rounded-full ${languageColors[snippet.language] || 'bg-gray-100 text-gray-700'}`}>
                      {snippet.language}
                    </span>
                    {snippet.tags.map((tag) => (
                      <span
                        key={tag}
                        className="flex items-center gap-1 px-2 py-0.5 text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-full"
                      >
                        <Tag className="w-3 h-3" />
                        {tag}
                      </span>
                    ))}
                    <span className="flex items-center gap-1 text-xs text-gray-500">
                      <Clock className="w-3 h-3" />
                      {snippet.updatedAt}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleFavorite(snippet.id)}
                    className={`p-2 rounded-lg transition-colors ${
                      snippet.isFavorite
                        ? 'text-yellow-500 bg-yellow-50 dark:bg-yellow-900/20'
                        : 'text-gray-400 hover:text-yellow-500 hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                  >
                    <Star className={`w-5 h-5 ${snippet.isFavorite ? 'fill-current' : ''}`} />
                  </button>
                  <Link
                    to={`/snippets/${snippet.id}/edit`}
                    className="p-2 text-gray-400 hover:text-primary-600 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                  >
                    <Edit className="w-5 h-5" />
                  </Link>
                  <button
                    onClick={() => handleDelete(snippet.id)}
                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
              {/* 代码预览 */}
              <div className="mt-4 bg-gray-900 dark:bg-gray-950 rounded-lg p-4 overflow-x-auto">
                <pre className="text-sm text-gray-300 font-mono">
                  {snippet.code.slice(0, 200)}
                  {snippet.code.length > 200 && '...'}
                </pre>
              </div>
            </div>
          ))
        )}
      </div>

      {/* 分页 */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="p-2 rounded-lg border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="px-4 text-gray-600 dark:text-gray-400">
            第 {page} / {totalPages} 页
          </span>
          <button
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="p-2 rounded-lg border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  )
}
