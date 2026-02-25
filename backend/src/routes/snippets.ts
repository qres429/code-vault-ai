import { Router } from 'express'
import { authenticateToken } from './auth.js'

const router = Router()

// 模拟数据库
const snippets: any[] = [
  {
    id: '1',
    title: 'React useState 自定义Hook',
    description: '一个优雅的useState封装，支持持久化',
    code: `import { useState, useEffect } from 'react';\n\nexport function useLocalStorage(key, initialValue) {\n  const [value, setValue] = useState(() => {\n    const item = localStorage.getItem(key);\n    return item ? JSON.parse(item) : initialValue;\n  });\n\n  useEffect(() => {\n    localStorage.setItem(key, JSON.stringify(value));\n  }, [key, value]);\n\n  return [value, setValue];\n}`,
    language: 'typescript',
    tags: ['react', 'hooks', 'localStorage'],
    isFavorite: true,
    isPublic: false,
    userId: '1',
    createdAt: '2026-02-20T00:00:00.000Z',
    updatedAt: '2026-02-25T00:00:00.000Z',
  },
]

router.get('/', authenticateToken, (req, res) => {
  const { page = 1, limit = 10, tag, search } = req.query
  let filtered = [...snippets]

  // 标签过滤
  if (tag) {
    filtered = filtered.filter((s: any) => s.tags.includes(tag))
  }

  // 搜索
  if (search) {
    const query = (search as string).toLowerCase()
    filtered = filtered.filter((s: any) =>
      s.title.toLowerCase().includes(query) ||
      s.description.toLowerCase().includes(query)
    )
  }

  // 分页
  const start = (Number(page) - 1) * Number(limit)
  const end = start + Number(limit)
  const paginated = filtered.slice(start, end)

  res.json({
    snippets: paginated,
    total: filtered.length,
    page: Number(page),
    limit: Number(limit),
  })
})

router.get('/:id', authenticateToken, (req, res) => {
  const snippet = snippets.find((s: any) => s.id === req.params.id)
  if (!snippet) {
    return res.status(404).json({ message: '代码片段不存在' })
  }
  res.json(snippet)
})

router.post('/', authenticateToken, (req: any, res) => {
  const snippet = {
    id: Date.now().toString(),
    ...req.body,
    userId: req.user.userId,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
  snippets.push(snippet)
  res.status(201).json(snippet)
})

router.put('/:id', authenticateToken, (req, res) => {
  const index = snippets.findIndex((s: any) => s.id === req.params.id)
  if (index === -1) {
    return res.status(404).json({ message: '代码片段不存在' })
  }
  snippets[index] = {
    ...snippets[index],
    ...req.body,
    updatedAt: new Date().toISOString(),
  }
  res.json(snippets[index])
})

router.delete('/:id', authenticateToken, (req, res) => {
  const index = snippets.findIndex((s: any) => s.id === req.params.id)
  if (index === -1) {
    return res.status(404).json({ message: '代码片段不存在' })
  }
  snippets.splice(index, 1)
  res.status(204).send()
})

router.patch('/:id/favorite', authenticateToken, (req, res) => {
  const snippet = snippets.find((s: any) => s.id === req.params.id)
  if (!snippet) {
    return res.status(404).json({ message: '代码片段不存在' })
  }
  snippet.isFavorite = !snippet.isFavorite
  res.json(snippet)
})

router.get('/search', authenticateToken, (req, res) => {
  const { q } = req.query
  if (!q) {
    return res.json([])
  }
  
  // 模拟语义搜索
  const results = snippets.filter((s: any) =>
    s.title.toLowerCase().includes((q as string).toLowerCase()) ||
    s.description.toLowerCase().includes((q as string).toLowerCase())
  )
  res.json(results)
})

export default router
