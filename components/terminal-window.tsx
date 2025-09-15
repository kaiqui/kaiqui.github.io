import type { ReactNode } from "react"

interface TerminalWindowProps {
  title?: string
  children: ReactNode
  className?: string
}

export function TerminalWindow({ title = "TERMINAL", children, className = "" }: TerminalWindowProps) {
  return (
    <div className={`terminal-border bg-card rounded-lg overflow-hidden ${className}`}>
      {/* Terminal header */}
      <div className="bg-muted px-4 py-2 flex items-center justify-between border-b border-border">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-destructive"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
        </div>
        <div className="text-xs font-mono text-muted-foreground">{title}</div>
        <div className="w-16"></div>
      </div>

      {/* Terminal content */}
      <div className="p-4 font-mono">{children}</div>
    </div>
  )
}
