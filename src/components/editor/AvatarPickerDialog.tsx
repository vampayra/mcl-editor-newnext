"use client"

import { getAvatars } from "@/lib/avatars"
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
  onSelect: (avatarId: string) => void
  selected?: string
}

export function AvatarPickerDialog({
  open,
  onOpenChange,
  onSelect,
  selected,
}: Props) {
  const avatars = getAvatars()

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl">
        <DialogHeader>
          <DialogTitle>Escolher avatar</DialogTitle>
        </DialogHeader>

        <ScrollArea className="h-[65vh] pr-4">
          <div className="grid grid-cols-5 gap-4">
            {avatars.map((avatar) => (
              <button
                key={avatar.id}
                onClick={() => onSelect(avatar.id)}
                className={`
                  relative flex flex-col items-center gap-2 rounded-lg border-2 p-2
                  transition-all hover:bg-accent
                  ${selected === avatar.id ? "border-primary bg-accent" : "border-transparent"}
                `}
              >
                <div className="relative h-24 w-24 bg-[url('/assets/img/avatar-background.png')] bg-no-repeat bg-contain">
                  <img
                    src={`/assets/img/avatar/${avatar.id}.png`}
                    alt={avatar.name}
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 h-20 w-auto object-contain"
                  />
                </div>
                <span className="text-xs text-center font-medium">
                  {avatar.name}
                </span>
              </button>
            ))}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}
