import { EditorState } from "@/store/editor-store"

const SCENE_WIDTH = 650
const SCENE_HEIGHT = 464

export async function drawCharacters(
  ctx: CanvasRenderingContext2D,
  state: EditorState
) {
  if (!state.characters || state.characters.length === 0) return

  for (const char of state.characters) {
    //  Personagem sem emoção = não existe na cena
    if (!char || !char.emotion) continue

    const img = new Image()
    img.src = `/assets/img/emotion/${char.emotion}.png`

    try {
      await img.decode()
    } catch {
      // imagem não existe ou falhou → ignora personagem
      console.warn(`Imagem de personagem não encontrada: ${char.emotion}`)
      continue
    }

    const x = (char.x / 100) * SCENE_WIDTH
    const yOffset = (char.y / 100) * SCENE_HEIGHT
    const y = SCENE_HEIGHT - img.height + yOffset

    ctx.save()

    if (char.flip) {
      ctx.translate(x + img.width, y)
      ctx.scale(-1, 1)
      ctx.drawImage(img, 0, 0)
    } else {
      ctx.drawImage(img, x, y)
    }

    ctx.restore()
  }
}
