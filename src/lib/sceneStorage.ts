import { useEditorStore } from "@/store/editor-store"

const STORAGE_KEY = "mcl-scenes"

export type SavedScene = {
  version: 1
  data: ReturnType<typeof useEditorStore.getState>
}

export function saveScene(name: string) {
  if (typeof window === 'undefined') return
  
  const state = useEditorStore.getState()

  const all = loadAllScenes()

  all[name] = {
    version: 1,
    data: state,
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(all))
}

export function loadAllScenes(): Record<string, SavedScene> {
  if (typeof window === 'undefined') return {}
  
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return {}
  return JSON.parse(raw)
}

export function loadScene(name: string) {
  if (typeof window === 'undefined') return undefined
  
  const all = loadAllScenes()
  return all[name]?.data
}

export function deleteScene(name: string) {
  if (typeof window === 'undefined') return
  
  const all = loadAllScenes()
  delete all[name]
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all))
}
