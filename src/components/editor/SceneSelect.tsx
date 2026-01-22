"use client"

import { useState } from "react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { ScenePickerDialog } from "./ScenePickerDialog"

import { getScenes } from "@/lib/scenes"
import { useEditorStore } from "@/store/editor-store"

export function SceneSelect() {
  const scenes = getScenes()
  const scene = useEditorStore((s) => s.scene)
  const setScene = useEditorStore((s) => s.setScene)

  const [openPicker, setOpenPicker] = useState(false)

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">Cenário</label>

      <Select value={scene} onValueChange={setScene}>
        <SelectTrigger>
          <SelectValue placeholder="Escolha um cenário" />
        </SelectTrigger>

        <SelectContent className="max-h-[300px]">
          {scenes.map((s) => (
            <SelectItem key={s.id} value={s.id}>
              {s.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Button
        variant="outline"
        size="sm"
        onClick={() => setOpenPicker(true)}
      >
        Ver cenários
      </Button>

      <ScenePickerDialog
        open={openPicker}
        onOpenChange={setOpenPicker}
        selected={scene}
        onSelect={(sceneId) => {
          setScene(sceneId)
          setOpenPicker(false)
        }}
      />
    </div>
  )
}
