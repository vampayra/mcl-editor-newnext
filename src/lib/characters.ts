import generated from "@/data/generated/characters.generated.json"

export type CharacterEmotion = {
  id: string
  displayName: string
  imageId: string
}

const STORAGE_KEY = "mcl-hidden-characters"

export function getHiddenCharacterIds(): Set<string> {
  if (typeof window === "undefined") return new Set()

  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return new Set()

  try {
    return new Set(JSON.parse(raw))
  } catch {
    return new Set()
  }
}

export function saveHiddenCharacterIds(ids: Set<string>) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(Array.from(ids))
  )
}

export function getVisibleCharacterEmotions(): CharacterEmotion[] {
  const hidden = getHiddenCharacterIds()

  return generated
    .filter((char) => !hidden.has(char.id))
    .map((char) => ({
      id: char.id,
      displayName: char.displayName,
      imageId: char.imageId,
    }))
}

export function getAllCharacterEmotions(): CharacterEmotion[] {
  return generated.map((char) => ({
    id: char.id,
    displayName: char.displayName,
    imageId: char.imageId,
  }))
}
