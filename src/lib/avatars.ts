import generated from "@/data/generated/avatars.generated.json"

export type Avatar = {
  id: string
  name: string
  image: string
}

export function getAvatars(): Avatar[] {
  return generated
}
