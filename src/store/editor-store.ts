import { create } from "zustand"

/* ---------- TIPOS ---------- */

export type Bubble = {
  id: number
  text: string
  x: number
  y: number
  visible: boolean
}

export type Character = {
  id: number
  emotion: string
  x: number
  y: number
  flip: boolean
  image?: string
}

export type PlayerDialogueColorMode = "box" | "border" | "text"

export type PlayerDialogue = {
  text: string
  visible: boolean


  avatarBgId: string    // 👈 fundo do avatar
  dialogBackground: string

  colorMode: PlayerDialogueColorMode
  boxColor: { r: number; g: number; b: number }
  borderColor: { r: number; g: number; b: number }
  textColor: { r: number; g: number; b: number }
}


export type PlayerAvatar = {
  id: string
  visible: boolean
  flip: boolean
  background: string
  overlay: string
}

export type SavedScene = {
  scene: string
  characters: Character[]
  bubbles: Bubble[]
  playerDialogue: PlayerDialogue
  style: string
}


export type EditorState = {
  /* estado geral */
  style: string
  scene: string

    

  /* PNJs */
  bubbles: Bubble[]
  characters: Character[]

  /* Docete */
  playerDialogue: PlayerDialogue
  playerAvatar: PlayerAvatar

  /* actions gerais */
  
  loadScene: (state: EditorState) => void

  setStyle: (style: string) => void
  setScene: (scene: string) => void

  /* actions PNJ */
  updateBubble: (id: number, data: Partial<Bubble>) => void
  updateCharacter: (id: number, data: Partial<Character>) => void

  /* actions Docete */
  setPlayerDialogueText: (text: string) => void
  setPlayerDialogueVisible: (visible: boolean) => void
  setPlayerDialogueColorMode: (mode: PlayerDialogueColorMode) => void
  setPlayerDialogueColor: (color: { r: number; g: number; b: number }) => void
  resetPlayerDialogueColors: () => void
setPlayerAvatar: (data: Partial<PlayerAvatar>) => void
}

/* ---------- STORE ---------- */

export const useEditorStore = create<EditorState>((set) => ({
  /* estado geral */
  style: "normal",
  scene: "4",
  

  /* bolhas PNJ */
  bubbles: [
    { id: 1, text: "", x: 10, y: 30, visible: false },
    { id: 2, text: "", x: 30, y: 30, visible: false },
    { id: 3, text: "", x: 40, y: 30, visible: false },
  ],

  /* personagens */
characters: [
  { id: 1, emotion: "427", x: 62, y: 0, flip: false },
  { id: 2, emotion: "547", x: 2, y: 0, flip: false },
  { id: 3, emotion: "522", x: 33, y: 0, flip: false },
]
,

playerAvatar: {
  id: "130", // id inicial do avatar
  visible: true,
  flip: false,
  background: "avatar-background",
  overlay: "avatar-overlay",
},

  /* fala da Docete */
playerDialogue: {
  text: "",
  visible: true,


  avatarBgId: "avatar-background",
  dialogBackground: "dialog-background1",

  colorMode: "border",
  boxColor: { r: 255, g: 255, b: 255 },
  borderColor: { r: 210, g: 0, b: 81 },
  textColor: { r: 0, g: 0, b: 0 },
},


  /* actions gerais */
  setStyle: (style) => set({ style }),
  setScene: (scene) => set({ scene }),
  loadScene: (scene) =>
    set(() => ({
      ...scene,
    })),



  setPlayerAvatar: (data) =>
  set((state) => ({
    playerAvatar: {
      ...state.playerAvatar,
      ...data,
    },
  })),

  /* actions PNJ */
  updateBubble: (id, data) =>
    set((state) => ({
      bubbles: state.bubbles.map((b) =>
        b.id === id ? { ...b, ...data } : b
      ),
    })),

  updateCharacter: (id, data) =>
    set((state) => ({
      characters: state.characters.map((c) =>
        c.id === id ? { ...c, ...data } : c
      ),
    })),

  /* actions Docete */
  setPlayerDialogueText: (text) =>
    set((state) => ({
      playerDialogue: {
        ...state.playerDialogue,
        text,
      },
    })),

  setPlayerDialogueVisible: (visible) =>
    set((state) => ({
      playerDialogue: {
        ...state.playerDialogue,
        visible,
      },
    })),

  setPlayerDialogueColorMode: (mode) =>
    set((state) => ({
      playerDialogue: {
        ...state.playerDialogue,
        colorMode: mode,
      },
    })),

  setPlayerDialogueColor: (color) =>
    set((state) => {
      const { colorMode } = state.playerDialogue
      const colorKey = colorMode === "box" ? "boxColor" : colorMode === "border" ? "borderColor" : "textColor"
      return {
        playerDialogue: {
          ...state.playerDialogue,
          [colorKey]: color,
        },
      }
    }),

  resetPlayerDialogueColors: () =>
    set((state) => ({
      playerDialogue: {
        ...state.playerDialogue,
        boxColor: { r: 255, g: 255, b: 255 },
        borderColor: { r: 210, g: 0, b: 81 },
        textColor: { r: 0, g: 0, b: 0 },
      },
    })),
}))
