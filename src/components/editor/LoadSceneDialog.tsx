"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Button } from "@/components/ui/button"
import { loadAllScenes, loadScene, deleteScene } from "@/lib/sceneStorage"
import { useEditorStore } from "@/store/editor-store"

type Props = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function LoadSceneDialog({ open, onOpenChange }: Props) {
  const [scenes, setScenes] = useState(loadAllScenes())
  const loadSceneState = useEditorStore((s) => s.loadScene)

  const handleLoad = (name: string) => {
    const sceneData = loadScene(name)
    if (sceneData) {
      loadSceneState(sceneData)
      onOpenChange(false)
    }
  }

  const handleDelete = (name: string) => {
    if (confirm(`Deseja realmente excluir a cena "${name}"?`)) {
      deleteScene(name)
      setScenes(loadAllScenes())
    }
  }

  const sceneNames = Object.keys(scenes)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Carregar Cena</DialogTitle>
        </DialogHeader>

        <ScrollArea className="h-[400px] pr-4">
          {sceneNames.length === 0 ? (
            <div className="flex items-center justify-center h-full text-muted-foreground">
              Nenhuma cena salva
            </div>
          ) : (
            <div className="space-y-2">
              {sceneNames.map((name) => (
                <div
                  key={name}
                  className="flex items-center justify-between gap-4 rounded-lg border p-4"
                >
                  <div className="flex-1">
                    <h4 className="font-medium">{name}</h4>
                    <p className="text-sm text-muted-foreground">
                      Cena: {scenes[name].data.scene} | Personagens: {scenes[name].data.characters.filter(c => c.emotion).length}
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      onClick={() => handleLoad(name)}
                      variant="default"
                      size="sm"
                    >
                      Carregar
                    </Button>
                    <Button
                      onClick={() => handleDelete(name)}
                      variant="destructive"
                      size="sm"
                    >
                      Excluir
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}
