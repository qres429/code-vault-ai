import { Router } from 'express'
import { authenticateToken } from './auth.js'
import OpenAI from 'openai'

const router = Router()

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
})

router.post('/comment', authenticateToken, async (req, res) => {
  try {
    const { code, language } = req.body
    
    const prompt = `为以下${language}代码生成详细的注释和文档说明：\n\n${code}`

    const completion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        { role: 'system', content: '你是一个专业的代码注释助手，擅长为代码添加清晰的注释和文档说明。' },
        { role: 'user', content: prompt },
      ],
      temperature: 0.3,
      max_tokens: 1000,
    })

    res.json({ comment: completion.choices[0].message.content })
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'AI 生成失败' })
  }
})

router.post('/explain', authenticateToken, async (req, res) => {
  try {
    const { code } = req.body
    
    const prompt = `请用通俗易懂的语言解释以下代码的功能和工作原理：\n\n${code}`

    const completion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        { role: 'system', content: '你是一个专业的代码解释助手，擅长用简洁明了的语言解释代码功能。' },
        { role: 'user', content: prompt },
      ],
      temperature: 0.5,
      max_tokens: 1000,
    })

    res.json({ explanation: completion.choices[0].message.content })
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'AI 解释失败' })
  }
})

router.post('/optimize', authenticateToken, async (req, res) => {
  try {
    const { code } = req.body
    
    const prompt = `请分析以下代码并提供优化建议（性能、可读性、安全性）：\n\n${code}`

    const completion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        { role: 'system', content: '你是一个专业的代码审查专家，擅长发现代码问题并提供优化建议。' },
        { role: 'user', content: prompt },
      ],
      temperature: 0.4,
      max_tokens: 1500,
    })

    res.json({ suggestions: completion.choices[0].message.content })
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'AI 分析失败' })
  }
})

router.post('/tags', authenticateToken, async (req, res) => {
  try {
    const { code } = req.body
    
    const prompt = `为以下代码生成3-5个相关标签（关键词）：\n\n${code}\n\n只返回标签列表，用逗号分隔。`

    const completion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        { role: 'system', content: '你是一个代码标签生成助手，擅长为代码提取关键词标签。' },
        { role: 'user', content: prompt },
      ],
      temperature: 0.3,
      max_tokens: 100,
    })

    const tags = completion.choices[0].message.content?.split(',').map(t => t.trim()) || []
    res.json({ tags })
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'AI 标签生成失败' })
  }
})

export default router
