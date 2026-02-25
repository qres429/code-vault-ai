import { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { 
  ArrowLeft, Star, Edit, Trash2, Copy, Check, Tag, MessageSquare,
  Sparkles
} from 'lucide-react'
import Editor from '@monaco-editor/react'
import { useSnippetStore, CodeSnippet } from '../stores/snippetStore'

const languageOptions = [
  'javascript', 'typescript', 'python', 'go', 'rust', 'java', 'c', 'c++', 'php', 'ruby', 'swift', 'kotlin'
]

export default function SnippetDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { snippets, setCurrentSnippet, currentSnippet, updateSnippet } = useSnippetStore()
  const [copied, setCopied] = useState(false)
  const [aiLoading, setAiLoading] = useState(false)
  const [aiComment, setAiComment] = useState('')

  useEffect(() => {
    if (id === 'new') {
      setCurrentSnippet({
        id: '',
        title: '',
        description: '',
        code: '',
        language: 'javascript',
        tags: [],
        isFavorite: false,
        isPublic: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      })
    } else {
      const snippet = snippets.find(s => s.id === id)
      if (snippet) {
        setCurrentSnippet(snippet)
      }
    }
  }, [id, snippets])

  const handleCopy = async () => {
    if (currentSnippet?.code) {
      await navigator.clipboard.writeText(currentSnippet.code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const handleSave = () => {
    if (currentSnippet) {
      updateSnippet(currentSnippet.id || 'new', {
        ...currentSnippet,
        updatedAt: new Date().toISOString(),
      })
      navigate('/snippets')
    }
  }

  const handleGenerateComment = async () => {
    if (!currentSnippet?.code) return
    setAiLoading(true)
    // 模拟AI生成注释
    setTimeout(() => {
      setAiComment(`/**\n * ${currentSnippet.title}\n * ${currentSnippet.description}\n * \n * @param {any} params - 输入参数\n * @returns {Promise<any>} 返回结果\n */`)
      setAiLoading(false)
    }, 1500)
  }

  if (!currentSnippet) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* 头部 */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link
            to="/snippets"
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              {id === 'new' ? '新建代码片段' : '编辑代码片段'}
            </h1>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
            <span className="text-gray-700 dark:text-gray-300">
              {copied ? '已复制' : '复制'}
            </span>
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors"
          >
            保存
          </button>
        </div>
      </div>

      {/* 基本信息 */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              标题
            </label>
            <input
              type="text"
              value={currentSnippet.title}
              onChange={(e) => setCurrentSnippet({ ...currentSnippet, title: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="输入片段标题"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              编程语言
            </label>
            <select
              value={currentSnippet.language}
              onChange={(e) => setCurrentSnippet({ ...currentSnippet, language: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              {languageOptions.map((lang) => (
                <option key={lang} value={lang}>{lang}</option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            描述
          </label>
          <textarea
            value={currentSnippet.description}
            onChange={(e) => setCurrentSnippet({ ...currentSnippet, description: e.target.value })}
            rows={2}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            placeholder="简短描述这个代码片段"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            标签（用逗号分隔）
          </label>
          <input
            type="text"
            value={currentSnippet.tags.join(', ')}
            onChange={(e) => setCurrentSnippet({ 
              ...currentSnippet, 
              tags: e.target.value.split(',').map(t => t.trim()).filter(Boolean)
            })}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            placeholder="react, hooks, state"
          />
        </div>
        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={currentSnippet.isFavorite}
              onChange={(e) => setCurrentSnippet({ ...currentSnippet, isFavorite: e.target.checked })}
              className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
            />
            <Star className={`w-4 h-4 ${currentSnippet.isFavorite ? 'text-yellow-500 fill-current' : 'text-gray-400'}`} />
            <span className="text-sm text-gray-700 dark:text-gray-300">收藏</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={currentSnippet.isPublic}
              onChange={(e) => setCurrentSnippet({ ...currentSnippet, isPublic: e.target.checked })}
              className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
            />
            <span className="text-sm text-gray-700 dark:text-gray-300">公开分享</span>
          </label>
        </div>
      </div>

      {/* AI 辅助 */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary-600" />
            AI 辅助
          </h3>
          <button
            onClick={handleGenerateComment}
            disabled={aiLoading || !currentSnippet.code}
            className="flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 disabled:opacity-50 text-white font-medium rounded-lg transition-colors"
          >
            {aiLoading ? '生成中...' : '生成注释'}
          </button>
        </div>
        {aiComment && (
          <div className="bg-gray-900 dark:bg-gray-950 rounded-lg p-4">
            <pre className="text-sm text-gray-300 font-mono whitespace-pre-wrap">{aiComment}</pre>
          </div>
        )}
      </div>

      {/* 代码编辑器 */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            代码
          </h3>
        </div>
        <div className="h-96">
          <Editor
            height="100%"
            language={currentSnippet.language}
            value={currentSnippet.code}
            onChange={(value) => setCurrentSnippet({ ...currentSnippet, code: value || '' })}
            theme="vs-dark"
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              lineNumbers: 'on',
              scrollBeyondLastLine: false,
              automaticLayout: true,
            }}
          />
        </div>
      </div>
    </div>
  )
}
