import { PERSONALITY_TYPES } from '../data/results.js'
import { DIMENSIONS, DIMENSION_ORDER } from '../data/dimensions.js'

/**
 * 根据八维累计分数 + Q5特殊规则匹配最佳人格类型
 *
 * 算法:
 * 1. 统计各维度总分
 * 2. 找出得分最高的两个维度（同分取先出现的）
 * 3. 按 pair 顺序匹配人格类型
 * 4. 应用Q5特殊规则（选A不能为GONG，选B不能为MOMO）
 * 5. 返回匹配结果
 */
export function calculateResult(dimensionScores, q5AnswerIndex = -1) {
  const { normalized, maxScore } = normalizeScores(dimensionScores)

  // 按得分降序排列维度
  const ranked = DIMENSION_ORDER
    .map((key) => ({ key, score: dimensionScores[key] || 0 }))
    .sort((a, b) => b.score - a.score)

  const top1 = ranked[0].key
  const top2 = ranked[1].key

  // 尝试匹配 pair 人格
  // 先找完全匹配 (top1 == pair[0] && top2 == pair[1])
  let match = PERSONALITY_TYPES.find(
    (t) => t.pair && t.pair[0] === top1 && t.pair[1] === top2
  )

  // 如果没找到，尝试反向匹配 (top1 == pair[1] && top2 == pair[0])
  if (!match) {
    match = PERSONALITY_TYPES.find(
      (t) => t.pair && t.pair[0] === top2 && t.pair[1] === top1
    )
  }

  // 如果仍然没找到，取分数最高的那个人格（其 pair 维度总分最高）
  if (!match) {
    match = findClosestMatch(dimensionScores, ranked)
  }

  // 应用 Q5 特殊规则
  const disqualified = checkQ5Rule(q5AnswerIndex, match)
  if (disqualified) {
    // 寻找下一个不违规的匹配
    const altMatch = findAlternativeMatch(dimensionScores, ranked, q5AnswerIndex, match)
    if (altMatch) match = altMatch
  }

  return {
    type: match,
    dimensionScores,
    normalized,
    maxScore,
    topDimensions: [top1, top2],
    allMatches: PERSONALITY_TYPES.map((t) => {
      const score =
        (dimensionScores[t.pair[0]] || 0) + (dimensionScores[t.pair[1]] || 0)
      return { id: t.id, name: t.name, code: t.code, score }
    }).sort((a, b) => b.score - a.score),
  }
}

function normalizeScores(scores) {
  const values = DIMENSION_ORDER.map((k) => scores[k] || 0)
  const maxScore = Math.max(...values, 1)
  const normalized = {}
  DIMENSION_ORDER.forEach((key) => {
    normalized[key] = Math.round(((scores[key] || 0) / maxScore) * 100)
  })
  return { normalized, maxScore }
}

function findClosestMatch(scores, ranked) {
  // 取前二维度，在所有类型中找 pair 总分最高的
  let best = null
  let bestScore = -1
  for (const type of PERSONALITY_TYPES) {
    const s = (scores[type.pair[0]] || 0) + (scores[type.pair[1]] || 0)
    if (s > bestScore) {
      bestScore = s
      best = type
    }
  }
  return best || PERSONALITY_TYPES[0]
}

function checkQ5Rule(q5Index, match) {
  if (q5Index === 0 && match.id === 'gong') return true // 选A不能为公物员
  if (q5Index === 1 && match.id === 'momo') return true // 选B不能为嬷术师
  return false
}

function findAlternativeMatch(scores, ranked, q5Index, excluded) {
  // 跳过已排除的类型，找下一个最佳匹配
  const candidates = PERSONALITY_TYPES.filter((t) => t.id !== excluded.id)
  let best = null
  let bestScore = -1
  for (const type of candidates) {
    // 也要检查替代类型是否被Q5规则排除
    if (checkQ5Rule(q5Index, type)) continue
    const s = (scores[type.pair[0]] || 0) + (scores[type.pair[1]] || 0)
    if (s > bestScore) {
      bestScore = s
      best = type
    }
  }
  return best || candidates[0]
}

/**
 * 生成可复制的文本结果
 */
export function generateShareText(result) {
  const { type, dimensionScores } = result

  const bar = (score, max) => {
    const n = Math.round((score / Math.max(max, 1)) * 10)
    return '█'.repeat(n) + '░'.repeat(10 - n)
  }

  const dimLines = DIMENSION_ORDER.map((key) => {
    const dim = DIMENSIONS[key]
    const s = dimensionScores[key] || 0
    return `  ${dim.name.padEnd(6, '　')} ${bar(s, result.maxScore)} ${s}`
  }).join('\n')

  return `【TRTI 同人女人格测试结果】

🎭 你的人格类型：${type.name}（${type.code}）
📝 ${type.subtitle}

💬 ${type.quote}

📊 八维度评分：
${dimLines}

🏷️ ${type.tags.join(' · ')}

——
测测你是什么同人女人格 👉 [来测！]
`
}
