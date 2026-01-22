import { EditorState } from "@/store/editor-store"

const SCENE_WIDTH = 650
const SCENE_HEIGHT = 464

const MAX_BUBBLE_WIDTH = 320
const PADDING = 12
const LINE_HEIGHT = 18
const FONT = '13px "Trebuchet MS", Arial, sans-serif'

export async function drawBubbles(
  ctx: CanvasRenderingContext2D,
  state: EditorState
) {
  ctx.font = FONT
  ctx.textBaseline = "top"

  for (const bubble of state.bubbles) {
    if (!bubble.visible || !bubble.text) continue

    // Converte posição %
    const x = (bubble.x / 100) * SCENE_WIDTH
    const y = (bubble.y / 100) * SCENE_HEIGHT

    // Quebra o texto em linhas
    const lines = wrapText(ctx, bubble.text, MAX_BUBBLE_WIDTH)
    const textWidth = Math.min(
      MAX_BUBBLE_WIDTH,
      Math.max(...lines.map((l) => ctx.measureText(l).width))
    )

    const bubbleWidth = textWidth + PADDING * 2
    const bubbleHeight = lines.length * LINE_HEIGHT + PADDING * 2

    // Fundo da bolha
    drawRoundedRect(
      ctx,
      x,
      y,
      bubbleWidth,
      bubbleHeight,
      15,
      "#f4f4f4",
      "#888"
    )

    // Texto
    ctx.fillStyle = "#000"
    lines.forEach((line, i) => {
      ctx.fillText(
        line,
        x + PADDING,
        y + PADDING + i * LINE_HEIGHT
      )
    })
  }
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(" ")
  const lines: string[] = []
  let current = ""

  for (const word of words) {
    const test = current ? `${current} ${word}` : word
    const width = ctx.measureText(test).width

    if (width > maxWidth && current) {
      lines.push(current)
      current = word
    } else {
      current = test
    }
  }

  if (current) lines.push(current)
  return lines
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
  fill: string,
  stroke: string
) {
  ctx.beginPath()
  ctx.moveTo(x + radius, y)
  ctx.lineTo(x + width - radius, y)
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius)
  ctx.lineTo(x + width, y + height - radius)
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height)
  ctx.lineTo(x + radius, y + height)
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius)
  ctx.lineTo(x, y + radius)
  ctx.quadraticCurveTo(x, y, x + radius, y)
  ctx.closePath()

  ctx.fillStyle = fill
  ctx.fill()
  ctx.strokeStyle = stroke
  ctx.stroke()
}
