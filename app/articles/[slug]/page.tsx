"use client"
import { Button } from "@/components/ui/button"
import { TerminalWindow } from "@/components/terminal-window"
import { LanguageToggle } from "@/components/language-toggle"
import { useLanguage } from "@/lib/language-context"
import Link from "next/link"
import { notFound } from "next/navigation"
import type { JSX } from "react/jsx-runtime" // Import JSX to fix the undeclared variable error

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

// Sample article content
const articleContent = {
  "kubernetes-security": {
    pt: {
      title: "Segurança em Kubernetes: Melhores Práticas",
      subtitle: "Como implementar segurança robusta em clusters Kubernetes",
      publishedDate: "2024-01-15",
      readTime: "8 min",
      tags: ["Kubernetes", "Segurança", "DevOps"],
      content: `
## Introdução

A segurança em Kubernetes é um tópico crítico que requer atenção especial. Neste artigo, vamos explorar as principais estratégias para manter seus clusters seguros.

## RBAC (Role-Based Access Control)

O RBAC é fundamental para controlar o acesso aos recursos do cluster:

\`\`\`yaml
apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata:
  namespace: default
  name: pod-reader
rules:
- apiGroups: [""]
  resources: ["pods"]
  verbs: ["get", "watch", "list"]
\`\`\`

## Network Policies

As Network Policies permitem controlar o tráfego de rede entre pods:

\`\`\`yaml
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: deny-all
spec:
  podSelector: {}
  policyTypes:
  - Ingress
  - Egress
\`\`\`

## Pod Security Standards

Implemente Pod Security Standards para garantir que os pods sigam práticas de segurança:

- **Privileged**: Política mais permissiva
- **Baseline**: Política com restrições mínimas
- **Restricted**: Política mais restritiva

## Conclusão

A implementação dessas práticas garante um ambiente Kubernetes mais seguro e confiável.
      `,
    },
    en: {
      title: "Kubernetes Security: Best Practices",
      subtitle: "How to implement robust security in Kubernetes clusters",
      publishedDate: "2024-01-15",
      readTime: "8 min",
      tags: ["Kubernetes", "Security", "DevOps"],
      content: `
## Introduction

Kubernetes security is a critical topic that requires special attention. In this article, we'll explore key strategies to keep your clusters secure.

## RBAC (Role-Based Access Control)

RBAC is fundamental for controlling access to cluster resources:

\`\`\`yaml
apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata:
  namespace: default
  name: pod-reader
rules:
- apiGroups: [""]
  resources: ["pods"]
  verbs: ["get", "watch", "list"]
\`\`\`

## Network Policies

Network Policies allow you to control network traffic between pods:

\`\`\`yaml
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: deny-all
spec:
  podSelector: {}
  policyTypes:
  - Ingress
  - Egress
\`\`\`

## Pod Security Standards

Implement Pod Security Standards to ensure pods follow security practices:

- **Privileged**: Most permissive policy
- **Baseline**: Policy with minimal restrictions
- **Restricted**: Most restrictive policy

## Conclusion

Implementing these practices ensures a more secure and reliable Kubernetes environment.
      `,
    },
  },
}

interface ArticlePageProps {
  params: {
    slug: string
  }
}

export default function ArticlePage({ params }: ArticlePageProps) {
  const { language } = useLanguage()

  const t = translations[language]
  const article = articleContent[params.slug as keyof typeof articleContent]

  if (!article) {
    notFound()
  }

  const articleData = article[language]

  // Simple markdown-like rendering for demonstration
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

          <h1 className="text-3xl md:text-5xl font-bold text-primary neon-glow">{articleData.title}</h1>
          <p className="text-xl text-accent">{articleData.subtitle}</p>

          <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
            <span>
              {t.publishedOn} {articleData.publishedDate}
            </span>
            <span>•</span>
            <span>{articleData.readTime}</span>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mt-4">
            <span className="text-sm text-muted-foreground">{t.tags}:</span>
            {articleData.tags.map((tag) => (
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
              <span>cat {params.slug}.md</span>
            </div>
          </div>

          <article className="prose prose-invert max-w-none">{renderContent(articleData.content)}</article>
        </TerminalWindow>
      </div>
    </div>
  )
}
