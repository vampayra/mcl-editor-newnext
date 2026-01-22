import { EditorState } from "@/store/editor-store"
import { loadImage } from "./loadImage"
import { getAvatarPaths } from "./getAvatarPaths"

const SCENE_HEIGHT = 464

// Avatar
const AVATAR_X = 7
const AVATAR_Y = SCENE_HEIGHT - 130
const AVATAR_WIDTH = 150

// Diálogo
const DIALOG_X = 135
const DIALOG_WIDTH = 600
const DIALOG_BOTTOM = -10
const BOX_PADDING = 12
const LINE_HEIGHT = 18

const TEXT_OFFSET_X = AVATAR_WIDTH * 0.2


const FONT = '13px "Trebuchet MS", Arial, sans-serif'

export async function drawPlayerDialogue(
  ctx: CanvasRenderingContext2D,
  state: EditorState
) {
  const dialogue = state.playerDialogue
  const avatarId = state.playerAvatar.id
  const avatarFlip = state.playerAvatar.flip

  if (!dialogue.visible || !dialogue.text) return
  if (!avatarId) return
  if (!state.playerAvatar.visible) return

  /* ---------------- TEXTO & MEDIDAS ---------------- */

  ctx.font = FONT
  ctx.textBaseline = "top"

  const lines = wrapText(ctx, dialogue.text, DIALOG_WIDTH - BOX_PADDING * 2 - TEXT_OFFSET_X )
  const textHeight = lines.length * LINE_HEIGHT
  const boxHeight = textHeight + BOX_PADDING * 2
  const boxY = SCENE_HEIGHT - DIALOG_BOTTOM - boxHeight

  /* ---------------- DIÁLOGO (ATRÁS DO AVATAR) ---------------- */

  // background decorativo
  await drawImage(
    ctx,
    `/assets/img/${dialogue.dialogBackground}.png`,
    DIALOG_X,
    boxY - 40
  )

  // caixa principal (topo arredondado)
  ctx.fillStyle = rgba(dialogue.boxColor, 0.9)
  ctx.strokeStyle = rgba(dialogue.borderColor, 1)
  ctx.lineWidth = 4

  drawTopRoundedBox(
    ctx,
    DIALOG_X,
    boxY,
    DIALOG_WIDTH,
    boxHeight,
    25
  )

  // cobre lateral esquerda (fica atrás do avatar)
  ctx.fillStyle = rgba(dialogue.boxColor, 1)
  ctx.fillRect(DIALOG_X - 14, boxY, 28, boxHeight)

  // texto
  ctx.fillStyle = rgba(dialogue.textColor, 1)
  lines.forEach((line, i) => {
    ctx.fillText(
      line,
      DIALOG_X + BOX_PADDING + TEXT_OFFSET_X,
      boxY + BOX_PADDING + i * LINE_HEIGHT
    )
  })

  /* ---------------- AVATAR (EM CIMA DO DIÁLOGO) ---------------- */

  const { avatar, background, overlay } = getAvatarPaths(
    avatarId,
    state.playerAvatar.background,
    state.playerAvatar.overlay
  )

  try {
    // fundo circular (se existir)
    if (background) {
      const bgImg = await loadImage(background)
      ctx.drawImage(bgImg, AVATAR_X, AVATAR_Y)
    }

    // avatar
    const avatarImg = await loadImage(avatar)
    const ratio = avatarImg.height / avatarImg.width
    
    // Aplicar flip se necessário
    if (avatarFlip) {
      ctx.save()
      ctx.translate(AVATAR_X + 14 + AVATAR_WIDTH, AVATAR_Y)
      ctx.scale(-1, 1)
      ctx.drawImage(
        avatarImg,
        0,
        0,
        AVATAR_WIDTH,
        AVATAR_WIDTH * ratio
      )
      ctx.restore()
    } else {
      ctx.drawImage(
        avatarImg,
        AVATAR_X + 14,
        AVATAR_Y,
        AVATAR_WIDTH,
        AVATAR_WIDTH * ratio
      )
    }

    // overlay fecha o círculo (se existir)
    if (overlay) {
      const overlayImg = await loadImage(overlay)
      ctx.drawImage(
        overlayImg,
        AVATAR_X + 5,
        AVATAR_Y + AVATAR_WIDTH - overlayImg.height + 6
      )
    }
  } catch (err) {
    console.warn("Erro ao desenhar avatar:", err)
  }
}

/* ---------------- HELPERS ---------------- */

async function drawImage(
  ctx: CanvasRenderingContext2D,
  src: string,
  x: number,
  y: number
) {
  const img = new Image()
  img.src = src
  await img.decode()
  ctx.drawImage(img, x, y)
}

function drawTopRoundedBox(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
) {
  ctx.beginPath()

  // Começa no topo esquerdo (após o raio)
  ctx.moveTo(x + radius, y)
  // Linha superior
  ctx.lineTo(x + width - radius, y)
  // Curva superior direita
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius)

  // Linha direita até embaixo (sem curva)
  ctx.lineTo(x + width, y + height)
  
  // Linha inferior (sem curva)
  ctx.lineTo(x, y + height)

  // Linha esquerda até o topo (sem curva)
  ctx.lineTo(x, y + radius)
  // Curva superior esquerda
  ctx.quadraticCurveTo(x, y, x + radius, y)

  ctx.closePath()
  ctx.fill()
  ctx.stroke()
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
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current)
      current = word
    } else {
      current = test
    }
  }

  if (current) lines.push(current)
  return lines
}

function rgba(
  c: { r: number; g: number; b: number },
  a: number
) {
  return `rgba(${c.r}, ${c.g}, ${c.b}, ${a})`
}
