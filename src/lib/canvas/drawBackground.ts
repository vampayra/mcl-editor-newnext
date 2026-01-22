import { EditorState } from "@/store/editor-store"

export async function drawBackground(
  ctx: CanvasRenderingContext2D,
  state: EditorState
) {
  const img = new Image()
  img.src = `/assets/img/fondos/${state.scene}.jpg`
  await img.decode()

  ctx.drawImage(img, 0, 0, 650, 464)
}
