export function getAvatarPaths(avatarId: string, bgId: string, overlayId: string) {
  return {
    avatar: `/assets/img/avatar/${avatarId}.png`,
    background: bgId === "none" ? null : `/assets/img/${bgId}.png`,
    overlay: overlayId === "none" ? null : `/assets/img/${overlayId}.png`,
  }
}
