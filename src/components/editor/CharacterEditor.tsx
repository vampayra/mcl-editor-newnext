"use client"

import { useState } from "react"
import { useEditorStore } from "@/store/editor-store"
import { CharacterEmotionSelect } from "./CharacterEmotionSelect"
import { CharacterPickerDialog } from "./CharacterPickerDialog"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

type Props = {
  characterId: number
  title: string
}

export function CharacterEditor({ characterId, title }: Props) {
  const character = useEditorStore((s) =>
    s.characters.find((c) => c.id === characterId)
  )
  const updateCharacter = useEditorStore((s) => s.updateCharacter)

  const [openPicker, setOpenPicker] = useState(false)

  if (!character) return null

  return (
    <div className="space-y-4 rounded border p-4">
      <h3 className="font-semibold">{title}</h3>

      {/* Emoção */}
      <div className="space-y-2">
        <CharacterEmotionSelect
          characterId={characterId}
          label="Personagem"
        />

        <Button
          variant="outline"
          size="sm"
          onClick={() => setOpenPicker(true)}
        >
          Ver personagens
        </Button>
      </div>

      {/* Modal de preview */}
      <CharacterPickerDialog
        open={openPicker}
        onOpenChange={setOpenPicker}
        selected={character.emotion}
        onSelect={(emotion) => {
          updateCharacter(characterId, { emotion })
          setOpenPicker(false)
        }}
      />

      {/* Flip */}
      <div className="flex items-center gap-2">
        <Checkbox
          id={`flip-${characterId}`}
          checked={character.flip}
          onCheckedChange={(checked) =>
            updateCharacter(characterId, {
              flip: Boolean(checked),
            })
          }
        />
        <Label htmlFor={`flip-${characterId}`}>
          Espelhar personagem
        </Label>
      </div>

      {/* Posição X */}
      <div className="space-y-1">
        <Label>X ({character.x}%)</Label>
        <Slider
          min={0}
          max={100}
          step={1}
          value={[character.x]}
          onValueChange={([value]) =>
            updateCharacter(characterId, { x: value })
          }
        />
      </div>

      {/* Posição Y */}
      <div className="space-y-1">
        <Label>Y ({character.y})</Label>
        <Slider
          min={-100}
          max={0}
          step={1}
          value={[character.y]}
          onValueChange={([value]) =>
            updateCharacter(characterId, { y: value })
          }
        />
      </div>
    </div>
  )
}
