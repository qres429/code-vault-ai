import { Router } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

const router = Router()

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production'

// 模拟数据库
const users: any[] = []

router.post('/register', async (req, res) => {
  try {
    const { email, password, name } = req.body

    // 检查用户是否已存在
    const existingUser = users.find(u => u.email === email)
    if (existingUser) {
      return res.status(400).json({ message: '该邮箱已被注册' })
    }

    // 密码加密
    const passwordHash = await bcrypt.hash(password, 10)

    // 创建用户
    const user = {
      id: Date.now().toString(),
      email,
      name,
      password_hash: passwordHash,
      created_at: new Date().toISOString(),
    }
    users.push(user)

    // 生成 token
    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '7d' })

    res.status(201).json({
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
    })
  } catch (error: any) {
    res.status(500).json({ message: error.message || '注册失败' })
  }
})

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    // 查找用户
    const user = users.find(u => u.email === email)
    if (!user) {
      return res.status(401).json({ message: '邮箱或密码错误' })
    }

    // 验证密码
    const validPassword = await bcrypt.compare(password, user.password_hash)
    if (!validPassword) {
      return res.status(401).json({ message: '邮箱或密码错误' })
    }

    // 生成 token
    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '7d' })

    res.json({
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
    })
  } catch (error: any) {
    res.status(500).json({ message: error.message || '登录失败' })
  }
})

// 中间件：验证 token
export const authenticateToken = (req: any, res: any, next: any) => {
  const authHeader = req.headers['authorization']
  const token = authHeader && authHeader.split(' ')[1]

  if (!token) {
    return res.status(401).json({ message: '未授权访问' })
  }

  jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
    if (err) {
      return res.status(403).json({ message: 'Token 无效或已过期' })
    }
    req.user = user
    next()
  })
}

router.get('/me', authenticateToken, (req: any, res) => {
  const user = users.find(u => u.id === req.user.userId)
  if (!user) {
    return res.status(404).json({ message: '用户不存在' })
  }
  res.json({
    id: user.id,
    email: user.email,
    name: user.name,
  })
})

export default router
