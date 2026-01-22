"use client"

import { getVisibleCharacterEmotions } from "@/lib/characters"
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
  onSelect: (emotion: string) => void
  selected?: string
}

export function CharacterPickerDialog({
  open,
  onOpenChange,
  onSelect,
  selected,
}: Props) {
  const characters = getVisibleCharacterEmotions()
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl">
        <DialogHeader>
          <DialogTitle>Escolher personagem</DialogTitle>
        </DialogHeader>

        <ScrollArea className="h-[65vh] pr-4">
          <div className="grid grid-cols-4 gap-4">
            {characters.map((char) => (
              <button
                key={char.imageId}
                onClick={() => onSelect(char.imageId)}
                className={`
                  relative flex flex-col items-center gap-2 rounded-lg border-2 p-2
                  transition-all hover:bg-accent
                  ${selected === char.imageId ? "border-primary bg-accent" : "border-transparent"}
                `}
              >
                <img
                  src={`/assets/img/emotion/${char.imageId}.png`}
                  alt={char.displayName}
                  className="h-32 w-auto object-contain"
                />
                <span className="text-xs text-center font-medium">
                  {char.displayName}
                </span>
              </button>
            ))}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}
