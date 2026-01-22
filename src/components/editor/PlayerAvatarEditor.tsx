"use client"

import { useState } from "react"
import { useEditorStore } from "@/store/editor-store"
import { getAvatars } from "@/lib/avatars"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { AvatarPickerDialog } from "./AvatarPickerDialog"
import { BackgroundPickerDialog } from "./BackgroundPickerDialog"
import { OverlayPickerDialog } from "./OverlayPickerDialog"

export function PlayerAvatarEditor() {
  const avatars = getAvatars()
  const avatar = useEditorStore((s) => s.playerAvatar)
  const setAvatar = useEditorStore((s) => s.setPlayerAvatar)

  const [openPicker, setOpenPicker] = useState(false)
  const [openBgPicker, setOpenBgPicker] = useState(false)
  const [openOverlayPicker, setOpenOverlayPicker] = useState(false)

  return (
    <div className="space-y-4 rounded border p-4">
      <h3 className="font-semibold">Avatar da Docete</h3>

      {/* Seletor */}
      <div className="space-y-2">
        <Label>Avatar</Label>
        <Select
          value={avatar.id}
          onValueChange={(value) => setAvatar({ id: value })}
        >
          <SelectTrigger>
            <SelectValue placeholder="Escolha um avatar" />
          </SelectTrigger>
          <SelectContent className="max-h-[300px]">
            {avatars.map((a) => (
              <SelectItem key={a.id} value={a.id}>
                {a.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Button
          variant="outline"
          size="sm"
          onClick={() => setOpenPicker(true)}
        >
          Ver avatares
        </Button>
      </div>

      <AvatarPickerDialog
        open={openPicker}
        onOpenChange={setOpenPicker}
        selected={avatar.id}
        onSelect={(avatarId) => {
          setAvatar({ id: avatarId })
          setOpenPicker(false)
        }}
      />

      {/* Fundo do Avatar */}
      <div className="space-y-2">
        <Label>Fundo do Avatar</Label>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setOpenBgPicker(true)}
          className="w-full"
        >
          {avatar.background === "none" 
            ? "Sem fundo" 
            : avatar.background === "avatar-background"
            ? "Avatar Background"
            : avatar.background === "red2"
            ? "Red 2"
            : avatar.background === "Rosalya"
            ? "Rosalya"
            : avatar.background === "avatar-beta"
            ? "Avatar Beta"
            : avatar.background === "avatar-beta2"
            ? "Avatar Beta 2"
            : avatar.background === "avatar-beta3"
            ? "Avatar Beta 3"
            : avatar.background === "avatar-betaVioleta"
            ? "Avatar Beta Violeta"
            : `Background ${avatar.background}`
          }
        </Button>
      </div>

      <BackgroundPickerDialog
        open={openBgPicker}
        onOpenChange={setOpenBgPicker}
        selected={avatar.background}
        onSelect={(backgroundId) => {
          setAvatar({ background: backgroundId })
          setOpenBgPicker(false)
        }}
      />

      {/* Overlay do Avatar */}
      <div className="space-y-2">
        <Label>Overlay do Avatar</Label>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setOpenOverlayPicker(true)}
          className="w-full"
        >
          {avatar.overlay === "none" 
            ? "Sem overlay" 
            : avatar.overlay === "avatar-overlay"
            ? "Avatar Overlay"
            : avatar.overlay === "avatar-overlay-Black"
            ? "Avatar Overlay Black"
            : avatar.overlay === "avatar-overlayRosalya"
            ? "Avatar Overlay Rosalya"
            : avatar.overlay
          }
        </Button>
      </div>

      <OverlayPickerDialog
        open={openOverlayPicker}
        onOpenChange={setOpenOverlayPicker}
        selected={avatar.overlay}
        onSelect={(overlayId) => {
          setAvatar({ overlay: overlayId })
          setOpenOverlayPicker(false)
        }}
      />

      {/* Visibilidade */}
      <div className="flex items-center gap-2">
        <Checkbox
          checked={avatar.visible}
          onCheckedChange={(v) =>
            setAvatar({ visible: Boolean(v) })
          }
        />
        <Label>Mostrar avatar</Label>
      </div>

      {/* Flip */}
      <div className="flex items-center gap-2">
        <Checkbox
          checked={avatar.flip}
          onCheckedChange={(v) =>
            setAvatar({ flip: Boolean(v) })
          }
        />
        <Label>Espelhar avatar</Label>
      </div>
    </div>
  )
}
