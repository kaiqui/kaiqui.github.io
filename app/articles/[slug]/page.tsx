// app/articles/[slug]/page.tsx
"use client"
import { Button } from "@/components/ui/button"
import { TerminalWindow } from "@/components/terminal-window"
import { LanguageToggle } from "@/components/language-toggle"
import { useLanguage } from "@/lib/language-context"
import Link from "next/link"
import { notFound } from "next/navigation"
import React from "react"
import type { JSX } from "react/jsx-runtime"
import { getArticle } from "@/lib/articles"

const translations = {
  pt: {
    backToArticles: "Voltar aos Artigos",
    publishedOn: "Publicado em",
    tags: "Tags",
    tableOfContents: "Índice",
    codeExample: "Exemplo de Código",
  },
  en: {
    backToArticles: "Back to Articles",
    publishedOn: "Published on",
    tags: "Tags",
    tableOfContents: "Table of Contents",
    codeExample: "Code Example",
  },
}

interface ArticlePageProps {
  params: Promise<{
    slug: string
  }>
}

export default function ArticlePage({ params }: ArticlePageProps) {
  const { language } = useLanguage()
  /* eslint-disable */
  const [article, setArticle] = React.useState<any>(null)
  const [loading, setLoading] = React.useState(true)

  React.useEffect(() => {
    async function loadArticle() {
      const resolvedParams = await params
      const articleData = getArticle(resolvedParams.slug, language)
      
      if (!articleData) {
        notFound()
      }
      
      setArticle(articleData)
      setLoading(false)
    }
    
    loadArticle()
  }, [params, language])

  if (loading) {
    return <div>Loading...</div>
  }

  const t = translations[language]

  // Função renderContent (mantida do código original)
  const renderContent = (content: string) => {
    const lines = content.trim().split("\n")
    const elements: JSX.Element[] = []
    let inCodeBlock = false
    let codeContent = ""
    let codeLanguage = ""

    lines.forEach((line, index) => {
      if (line.startsWith("```")) {
        if (inCodeBlock) {
          // End code block
          elements.push(
            <div key={`code-${index}`} className="my-6">
              <div className="text-xs text-accent mb-2 font-mono">
                {t.codeExample} ({codeLanguage || "code"})
              </div>
              <TerminalWindow title={`${codeLanguage.toUpperCase()}.FILE`}>
                <pre className="text-green-400 text-sm overflow-x-auto">
                  <code>{codeContent}</code>
                </pre>
              </TerminalWindow>
            </div>,
          )
          inCodeBlock = false
          codeContent = ""
          codeLanguage = ""
        } else {
          // Start code block
          inCodeBlock = true
          codeLanguage = line.replace("```", "")
        }
      } else if (inCodeBlock) {
        codeContent += line + "\n"
      } else if (line.startsWith("## ")) {
        elements.push(
          <h2 key={index} className="text-2xl font-bold text-primary mt-8 mb-4 neon-glow">
            {line.replace("## ", "")}
          </h2>,
        )
      } else if (line.startsWith("- ")) {
        elements.push(
          <li key={index} className="text-foreground ml-4 mb-2">
            <span className="text-accent">▸</span> {line.replace("- ", "")}
          </li>,
        )
      } else if (line.trim()) {
        elements.push(
          <p key={index} className="text-foreground mb-4 leading-relaxed">
            {line}
          </p>,
        )
      }
    })

    return elements
  }

  return (
    <div className="min-h-screen p-4">
      <LanguageToggle />

      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <Link href="/articles">
            <Button variant="outline" className="mb-4 font-mono bg-transparent">
              {"< " + t.backToArticles}
            </Button>
          </Link>

          <h1 className="text-3xl md:text-5xl font-bold text-primary neon-glow">{article.title}</h1>
          <p className="text-xl text-accent">{article.subtitle}</p>

          <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
            <span>
              {t.publishedOn} {article.publishedDate}
            </span>
            <span>•</span>
            <span>{article.readTime}</span>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mt-4">
            <span className="text-sm text-muted-foreground">{t.tags}:</span>
            {article.tags.map((tag: string) => (
              <span key={tag} className="text-sm bg-primary/20 text-primary px-3 py-1 rounded border border-primary/30">
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Article Content */}
        <TerminalWindow title="ARTICLE.MD" className="w-full">
          <div className="space-y-2 mb-8">
            <div className="text-green-400">
              <span className="text-muted-foreground">kai@retro-system:~$ </span>
              <span>cat {article.id}.md</span>
            </div>
          </div>

          <article className="prose prose-invert max-w-none">{renderContent(article.content)}</article>
        </TerminalWindow>
      </div>
    </div>
  )
}