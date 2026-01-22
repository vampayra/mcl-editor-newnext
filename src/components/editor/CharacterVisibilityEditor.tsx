"use client"

import {
  getAllCharacterEmotions,
  getHiddenCharacterIds,
  saveHiddenCharacterIds,
} from "@/lib/characters"
import { Checkbox } from "@/components/ui/checkbox"
import { useState } from "react"

export function CharacterVisibilityEditor() {
  const all = getAllCharacterEmotions()
  const [hidden, setHidden] = useState(getHiddenCharacterIds())

  function toggle(id: string) {
    const next = new Set(hidden)
    next.has(id) ? next.delete(id) : next.add(id)
    setHidden(next)
    saveHiddenCharacterIds(next)
  }

  return (
    <div className="space-y-3">
      <div className="max-h-[300px] overflow-auto space-y-2">
        {all.map((char) => (
          <div
            key={char.imageId}
            className="flex items-center gap-2"
          >
            <Checkbox
              checked={!hidden.has(char.id)}
              onCheckedChange={() => toggle(char.id)}
            />
            <span className="text-sm">
              {char.displayName}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
