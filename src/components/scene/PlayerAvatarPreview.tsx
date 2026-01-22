"use client"

import { useEditorStore } from "@/store/editor-store"

export function PlayerAvatarPreview() {
  const avatar = useEditorStore((s) => s.playerAvatar)

  if (!avatar.visible) return null

  const backgroundImage = avatar.background === "none" 
    ? "none"
    : `url('/assets/img/${avatar.background}.png')`

  const overlayImage = avatar.overlay === "none"
    ? "none"
    : `url('/assets/img/${avatar.overlay}.png')`

  return (
    <div className="absolute bottom-0 left-2 z-20">
      {/* Fundo */}
      <div 
        className="relative h-[130px] w-[175px] bg-no-repeat"
        style={{
          backgroundImage,
        }}
      >
        {/* Avatar */}
        <img
          src={`/assets/img/avatar/${avatar.id}.png`}
          alt=""
          className="absolute bottom-0 left-3"
          style={{
            transform: `scaleX(${avatar.flip ? -1 : 1})`,
          }}
        />

        {/* Overlay */}
        {avatar.overlay !== "none" && (
          <div 
            className="absolute bottom-0 left-3 h-[82px] w-[151px] bg-no-repeat"
            style={{
              backgroundImage: overlayImage,
            }}
          />
        )}
      </div>
    </div>
  )
}
