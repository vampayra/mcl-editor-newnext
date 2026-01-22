"use client"

import { useState } from "react"
import { EditorLayout } from "@/components/editor/EditorLayout"
import { ScenePreview } from "@/components/scene/ScenePreview"
import { useEditorStore } from "@/store/editor-store"

import { PlayerDialogueEditor } from "@/components/editor/PlayerDialogueEditor"
import { BubbleEditor } from "@/components/editor/BubbleEditor"
import { CharacterEditor } from "@/components/editor/CharacterEditor"
import { SceneSelect } from "@/components/editor/SceneSelect"
import { PlayerAvatarEditor } from "@/components/editor/PlayerAvatarEditor"
import { CharacterVisibilityEditor } from "@/components/editor/CharacterVisibilityEditor"
import { SaveSceneDialog } from "@/components/editor/SaveSceneDialog"
import { LoadSceneDialog } from "@/components/editor/LoadSceneDialog"

import { Button } from "@/components/ui/button"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { ScrollArea } from "@/components/ui/scroll-area"

import { exportSceneCanvas } from "@/lib/canvas/exportScene"

export default function Home() {
  const style = useEditorStore((s) => s.style)
  const [openSaveDialog, setOpenSaveDialog] = useState(false)
  const [openLoadDialog, setOpenLoadDialog] = useState(false)

  return (
    <EditorLayout
      sidebar={
        <div className="h-full flex flex-col">
          <h1 className="text-xl font-bold mb-4">MCL Editor</h1>

          <Tabs defaultValue="scene" className="flex-1 flex flex-col">
            {/* --------- ABAS --------- */}
            <TabsList className="grid grid-cols-4 mb-4">
              <TabsTrigger value="scene">Cena</TabsTrigger>
              <TabsTrigger value="dialogue">Diálogo</TabsTrigger>
              <TabsTrigger value="pnj">PNJs</TabsTrigger>
              <TabsTrigger value="characters">Personagens</TabsTrigger>
            </TabsList>

            {/* --------- CENA --------- */}
            <TabsContent value="scene" className="flex-1">
              <ScrollArea className="h-[calc(100vh-160px)] pr-4 space-y-4">
                <div className="space-y-2">
                  <Button 
                    onClick={() => setOpenSaveDialog(true)}
                    className="w-full"
                  >
                    Salvar cena
                  </Button>

                  <Button 
                    onClick={() => setOpenLoadDialog(true)}
                    variant="outline"
                    className="w-full"
                  >
                    Carregar cena
                  </Button>

                  <Button 
                    onClick={exportSceneCanvas}
                    variant="secondary"
                    className="w-full"
                  >
                    Exportar imagem
                  </Button>
                </div>

                <SaveSceneDialog
                  open={openSaveDialog}
                  onOpenChange={setOpenSaveDialog}
                />

                <LoadSceneDialog
                  open={openLoadDialog}
                  onOpenChange={setOpenLoadDialog}
                />

                <SceneSelect />
              </ScrollArea>
            </TabsContent>

            {/* --------- DIÁLOGO --------- */}
            <TabsContent value="dialogue" className="flex-1">
              <ScrollArea className="h-[calc(100vh-160px)] pr-4 space-y-6">
                <PlayerAvatarEditor />
                <PlayerDialogueEditor />
              </ScrollArea>
            </TabsContent>

            {/* --------- PNJs --------- */}
            <TabsContent value="pnj" className="flex-1">
              <ScrollArea className="h-[calc(100vh-160px)] pr-4">
                <Accordion type="single" collapsible className="space-y-2">
                  <AccordionItem value="bubble-1">
                    <AccordionTrigger>Diálogo PNJ 1</AccordionTrigger>
                    <AccordionContent>
                      <BubbleEditor bubbleId={1} title="Diálogo PNJ 1" />
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="bubble-2">
                    <AccordionTrigger>Diálogo PNJ 2</AccordionTrigger>
                    <AccordionContent>
                      <BubbleEditor bubbleId={2} title="Diálogo PNJ 2" />
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="bubble-3">
                    <AccordionTrigger>Diálogo PNJ 3</AccordionTrigger>
                    <AccordionContent>
                      <BubbleEditor bubbleId={3} title="Diálogo PNJ 3" />
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </ScrollArea>
            </TabsContent>

            {/* --------- PERSONAGENS --------- */}
            <TabsContent value="characters" className="flex-1">
              <ScrollArea className="h-[calc(100vh-160px)] pr-4 space-y-4">
                <Accordion type="single" collapsible className="space-y-2">
                  <AccordionItem value="char-visibility">
                    <AccordionTrigger>Ocultar personagens</AccordionTrigger>
                    <AccordionContent>
                      <CharacterVisibilityEditor />
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="char-1">
                    <AccordionTrigger>Personagem 1</AccordionTrigger>
                    <AccordionContent>
                      <CharacterEditor
                        characterId={1}
                        title="Personagem 1"
                      />
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="char-2">
                    <AccordionTrigger>Personagem 2</AccordionTrigger>
                    <AccordionContent>
                      <CharacterEditor
                        characterId={2}
                        title="Personagem 2"
                      />
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="char-3">
                    <AccordionTrigger>Personagem 3</AccordionTrigger>
                    <AccordionContent>
                      <CharacterEditor
                        characterId={3}
                        title="Personagem 3"
                      />
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </ScrollArea>
            </TabsContent>
          </Tabs>
        </div>
      }
      preview={<ScenePreview />}
    />
  )
}
