import { ReactNode } from "react"

type Props = {
  sidebar: ReactNode
  preview: ReactNode
}

export function EditorLayout({ sidebar, preview }: Props) {
  return (
    <div className="grid h-screen grid-cols-[380px_1fr] bg-background text-foreground">
      <aside className="border-r overflow-y-auto p-4">
        {sidebar}
      </aside>

      <section className="flex justify-center items-start p-4">
        {preview}
      </section>
    </div>
  )
}
