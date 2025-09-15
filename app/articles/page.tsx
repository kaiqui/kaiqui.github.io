"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { TerminalWindow } from "@/components/terminal-window"
import { LanguageToggle } from "@/components/language-toggle"
import { useLanguage } from "@/lib/language-context"
import Link from "next/link"
import Image from "next/image"

const translations = {
  pt: {
    title: "Artigos Técnicos",
    subtitle: "Explorando Segurança, SRE e Desenvolvimento",
    backHome: "Voltar ao Terminal",
    readMore: "Ler Artigo",
    tags: "Tags",
    publishedOn: "Publicado em",
  },
  en: {
    title: "Technical Articles",
    subtitle: "Exploring Security, SRE and Development",
    backHome: "Back to Terminal",
    readMore: "Read Article",
    tags: "Tags",
    publishedOn: "Published on",
  },
}

// Sample articles data
const articlesData = {
  pt: [
    {
      id: "kubernetes-security",
      title: "Segurança em Kubernetes: Melhores Práticas",
      subtitle: "Como implementar segurança robusta em clusters Kubernetes",
      excerpt:
        "Explore as principais estratégias de segurança para ambientes Kubernetes, incluindo RBAC, Network Policies e Pod Security Standards.",
      tags: ["Kubernetes", "Segurança", "DevOps"],
      publishedDate: "2024-01-15",
      readTime: "8 min",
      image: "/kubernetes-security-dashboard.jpg",
    },
    {
      id: "sre-monitoring",
      title: "Monitoramento SRE: Observabilidade Completa",
      subtitle: "Implementando observabilidade em sistemas distribuídos",
      excerpt:
        "Descubra como implementar monitoramento eficaz usando Prometheus, Grafana e OpenTelemetry para sistemas de alta disponibilidade.",
      tags: ["SRE", "Monitoramento", "Observabilidade"],
      publishedDate: "2024-01-10",
      readTime: "12 min",
      image: "/monitoring-dashboard-grafana-prometheus.jpg",
    },
    {
      id: "zero-trust-architecture",
      title: "Arquitetura Zero Trust: Implementação Prática",
      subtitle: "Construindo sistemas seguros por design",
      excerpt:
        "Aprenda a implementar uma arquitetura Zero Trust completa, desde a autenticação até a autorização granular de recursos.",
      tags: ["Segurança", "Zero Trust", "Arquitetura"],
      publishedDate: "2024-01-05",
      readTime: "15 min",
      image: "/zero-trust-architecture.png",
    },
  ],
  en: [
    {
      id: "kubernetes-security",
      title: "Kubernetes Security: Best Practices",
      subtitle: "How to implement robust security in Kubernetes clusters",
      excerpt:
        "Explore key security strategies for Kubernetes environments, including RBAC, Network Policies, and Pod Security Standards.",
      tags: ["Kubernetes", "Security", "DevOps"],
      publishedDate: "2024-01-15",
      readTime: "8 min",
      image: "/kubernetes-security-dashboard.jpg",
    },
    {
      id: "sre-monitoring",
      title: "SRE Monitoring: Complete Observability",
      subtitle: "Implementing observability in distributed systems",
      excerpt:
        "Discover how to implement effective monitoring using Prometheus, Grafana, and OpenTelemetry for high-availability systems.",
      tags: ["SRE", "Monitoring", "Observability"],
      publishedDate: "2024-01-10",
      readTime: "12 min",
      image: "/monitoring-dashboard-grafana-prometheus.jpg",
    },
    {
      id: "zero-trust-architecture",
      title: "Zero Trust Architecture: Practical Implementation",
      subtitle: "Building secure systems by design",
      excerpt:
        "Learn to implement a complete Zero Trust architecture, from authentication to granular resource authorization.",
      tags: ["Security", "Zero Trust", "Architecture"],
      publishedDate: "2024-01-05",
      readTime: "15 min",
      image: "/zero-trust-architecture.png",
    },
  ],
}

export default function ArticlesPage() {
  const { language } = useLanguage()

  const t = translations[language]
  const articles = articlesData[language]

  return (
    <div className="min-h-screen p-4">
      <LanguageToggle currentLanguage={language} />

      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold text-primary neon-glow">{t.title}</h1>
          <p className="text-xl text-accent">{t.subtitle}</p>

          <Link href="/">
            <Button variant="outline" className="mt-4 font-mono bg-transparent">
              {"< " + t.backHome}
            </Button>
          </Link>
        </div>

        {/* Terminal Window with Articles List */}
        <TerminalWindow title="ARTICLES.DB" className="w-full">
          <div className="space-y-2 mb-6">
            <div className="text-green-400">
              <span className="text-muted-foreground">kai@retro-system:~$ </span>
              <span>ls -la articles/</span>
            </div>
            <div className="text-muted-foreground">total {articles.length} articles found</div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr">
            {articles.map((article) => (
              <Card
                key={article.id}
                className="article-card terminal-border bg-card hover:bg-muted/50 transition-all duration-300 relative overflow-hidden flex flex-col h-full"
              >
                <div className="hover-line absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent to-secondary transform scale-x-0 transition-transform duration-300 origin-left"></div>

                <div className="relative w-full h-48 overflow-hidden">
                  <Image
                    src={article.image || "/placeholder.svg"}
                    alt={article.title}
                    fill
                    className="object-cover transition-transform duration-300 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                </div>

                <CardHeader className="flex-shrink-0">
                  <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
                    <span>
                      {t.publishedOn} {article.publishedDate}
                    </span>
                    <span>{article.readTime}</span>
                  </div>
                  <CardTitle className="text-accent text-lg neon-glow line-clamp-2">{article.title}</CardTitle>
                  <CardDescription className="text-secondary line-clamp-2">{article.subtitle}</CardDescription>
                </CardHeader>

                <CardContent className="flex-grow flex flex-col justify-between">
                  <div>
                    <p className="text-foreground text-sm mb-4 leading-relaxed line-clamp-3">{article.excerpt}</p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      <span className="text-xs text-muted-foreground">{t.tags}:</span>
                      {article.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded border border-border"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Link href={`/articles/${article.id}`} className="mt-auto">
                    <Button size="sm" className="w-full font-mono">
                      {"> " + t.readMore}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </TerminalWindow>
      </div>
    </div>
  )
}
