import { Bubble, Character, PlayerDialogue } from "@/store/editor-store"

export type SavedScene = {
  version: 1
  scene: string
  characters: Character[]
  bubbles: Bubble[]
  playerDialogue: PlayerDialogue
  style: string
}
