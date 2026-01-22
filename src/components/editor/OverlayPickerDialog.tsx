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
  onSelect: (overlayId: string) => void
  selected?: string
}

const overlays = [
  { id: "none", name: "Nenhum" },
  { id: "avatar-overlay", name: "Avatar Overlay" },
  { id: "avatar-overlay-Black", name: "Avatar Overlay Black" },
  { id: "avatar-overlayRosalya", name: "Avatar Overlay Rosalya" },
]

export function OverlayPickerDialog({
  open,
  onOpenChange,
  onSelect,
  selected,
}: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>Escolher overlay do avatar</DialogTitle>
        </DialogHeader>

        <ScrollArea className="h-[50vh] pr-4">
          <div className="grid grid-cols-4 gap-4">
            {overlays.map((overlay) => (
              <button
                key={overlay.id}
                onClick={() => onSelect(overlay.id)}
                className={`
                  relative flex flex-col items-center gap-2 rounded-lg border-2 p-2
                  transition-all hover:bg-accent
                  ${selected === overlay.id ? "border-primary bg-accent" : "border-transparent"}
                `}
              >
                {overlay.id === "none" ? (
                  <div className="w-full h-20 flex items-center justify-center bg-gray-100 rounded">
                    <span className="text-xs text-gray-500">Sem overlay</span>
                  </div>
                ) : (
                  <img
                    src={`/assets/img/${overlay.id}.png`}
                    alt={overlay.name}
                    className="w-full h-20 object-contain rounded"
                    onError={(e) => {
                      e.currentTarget.style.display = "none"
                    }}
                  />
                )}
                <span className="text-xs text-center font-medium">
                  {overlay.name}
                </span>
              </button>
            ))}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}
