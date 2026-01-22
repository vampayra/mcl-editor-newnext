"use client"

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
  onSelect: (backgroundId: string) => void
  selected?: string
}

const dialogBackgrounds = [
  { id: "dialog-background", name: "Dialog Background" },
  { id: "dialog-background1", name: "Dialog Background 1" },
  { id: "dialog-background2", name: "Dialog Background 2" },
  { id: "dialog-backgroundRosalya", name: "Dialog Background Rosalya" },
]

export function DialogBackgroundPickerDialog({
  open,
  onOpenChange,
  onSelect,
  selected,
}: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>Escolher fundo do diálogo</DialogTitle>
        </DialogHeader>

        <ScrollArea className="h-[50vh] pr-4">
          <div className="grid grid-cols-2 gap-4">
            {dialogBackgrounds.map((bg) => (
              <button
                key={bg.id}
                onClick={() => onSelect(bg.id)}
                className={`
                  relative flex flex-col items-center gap-2 rounded-lg border-2 p-2
                  transition-all hover:bg-accent
                  ${selected === bg.id ? "border-primary bg-accent" : "border-transparent"}
                `}
              >
                <img
                  src={`/assets/img/${bg.id}.png`}
                  alt={bg.name}
                  className="w-full h-auto object-contain rounded"
                  onError={(e) => {
                    e.currentTarget.style.display = "none"
                  }}
                />
                <span className="text-xs text-center font-medium">
                  {bg.name}
                </span>
              </button>
            ))}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}
