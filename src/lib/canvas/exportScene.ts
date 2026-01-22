import { useEditorStore } from "@/store/editor-store"
import { drawBackground } from "./drawBackground"
import { drawCharacters } from "./drawCharacters"
import { drawBubbles } from "./drawBubbles"
import { drawPlayerDialogue } from "./drawPlayerDialogue"

export async function exportSceneCanvas() {
  const state = useEditorStore.getState()

  const canvas = document.createElement("canvas")
  canvas.width = 650
  canvas.height = 464

  const ctx = canvas.getContext("2d")
  if (!ctx) return

  // Ordem de render (IMPORTANTE)
  await drawBackground(ctx, state)
  await drawCharacters(ctx, state)
  await drawBubbles(ctx, state)
  await drawPlayerDialogue(ctx, state)

  canvas.toBlob((blob) => {
    if (!blob) return
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = "mcl-scene.png"
    link.click()
    URL.revokeObjectURL(url)
  })
}
