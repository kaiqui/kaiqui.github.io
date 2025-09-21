// app/articles/page.tsx
"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { TerminalWindow } from "@/components/terminal-window"
import { LanguageToggle } from "@/components/language-toggle"
import { ArticlesFilter } from "@/components/articles-filter"
import { useLanguage } from "@/lib/language-context"
import Link from "next/link"
import Image from "next/image"
import { useState, useMemo } from "react"
import { Plus, Star } from "lucide-react"
import { ArticleMeta, getAllArticles, getAllCategories, getAllTags, getFeaturedArticles } from "@/lib/articles"

const translations = {
  pt: {
    title: "Artigos Técnicos",
    subtitle: "Explorando Segurança, SRE e Desenvolvimento",
    backHome: "Voltar ao Terminal",
    readMore: "Ler Artigo",
    tags: "Tags",
    publishedOn: "Publicado em",
    addArticle: "Adicionar Artigo",
    featured: "Destaque",
    noResults: "Nenhum artigo encontrado",
    noResultsDesc: "Tente ajustar os filtros ou termo de busca",
    otherArticles: "Outros Artigos",
  },
  en: {
    title: "Technical Articles",
    subtitle: "Exploring Security, SRE and Development",
    backHome: "Back to Terminal",
    readMore: "Read Article",
    tags: "Tags",
    publishedOn: "Published on",
    addArticle: "Add Article",
    featured: "Featured",
    noResults: "No articles found",
    noResultsDesc: "Try adjusting your filters or search term",
    otherArticles: "Other Articles",
  },
}

export default function ArticlesPage() {
  const { language } = useLanguage()
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [selectedTag, setSelectedTag] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState("")

  const articles = useMemo(() => getAllArticles(language), [language])
  const t = translations[language]

  // Extrair categorias e tags dos artigos
  const categories = useMemo(() => {
    return getAllCategories(articles)
  }, [articles])

  const tags = useMemo(() => {
    return getAllTags(articles)
  }, [articles])

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const matchesCategory = !selectedCategory || article.category === selectedCategory
      const matchesTag = !selectedTag || article.tags.includes(selectedTag)
      const matchesSearch =
        !searchTerm ||
        article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        article.subtitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
        article.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()))

      return matchesCategory && matchesTag && matchesSearch
    })
  }, [articles, selectedCategory, selectedTag, searchTerm])

  const featuredArticles = useMemo(() => {
    return getFeaturedArticles(filteredArticles)
  }, [filteredArticles])

  const regularArticles = useMemo(() => {
    return filteredArticles.filter((article) => !article.featured)
  }, [filteredArticles])

  return (
    <div className="min-h-screen p-4">
      <LanguageToggle />

      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold text-primary neon-glow">{t.title}</h1>
          <p className="text-xl text-accent">{t.subtitle}</p>

          <div className="flex items-center justify-center gap-4">
            <Link href="/">
              <Button variant="outline" className="font-mono bg-transparent">
                {"< " + t.backHome}
              </Button>
            </Link>

            <Link href="/articles/new">
              <Button className="font-mono">
                <Plus className="w-4 h-4 mr-2" />
                {t.addArticle}
              </Button>
            </Link>
          </div>
        </div>

        {/* Terminal Window with Articles List */}
        <TerminalWindow title="ARTICLES.DB" className="w-full">
          <div className="space-y-2 mb-6">
            <div className="text-green-400">
              <span className="text-muted-foreground">kai@retro-system:~$ </span>
              <span>ls -la articles/ | grep -E "(featured|{selectedCategory || "all"})"</span>
            </div>
            <div className="text-muted-foreground">
              total {filteredArticles.length} articles found
              {featuredArticles.length > 0 && ` (${featuredArticles.length} featured)`}
            </div>
          </div>

          <ArticlesFilter
            categories={categories}
            tags={tags}
            onCategoryChange={setSelectedCategory}
            onTagChange={setSelectedTag}
            onSearchChange={setSearchTerm}
            selectedCategory={selectedCategory}
            selectedTag={selectedTag}
            searchTerm={searchTerm}
            language={language}
          />

          {filteredArticles.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-muted-foreground text-lg mb-2">{t.noResults}</div>
              <div className="text-sm text-muted-foreground">{t.noResultsDesc}</div>
            </div>
          ) : (
            <div className="space-y-8">
              {/* Featured Articles */}
              {featuredArticles.length > 0 && (
                <div>
                  <h3 className="text-xl font-bold text-accent mb-4 flex items-center">
                    <Star className="w-5 h-5 mr-2 text-yellow-500" />
                    {t.featured}
                  </h3>
                  <div className="grid gap-6 md:grid-cols-2 auto-rows-fr">
                    {featuredArticles.map((article) => (
                      <ArticleCard key={article.id} article={article} t={t} featured />
                    ))}
                  </div>
                </div>
              )}

              {/* Regular Articles */}
              {regularArticles.length > 0 && (
                <div>
                  {featuredArticles.length > 0 && (
                    <h3 className="text-xl font-bold text-accent mb-4">{t.otherArticles}</h3>
                  )}
                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr">
                    {regularArticles.map((article) => (
                      <ArticleCard key={article.id} article={article} t={t} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </TerminalWindow>
      </div>
    </div>
  )
}

function ArticleCard({
  article,
  t,
  featured = false,
}: {
  article: ArticleMeta
  t: any
  featured?: boolean
}) {
  return (
    <Card
      className={`article-card terminal-border bg-card hover:bg-muted/50 transition-all duration-300 relative overflow-hidden flex flex-col h-full ${featured ? "ring-2 ring-yellow-500/50" : ""}`}
    >
      <div className="hover-line absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent to-secondary transform scale-x-0 transition-transform duration-300 origin-left"></div>

      {featured && (
        <div className="absolute top-2 right-2 z-10">
          <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
        </div>
      )}

      <div className="relative w-full h-48 overflow-hidden">
        <Image
          src={article.image || "/placeholder.svg"}
          alt={article.title}
          fill
          className="object-cover transition-transform duration-300 hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        <div className="absolute bottom-2 left-2">
          <span className="text-xs bg-primary/80 text-primary-foreground px-2 py-1 rounded">{article.category}</span>
        </div>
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
              <span key={tag} className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded border border-border">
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
  )
}