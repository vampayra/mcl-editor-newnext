"use client"

import { useEditorStore } from "@/store/editor-store"
import styles from "@/styles/player-dialogue.module.css"

export function PlayerDialoguePreview() {
  const dialogue = useEditorStore((s) => s.playerDialogue)

  if (!dialogue.visible) return null
  if (!dialogue.text) return null

  // Aplica TODAS as cores ao mesmo tempo
  const boxRgb = `rgb(${dialogue.boxColor.r}, ${dialogue.boxColor.g}, ${dialogue.boxColor.b})`
  const borderRgb = `rgb(${dialogue.borderColor.r}, ${dialogue.borderColor.g}, ${dialogue.borderColor.b})`
  const textRgb = `rgb(${dialogue.textColor.r}, ${dialogue.textColor.g}, ${dialogue.textColor.b})`

  const dialogBackgroundImage = `url('/assets/img/${dialogue.dialogBackground}.png')`

  return (
    <>
      {/* Caixa de diálogo */}
      <div 
        className={styles.wrapper}
        style={{
          backgroundImage: dialogBackgroundImage,
        }}
      >
        <div
          className={styles.box}
          style={{
            backgroundColor: boxRgb,
            borderColor: borderRgb,
          }}
        >
          <div>
            <p className={styles.responseText} style={{ color: textRgb }}>
              {dialogue.text}
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
