"use client"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/lib/language-context"

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage()

  return (
    <div className="fixed top-4 right-4 z-50">
      <div className="terminal-border bg-card p-2 rounded">
        <div className="flex items-center gap-2 text-sm">
          <span className="text-muted-foreground">LANG:</span>
          <Button
            variant={language === "pt" ? "default" : "ghost"}
            size="sm"
            onClick={() => setLanguage("pt")}
            className="h-6 px-2 text-xs font-mono"
          >
            PT-BR
          </Button>
          <Button
            variant={language === "en" ? "default" : "ghost"}
            size="sm"
            onClick={() => setLanguage("en")}
            className="h-6 px-2 text-xs font-mono"
          >
            EN
          </Button>
        </div>
      </div>
    </div>
  )
}
