"use client"

import { PlayerDialoguePreview } from "./PlayerDialoguePreview"
import { PlayerAvatarPreview } from "./PlayerAvatarPreview"

import { useEditorStore } from "@/store/editor-store"
import bubbleStyles from "@/styles/bubble.module.css"


export function ScenePreview() {
  const scene = useEditorStore((s) => s.scene)
  const characters = useEditorStore((s) => s.characters)
  const bubbles = useEditorStore((s) => s.bubbles)


  return (
<div
  id="scene-canvas"
  className="scene-export relative overflow-hidden border bg-black"
  style={{
    width: 650,
    height: 464,
    backgroundImage: `url(/assets/img/fondos/${scene}.jpg)`,
    backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    backgroundSize: "contain",
  }}
>



      {/* Bolhas */}
    {bubbles.map((bubble) =>
    bubble.visible && bubble.text ? (
        <div
        key={bubble.id}
        className={bubbleStyles.bubble}
        style={{
            left: `${bubble.x}%`,
            top: `${bubble.y}%`,
        }}
        >
        {bubble.text}
        </div>
    ) : null
    )}


      {/* Personagens */}
      {characters.map((char) => (
        <img
        key={char.id}
        src={`/assets/img/emotion/${char.emotion}.png`}
        alt=""
        className="absolute bottom-0 select-none"
        style={{
            left: `${char.x}%`,
            maxHeight: "100%",
            transform: `
            translateY(${char.y}%)
            scaleX(${char.flip ? -1 : 1})
            `,
        }}
        />


      ))}
      <PlayerAvatarPreview />
      <PlayerDialoguePreview />

    </div>
    
  )
}
