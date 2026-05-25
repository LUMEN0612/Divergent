import { DIMENSIONS, DIMENSION_ORDER } from '../data/dimensions.js'

export function drawPoster(canvas, result) {
  const { type, dimensionScores, maxScore } = result
  const ctx = canvas.getContext('2d')

  const W = 400
  const H = 700
  canvas.width = W
  canvas.height = H

  // 背景
  ctx.fillStyle = '#0a0a0f'
  ctx.fillRect(0, 0, W, H)

  // 噪声
  ctx.fillStyle = 'rgba(255, 255, 255, 0.02)'
  for (let i = 0; i < 2000; i++) {
    const x = Math.random() * W
    const y = Math.random() * H
    ctx.fillRect(x, y, 1, 1)
  }

  // 网格
  ctx.strokeStyle = 'rgba(57, 255, 20, 0.04)'
  ctx.lineWidth = 0.5
  for (let x = 0; x < W; x += 20) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke()
  }
  for (let y = 0; y < H; y += 20) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke()
  }

  // 顶部装饰线
  ctx.strokeStyle = '#39ff14'
  ctx.lineWidth = 2
  ctx.shadowColor = '#39ff14'; ctx.shadowBlur = 10
  ctx.beginPath(); ctx.moveTo(20, 40); ctx.lineTo(W - 20, 40); ctx.stroke()
  ctx.shadowBlur = 0

  // 标题
  ctx.fillStyle = '#39ff14'
  ctx.font = 'bold 24px "Noto Sans SC", sans-serif'
  ctx.shadowColor = '#39ff14'; ctx.shadowBlur = 15
  ctx.textAlign = 'center'
  ctx.fillText('TRTI 同人女人格测试', W / 2, 75)
  ctx.shadowBlur = 0

  // 人格类型代码（大号故障效果）
  ctx.fillStyle = '#ff1493'
  ctx.font = 'bold 64px "Noto Sans SC", sans-serif'
  ctx.shadowColor = '#ff1493'; ctx.shadowBlur = 20
  ctx.fillText(type.code, W / 2, 155)
  ctx.shadowBlur = 0

  // 类型名称
  ctx.fillStyle = '#ffffff'
  ctx.font = 'bold 32px "Noto Sans SC", sans-serif'
  ctx.fillText(type.name, W / 2, 195)

  // 副标题
  ctx.fillStyle = 'rgba(255, 255, 255, 0.6)'
  ctx.font = '12px "Noto Sans SC", sans-serif'
  ctx.fillText(type.subtitle, W / 2, 218)

  // 金句
  ctx.fillStyle = '#39ff14'
  ctx.font = '13px "Noto Sans SC", sans-serif'
  ctx.shadowColor = 'rgba(57, 255, 20, 0.3)'; ctx.shadowBlur = 5
  wrapText(ctx, `"${type.quote}"`, W / 2, 255, 340, 20)
  ctx.shadowBlur = 0

  // 分隔线
  ctx.strokeStyle = 'rgba(255, 20, 147, 0.4)'
  ctx.lineWidth = 1
  ctx.beginPath(); ctx.moveTo(40, 295); ctx.lineTo(W - 40, 295); ctx.stroke()

  // 八维柱状图
  const chartX = 45
  const chartY = 310
  const chartW = W - 90
  const chartH = 160
  const barCount = DIMENSION_ORDER.length
  const barGap = 6
  const barW = (chartW - barGap * (barCount - 1)) / barCount
  const max = maxScore || Math.max(...Object.values(dimensionScores), 1)

  DIMENSION_ORDER.forEach((key, i) => {
    const dim = DIMENSIONS[key]
    const score = dimensionScores[key] || 0
    const barH = Math.max((score / max) * chartH, 2)
    const x = chartX + i * (barW + barGap)
    const y = chartY + chartH - barH

    // 柱子
    ctx.fillStyle = dim.color
    ctx.fillRect(x, y, barW, barH)

    // 柱顶发光
    ctx.shadowColor = dim.color; ctx.shadowBlur = 8
    ctx.fillRect(x, y, barW, 2)
    ctx.shadowBlur = 0

    // 维度名(缩写)
    ctx.fillStyle = 'rgba(255,255,255,0.7)'
    ctx.font = '9px "Noto Sans SC", sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText(dim.name, x + barW / 2, chartY + chartH + 14)

    // 分数
    ctx.fillStyle = dim.color
    ctx.font = 'bold 9px "JetBrains Mono", monospace'
    ctx.fillText(String(score), x + barW / 2, y - 5)
  })

  // 标签
  ctx.fillStyle = 'rgba(255,255,255,0.5)'
  ctx.font = '10px "Noto Sans SC", sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText(type.tags.join('  ·  '), W / 2, 545)

  // 底部装饰线
  ctx.strokeStyle = '#ff1493'
  ctx.lineWidth = 2
  ctx.shadowColor = '#ff1493'; ctx.shadowBlur = 10
  ctx.beginPath(); ctx.moveTo(20, 575); ctx.lineTo(W - 20, 575); ctx.stroke()
  ctx.shadowBlur = 0

  // 底部文字
  ctx.fillStyle = 'rgba(255, 255, 255, 0.3)'
  ctx.font = '11px "Noto Sans SC", sans-serif'
  ctx.fillText('扫码测测你是什么同人女人格', W / 2, 600)

  // 假二维码
  drawFakeQR(ctx, W / 2 - 28, 615, 55)
}

function wrapText(ctx, text, x, y, maxW, lineH) {
  ctx.textAlign = 'center'
  const charsPerLine = Math.floor(maxW / 13)
  if (text.length <= charsPerLine) {
    ctx.fillText(text, x, y)
    return
  }
  for (let i = 0; i < text.length; i += charsPerLine) {
    ctx.fillText(text.slice(i, i + charsPerLine), x, y + (i / charsPerLine) * lineH)
  }
}

function drawFakeQR(ctx, x, y, size) {
  const modCount = 7
  const modSize = size / modCount
  ctx.fillStyle = '#39ff14'
  for (let r = 0; r < modCount; r++) {
    for (let c = 0; c < modCount; c++) {
      if (Math.random() > 0.45) {
        ctx.fillRect(x + c * modSize, y + r * modSize, modSize - 1, modSize - 1)
      }
    }
  }
  const eye = modSize * 2
  drawQREye(ctx, x, y, eye)
  drawQREye(ctx, x + size - eye, y, eye)
  drawQREye(ctx, x, y + size - eye, eye)
}

function drawQREye(ctx, x, y, size) {
  ctx.fillStyle = '#39ff14'; ctx.fillRect(x, y, size, size)
  ctx.fillStyle = '#0a0a0f'; ctx.fillRect(x + size * 0.2, y + size * 0.2, size * 0.6, size * 0.6)
  ctx.fillStyle = '#39ff14'; ctx.fillRect(x + size * 0.35, y + size * 0.35, size * 0.3, size * 0.3)
}
