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

// Gera lista de backgrounds disponíveis
const backgrounds = [
  { id: "none", name: "Nenhum" },
  { id: "avatar-background", name: "Avatar Background" },
  { id: "red2", name: "Red 2" },
  { id: "Rosalya", name: "Rosalya" },
  { id: "avatar-beta", name: "Avatar Beta" },
  { id: "avatar-beta2", name: "Avatar Beta 2" },
  { id: "avatar-beta3", name: "Avatar Beta 3" },
  { id: "avatar-betaVioleta", name: "Avatar Beta Violeta" },
  ...Array.from({ length: 70 }, (_, i) => ({
    id: String(i + 1),
    name: `Background ${i + 1}`,
  })),
]

export function BackgroundPickerDialog({
  open,
  onOpenChange,
  onSelect,
  selected,
}: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl">
        <DialogHeader>
          <DialogTitle>Escolher fundo do avatar</DialogTitle>
        </DialogHeader>

        <ScrollArea className="h-[65vh] pr-4">
          <div className="grid grid-cols-6 gap-4">
            {backgrounds.map((bg) => (
              <button
                key={bg.id}
                onClick={() => onSelect(bg.id)}
                className={`
                  relative flex flex-col items-center gap-2 rounded-lg border-2 p-2
                  transition-all hover:bg-accent
                  ${selected === bg.id ? "border-primary bg-accent" : "border-transparent"}
                `}
              >
                {bg.id === "none" ? (
                  <div className="w-full h-20 flex items-center justify-center bg-gray-100 rounded">
                    <span className="text-xs text-gray-500">Sem fundo</span>
                  </div>
                ) : (
                  <img
                    src={`/assets/img/${bg.id}.png`}
                    alt={bg.name}
                    className="w-full h-20 object-contain rounded"
                    onError={(e) => {
                      // Fallback se a imagem não existir
                      e.currentTarget.style.display = "none"
                    }}
                  />
                )}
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
