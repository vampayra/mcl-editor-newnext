import generated from "@/data/generated/scenes.generated.json"

export type Scene = {
  id: string
  name: string
  image: string
}

export function getScenes(): Scene[] {
  return generated
}
