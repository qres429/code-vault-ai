import { Router } from 'express'
import { authenticateToken } from './auth.js'

const router = Router()

const projects: any[] = [
  {
    id: '1',
    name: 'ai-code-assistant',
    description: 'AI编程助手项目',
    repoUrl: 'https://github.com/user/ai-code-assistant',
    language: 'TypeScript',
    userId: '1',
    createdAt: '2026-02-20T00:00:00.000Z',
  },
]

router.get('/', authenticateToken, (req, res) => {
  res.json(projects)
})

router.get('/:id', authenticateToken, (req, res) => {
  const project = projects.find((p: any) => p.id === req.params.id)
  if (!project) {
    return res.status(404).json({ message: '项目不存在' })
  }
  res.json(project)
})

router.post('/', authenticateToken, (req: any, res) => {
  const project = {
    id: Date.now().toString(),
    ...req.body,
    userId: req.user.userId,
    createdAt: new Date().toISOString(),
  }
  projects.push(project)
  res.status(201).json(project)
})

router.put('/:id', authenticateToken, (req, res) => {
  const index = projects.findIndex((p: any) => p.id === req.params.id)
  if (index === -1) {
    return res.status(404).json({ message: '项目不存在' })
  }
  projects[index] = { ...projects[index], ...req.body }
  res.json(projects[index])
})

router.delete('/:id', authenticateToken, (req, res) => {
  const index = projects.findIndex((p: any) => p.id === req.params.id)
  if (index === -1) {
    return res.status(404).json({ message: '项目不存在' })
  }
  projects.splice(index, 1)
  res.status(204).send()
})

router.post('/:id/sync', authenticateToken, (req, res) => {
  // 模拟同步
  res.json({ message: '同步成功', syncedAt: new Date().toISOString() })
})

export default router
