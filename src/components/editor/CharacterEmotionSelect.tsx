"use client"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import { getVisibleCharacterEmotions } from "@/lib/characters"
import { useEditorStore } from "@/store/editor-store"

type Props = {
  characterId: number // PNJ 1, 2 ou 3
  label: string
}

export function CharacterEmotionSelect({ characterId, label }: Props) {
  const emotions = getVisibleCharacterEmotions()
  const character = useEditorStore((s) =>
    s.characters.find((c) => c.id === characterId)
  )
  const updateCharacter = useEditorStore((s) => s.updateCharacter)

  if (!character) return null

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">{label}</label>

      <Select
        value={character.emotion}
        onValueChange={(value) =>
          updateCharacter(characterId, { emotion: value })
        }
      >
        <SelectTrigger>
          <SelectValue placeholder="Escolha uma emoção" />
        </SelectTrigger>

        <SelectContent className="max-h-[300px]">
          {emotions.map((e) => (
            <SelectItem key={e.imageId} value={e.imageId}>
              {e.displayName}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
