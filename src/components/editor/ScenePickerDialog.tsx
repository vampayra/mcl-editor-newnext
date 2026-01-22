"use client"

import { getScenes } from "@/lib/scenes"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"

type Props = {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSelect: (sceneId: string) => void
  selected?: string
}

export function ScenePickerDialog({
  open,
  onOpenChange,
  onSelect,
  selected,
}: Props) {
  const scenes = getScenes()

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl">
        <DialogHeader>
          <DialogTitle>Escolher cenário</DialogTitle>
        </DialogHeader>

        <ScrollArea className="h-[65vh] pr-4">
          <div className="grid grid-cols-3 gap-4">
            {scenes.map((scene) => (
              <button
                key={scene.id}
                onClick={() => onSelect(scene.id)}
                className={`
                  relative flex flex-col items-center gap-2 rounded-lg border-2 p-2
                  transition-all hover:bg-accent
                  ${selected === scene.id ? "border-primary bg-accent" : "border-transparent"}
                `}
              >
                <img
                  src={`/assets/img/fondos/${scene.id}.jpg`}
                  alt={scene.name}
                  className="w-full h-auto object-cover rounded"
                />
                <span className="text-xs text-center font-medium">
                  {scene.name}
                </span>
              </button>
            ))}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}
