import {blocks,printPhoto,imageFor} from './photos.js'
const W = 1240, H = 1754
const margin = 132, lineHeight = 46, capacity = 29
const bodyFont = '32px Prime, monospace'

function wrap(ctx, text) {
  const rows = []
  const width = W - 2 * margin
  const fits = s => ctx.measureText(s).width <= width
  const segmenter = typeof Intl.Segmenter === 'function'
    ? new Intl.Segmenter(undefined, { granularity: 'grapheme' }) : null

  for (const paragraph of text.replace(/\r\n?/g, '\n').replace(/\t/g, '    ').split('\n')) {
    let line = ''
    for (const word of paragraph.match(/\S+|\s+/gu) || []) {
      if (fits(line + word)) {
        line += word
        continue
      }
      if (line.trim()) {
        rows.push(line.trimEnd())
        line = ''
        if (!word.trim()) continue
      }
      const parts = segmenter ? segmenter.segment(word) : word
      for (const part of parts) {
        const ch = part.segment ?? part
        if (line && !fits(line + ch)) {
          rows.push(line)
          line = ''
        }
        line += ch
      }
    }
    rows.push(line)
  }
  return rows
}

function paper(ctx, seed) {
  const random = () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
    return seed / 4294967296
  }
  ctx.fillStyle = '#f7ebce'
  ctx.fillRect(0, 0, W, H)
  for (let i = 0; i < 160; i++) {
    const x = random() * W, y = random() * H, r = 30 + random() * 340
    const wash = ctx.createRadialGradient(x, y, 0, x, y, r)
    wash.addColorStop(0, i % 3 ? '#9860230a' : '#ffffee42')
    wash.addColorStop(1, '#98602300')
    ctx.fillStyle = wash
    ctx.fillRect(x - r, y - r, r * 2, r * 2)
  }
  const sheet = ctx.getImageData(0, 0, W, H)
  const pixels = sheet.data
  for (let y = 0, i = 0; y < H; y++) {
    for (let x = 0; x < W; x++, i += 4) {
      const edge = Math.min(x, W - x - 1, y, H - y - 1)
      const grain = (random() - .5) * 14
      const wear = 750 / (edge + 12) + (edge < random() * 9 ? 32 : 0)
      pixels[i] += grain - wear * .68
      pixels[i + 1] += grain - wear
      pixels[i + 2] += grain - wear * 1.18
    }
  }
  ctx.putImageData(sheet, 0, 0)
  for (let i = 0; i < 3800; i++) {
    ctx.fillStyle = i % 8 ? '#74401d21' : '#74401d40'
    ctx.fillRect(random() * W, random() * H, random() * 3, random() * 2)
  }
  return random
}

function stamp(ctx, random) {
  ctx.save()
  ctx.translate(W - margin - 108, 149)
  ctx.rotate(-.105)
  ctx.strokeStyle = ctx.fillStyle = '#a12e23ce'
  ctx.lineWidth = 4
  ctx.strokeRect(-104, -36, 208, 72)
  ctx.lineWidth = 1.5
  ctx.strokeRect(-98, -30, 196, 60)
  ctx.textAlign = 'center'
  ctx.font = '37px Elite, monospace'
  ctx.fillText('ARCHIVE', 0, 15)
  ctx.fillStyle = '#f1dfb6ad'
  for (let i = 0; i < 950; i++) {
    ctx.fillRect(random() * 212 - 106, random() * 76 - 38, random() * 4, 1.7)
  }
  ctx.restore()
}

export async function letterPages(d) {
  await Promise.all([document.fonts.load(bodyFont), document.fonts.load('52px Elite')])
  const measure = document.createElement('canvas').getContext('2d')
  measure.font = bodyFont
  const rows=[]
  for(const part of blocks(d)){
    if(typeof part==='string'){rows.push(...wrap(measure,part));continue}
    await imageFor(part).decode()
    const span=Math.ceil(Math.min(620,900*part.h/part.w)/lineHeight)+1
    while(rows.length%capacity+span>capacity)rows.push('')
    rows.push({part,span},...Array(span-1).fill(''))
  }
  const count = Math.ceil(rows.length / capacity)
  const pages = []
  const serial = String(d.id).padStart(5, '0')
  for (let n = 0; n < count; n++) {
    const canvas = document.createElement('canvas')
    canvas.width = W
    canvas.height = H
    const ctx = canvas.getContext('2d')
    const random = paper(ctx, Math.imul(d.id, 7919) + n)
    stamp(ctx, random)
    ctx.fillStyle = '#382b23'
    ctx.font = '52px Elite, monospace'
    ctx.fillText('Ink and Iron', margin, 150)
    ctx.font = '22px Prime, monospace'
    ctx.fillStyle = '#76523b'
    ctx.fillText(d.date, margin, 194, 680)
    ctx.fillRect(margin, 222, W - margin * 2, 2)
    ctx.fillRect(margin, 228, W - margin * 2, 1)
    ctx.fillRect(margin, 1634, W - margin * 2, 1)
    ctx.fillText('INK AND IRON   /   No. ' + serial, margin, 1676)
    ctx.textAlign = 'right'
    ctx.fillText('SHEET ' + (n + 1) + ' OF ' + count, W - margin, 1676)
    ctx.textAlign = 'left'
    ctx.font = bodyFont
    ctx.fillStyle = '#302721'
    rows.slice(n * capacity, (n + 1) * capacity).forEach((row, i) => {
      if(row.part)return printPhoto(ctx,row.part,margin,269+i*lineHeight,W-2*margin,(row.span-1)*lineHeight)
      ctx.globalAlpha = .92 + random() * .08
      ctx.fillText(row, margin, 294 + i * lineHeight, W - margin * 2)
    })
    ctx.globalAlpha = 1
    pages.push(canvas)
  }
  return pages
}

