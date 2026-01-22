"use client"

import { useState } from "react"
import { useEditorStore } from "@/store/editor-store"
import { Textarea } from "@/components/ui/textarea"
import { Slider } from "@/components/ui/slider"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { DialogBackgroundPickerDialog } from "./DialogBackgroundPickerDialog"

export function PlayerDialogueToggle() {
  const visible = useEditorStore((s) => s.playerDialogue.visible)
  const setVisible = useEditorStore((s) => s.setPlayerDialogueVisible)

  return (
    <div className="flex items-center gap-2">
      <Checkbox
        checked={visible}
        onCheckedChange={(v) => setVisible(!!v)}
      />
      <span>Mostrar fala da Docete</span>
    </div>
  )
}

export function PlayerDialogueEditor() {
  const dialogue = useEditorStore((s) => s.playerDialogue)
  const setText = useEditorStore((s) => s.setPlayerDialogueText)
  const setColorMode = useEditorStore((s) => s.setPlayerDialogueColorMode)
  const setColor = useEditorStore((s) => s.setPlayerDialogueColor)
  const resetColors = useEditorStore((s) => s.resetPlayerDialogueColors)

  const [openDialogBgPicker, setOpenDialogBgPicker] = useState(false)

  // Seleciona a cor baseada no modo atual
  const currentColor = 
    dialogue.colorMode === "box" ? dialogue.boxColor :
    dialogue.colorMode === "border" ? dialogue.borderColor :
    dialogue.textColor

  const { r, g, b } = currentColor

  return (
    <div className="space-y-6">
      {/* Texto */}
      <div className="space-y-2">
        <Label>Fala da Docete</Label>
        <Textarea
          value={dialogue.text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Digite a fala da personagem principal..."
        />
      </div>

      {/* Fundo do Diálogo */}
      <div className="space-y-2">
        <Label>Fundo do Diálogo</Label>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setOpenDialogBgPicker(true)}
          className="w-full"
        >
          {dialogue.dialogBackground === "dialog-background"
            ? "Dialog Background"
            : dialogue.dialogBackground === "dialog-background1"
            ? "Dialog Background 1"
            : dialogue.dialogBackground === "dialog-background2"
            ? "Dialog Background 2"
            : dialogue.dialogBackground === "dialog-backgroundRosalya"
            ? "Dialog Background Rosalya"
            : dialogue.dialogBackground
          }
        </Button>
      </div>

      <DialogBackgroundPickerDialog
        open={openDialogBgPicker}
        onOpenChange={setOpenDialogBgPicker}
        selected={dialogue.dialogBackground}
        onSelect={(backgroundId) => {
          useEditorStore.setState((state) => ({
            playerDialogue: {
              ...state.playerDialogue,
              dialogBackground: backgroundId,
            },
          }))
          setOpenDialogBgPicker(false)
        }}
      />

      {/* Modo de cor */}
      <div className="space-y-2">
        <Label>Aplicar cor em:</Label>

        <RadioGroup
          value={dialogue.colorMode}
          onValueChange={(v) =>
            setColorMode(v as "box" | "border" | "text")
          }
        >
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="box" id="box" />
            <Label htmlFor="box">Caixa de Respostas</Label>
          </div>

          <div className="flex items-center space-x-2">
            <RadioGroupItem value="border" id="border" />
            <Label htmlFor="border">Cor da Borda</Label>
          </div>

          <div className="flex items-center space-x-2">
            <RadioGroupItem value="text" id="text" />
            <Label htmlFor="text">Cor do Texto</Label>
          </div>
        </RadioGroup>
      </div>

      {/* Sliders RGB */}
      <div className="space-y-4">
        {/* Vermelho */}
        <div className="space-y-1">
          <Label>Vermelho ({r})</Label>
          <Slider
            min={0}
            max={255}
            step={1}
            value={[r]}
            onValueChange={([value]) =>
              setColor({ r: value, g, b })
            }
          />
        </div>

        {/* Verde */}
        <div className="space-y-1">
          <Label>Verde ({g})</Label>
          <Slider
            min={0}
            max={255}
            step={1}
            value={[g]}
            onValueChange={([value]) =>
              setColor({ r, g: value, b })
            }
          />
        </div>

        {/* Azul */}
        <div className="space-y-1">
          <Label>Azul ({b})</Label>
          <Slider
            min={0}
            max={255}
            step={1}
            value={[b]}
            onValueChange={([value]) =>
              setColor({ r, g, b: value })
            }
          />
        </div>

        {/* Botão Restaurar Padrão */}
        <Button
          onClick={resetColors}
          variant="outline"
          className="w-full"
        >
          Restaurar Padrão
        </Button>

        {/* Preview da cor */}
        <div
          className="h-16 w-16 border"
          style={{
            backgroundColor: `rgb(${r}, ${g}, ${b})`,
          }}
        />
      </div>
    </div>
  )
}
