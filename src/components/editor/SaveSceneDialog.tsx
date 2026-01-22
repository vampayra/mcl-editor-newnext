"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { saveScene } from "@/lib/sceneStorage"

type Props = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function SaveSceneDialog({ open, onOpenChange }: Props) {
  const [sceneName, setSceneName] = useState("")

  const handleSave = () => {
    if (sceneName.trim()) {
      saveScene(sceneName.trim())
      setSceneName("")
      onOpenChange(false)
      alert(`Cena "${sceneName}" salva com sucesso!`)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Salvar Cena</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="scene-name">Nome da Cena</Label>
            <Input
              id="scene-name"
              value={sceneName}
              onChange={(e) => setSceneName(e.target.value)}
              placeholder="Digite um nome para a cena..."
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSave()
              }}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancelar
          </Button>
          <Button onClick={handleSave} disabled={!sceneName.trim()}>
            Salvar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
