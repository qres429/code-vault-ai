import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search as SearchIcon, Code2, Clock, Tag, Sparkles } from 'lucide-react'

interface SearchResult {
  id: string
  title: string
  description: string
  language: string
  code: string
  score: number
}

export default function Search() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [searching, setSearching] = useState(false)

  const handleSearch = async () => {
    if (!query.trim()) return
    setSearching(true)
    
    // 模拟语义搜索
    setTimeout(() => {
      const mockResults: SearchResult[] = [
        {
          id: '1',
          title: 'React useState 自定义Hook',
          description: '一个优雅的useState封装，支持持久化',
          language: 'typescript',
          code: `export function useLocalStorage(key, initialValue) {\n  const [value, setValue] = useState(() => {...});\n  // ...\n}`,
          score: 0.95,
        },
        {
          id: '2',
          title: 'Python 异步请求示例',
          description: '使用aiohttp发送异步HTTP请求',
          language: 'python',
          code: `async def fetch_url(url):\n    async with aiohttp.ClientSession() as session:\n        ...`,
          score: 0.82,
        },
      ]
      setResults(mockResults)
      setSearching(false)
    }, 1000)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  return (
    <div className="space-y-6">
      {/* 搜索头部 */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          语义搜索
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          用自然语言描述你想要找的代码
        </p>
      </div>

      {/* 搜索框 */}
      <div className="relative">
        <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyPress={handleKeyPress}
          className="w-full pl-12 pr-4 py-4 text-lg border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          placeholder="例如：处理数组去重的方法、异步HTTP请求..."
        />
        <button
          onClick={handleSearch}
          disabled={searching || !query.trim()}
          className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-2 bg-primary-600 hover:bg-primary-700 disabled:opacity-50 text-white font-medium rounded-lg transition-colors"
        >
          {searching ? '搜索中...' : '搜索'}
        </button>
      </div>

      {/* 搜索提示 */}
      {!results.length && !searching && query && (
        <div className="text-center py-8 text-gray-500">
          <SearchIcon className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>没有找到相关代码片段</p>
          <p className="text-sm mt-1">试试用更通用的关键词</p>
        </div>
      )}

      {/* 搜索结果 */}
      {results.length > 0 && (
        <div className="space-y-4">
          <p className="text-sm text-gray-500">
            找到 {results.length} 个相关结果
          </p>
          {results.map((result) => (
            <Link
              key={result.id}
              to={`/snippets/${result.id}`}
              className="block bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {result.title}
                    </h3>
                    <span className="px-2 py-0.5 text-xs bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300 rounded-full">
                      {result.language}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-green-600">
                      <Sparkles className="w-3 h-3" />
                      {Math.round(result.score * 100)}% 匹配
                    </span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 mt-1">
                    {result.description}
                  </p>
                  <div className="mt-3 bg-gray-900 dark:bg-gray-950 rounded-lg p-3 overflow-x-auto">
                    <pre className="text-sm text-gray-300 font-mono">
                      {result.code}
                    </pre>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* 搜索建议 */}
      {!query && !searching && (
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            搜索示例
          </h3>
          <div className="space-y-2">
            {[
              'React 状态管理的最佳实践',
              'Python 异步请求处理',
              'Go 语言错误处理',
              'TypeScript 类型定义',
              'Node.js 文件上传',
            ].map((example) => (
              <button
                key={example}
                onClick={() => setQuery(example)}
                className="block w-full text-left px-4 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                <span className="text-gray-700 dark:text-gray-300">{example}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
