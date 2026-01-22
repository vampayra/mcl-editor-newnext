"use client"

import { useEditorStore } from "@/store/editor-store"
import { Textarea } from "@/components/ui/textarea"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"

type Props = {
  bubbleId: number
  title: string
}

export function BubbleEditor({ bubbleId, title }: Props) {
  const bubble = useEditorStore((s) =>
    s.bubbles.find((b) => b.id === bubbleId)
  )
  const updateBubble = useEditorStore((s) => s.updateBubble)

  if (!bubble) return null

  return (
    <div className="space-y-4 rounded border p-4">
      <h3 className="font-semibold">{title}</h3>

      {/* Texto */}
      <div className="space-y-1">
        <Label>Diálogo</Label>
        <Textarea
          value={bubble.text}
          onChange={(e) =>
            updateBubble(bubbleId, {
              text: e.target.value,
              visible: e.target.value.length > 0,
            })
          }
          placeholder="Digite a fala do personagem..."
        />
      </div>

      {/* Posição X */}
      <div className="space-y-1">
        <Label>X ({bubble.x})</Label>
        <Slider
          min={0}
          max={100}
          step={1}
          value={[bubble.x]}
          onValueChange={([value]) =>
            updateBubble(bubbleId, { x: value })
          }
        />
      </div>

      {/* Posição Y */}
      <div className="space-y-1">
        <Label>Y ({bubble.y})</Label>
        <Slider
          min={0}
          max={100}
          step={1}
          value={[bubble.y]}
          onValueChange={([value]) =>
            updateBubble(bubbleId, { y: value })
          }
        />
      </div>
    </div>
  )
}
