"use client"
import { Button } from "@/components/ui/button"
import type React from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { TerminalWindow } from "@/components/terminal-window"
import { LanguageToggle } from "@/components/language-toggle"
import { useLanguage } from "@/lib/language-context"
import { getAllCategories, getAllTags } from "@/lib/articles-data"
import Link from "next/link"
import { useState } from "react"
import { ArrowLeft, Save, Eye } from "lucide-react"

const translations = {
  pt: {
    title: "Novo Artigo",
    subtitle: "Criar um novo artigo técnico",
    backToArticles: "Voltar aos Artigos",
    preview: "Visualizar",
    save: "Salvar Artigo",
    articleTitle: "Título do Artigo",
    articleSubtitle: "Subtítulo",
    excerpt: "Resumo",
    content: "Conteúdo",
    category: "Categoria",
    tags: "Tags (separadas por vírgula)",
    image: "URL da Imagem",
    readTime: "Tempo de Leitura",
    author: "Autor",
    featured: "Artigo em Destaque",
    required: "Campo obrigatório",
  },
  en: {
    title: "New Article",
    subtitle: "Create a new technical article",
    backToArticles: "Back to Articles",
    preview: "Preview",
    save: "Save Article",
    articleTitle: "Article Title",
    articleSubtitle: "Subtitle",
    excerpt: "Excerpt",
    content: "Content",
    category: "Category",
    tags: "Tags (comma separated)",
    image: "Image URL",
    readTime: "Read Time",
    author: "Author",
    featured: "Featured Article",
    required: "Required field",
  },
}

export default function NewArticlePage() {
  const { language } = useLanguage()
  const [formData, setFormData] = useState({
    title: "",
    subtitle: "",
    excerpt: "",
    content: "",
    category: "",
    tags: "",
    image: "",
    readTime: "",
    author: "Kai Lima",
    featured: false,
  })

  const t = translations[language]
  const categories = getAllCategories(language)
  const existingTags = getAllTags(language)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would typically save to a database or file system
    console.log("Article data:", formData)
    alert("Article saved! (This is a demo - implement actual saving logic)")
  }

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div className="min-h-screen p-4">
      <LanguageToggle currentLanguage={language} />

      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold text-primary neon-glow">{t.title}</h1>
          <p className="text-xl text-accent">{t.subtitle}</p>

          <div className="flex items-center justify-center gap-4">
            <Link href="/articles">
              <Button variant="outline" className="font-mono bg-transparent">
                <ArrowLeft className="w-4 h-4 mr-2" />
                {t.backToArticles}
              </Button>
            </Link>
          </div>
        </div>

        {/* Form */}
        <TerminalWindow title="NEW_ARTICLE.EDITOR" className="w-full">
          <div className="space-y-2 mb-6">
            <div className="text-green-400">
              <span className="text-muted-foreground">kai@retro-system:~$ </span>
              <span>nano articles/new-article.md</span>
            </div>
            <div className="text-muted-foreground">creating new article...</div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              {/* Title */}
              <div className="space-y-2">
                <Label htmlFor="title" className="text-accent">
                  {t.articleTitle} <span className="text-red-400">*</span>
                </Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => handleInputChange("title", e.target.value)}
                  className="bg-background/50 border-border"
                  required
                />
              </div>

              {/* Category */}
              <div className="space-y-2">
                <Label htmlFor="category" className="text-accent">
                  {t.category} <span className="text-red-400">*</span>
                </Label>
                <Select value={formData.category} onValueChange={(value) => handleInputChange("category", value)}>
                  <SelectTrigger className="bg-background/50 border-border">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Subtitle */}
            <div className="space-y-2">
              <Label htmlFor="subtitle" className="text-accent">
                {t.articleSubtitle}
              </Label>
              <Input
                id="subtitle"
                value={formData.subtitle}
                onChange={(e) => handleInputChange("subtitle", e.target.value)}
                className="bg-background/50 border-border"
              />
            </div>

            {/* Excerpt */}
            <div className="space-y-2">
              <Label htmlFor="excerpt" className="text-accent">
                {t.excerpt} <span className="text-red-400">*</span>
              </Label>
              <Textarea
                id="excerpt"
                value={formData.excerpt}
                onChange={(e) => handleInputChange("excerpt", e.target.value)}
                className="bg-background/50 border-border min-h-[100px]"
                required
              />
            </div>

            {/* Content */}
            <div className="space-y-2">
              <Label htmlFor="content" className="text-accent">
                {t.content}
              </Label>
              <Textarea
                id="content"
                value={formData.content}
                onChange={(e) => handleInputChange("content", e.target.value)}
                className="bg-background/50 border-border min-h-[300px] font-mono"
                placeholder="# Article Content\n\nWrite your article content here using Markdown..."
              />
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {/* Tags */}
              <div className="space-y-2">
                <Label htmlFor="tags" className="text-accent">
                  {t.tags}
                </Label>
                <Input
                  id="tags"
                  value={formData.tags}
                  onChange={(e) => handleInputChange("tags", e.target.value)}
                  className="bg-background/50 border-border"
                  placeholder="React, TypeScript, Security"
                />
                <div className="text-xs text-muted-foreground">Existing tags: {existingTags.join(", ")}</div>
              </div>

              {/* Read Time */}
              <div className="space-y-2">
                <Label htmlFor="readTime" className="text-accent">
                  {t.readTime}
                </Label>
                <Input
                  id="readTime"
                  value={formData.readTime}
                  onChange={(e) => handleInputChange("readTime", e.target.value)}
                  className="bg-background/50 border-border"
                  placeholder="5 min"
                />
              </div>
            </div>

            {/* Image URL */}
            <div className="space-y-2">
              <Label htmlFor="image" className="text-accent">
                {t.image}
              </Label>
              <Input
                id="image"
                value={formData.image}
                onChange={(e) => handleInputChange("image", e.target.value)}
                className="bg-background/50 border-border"
                placeholder="/images/article-cover.jpg"
              />
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between pt-6 border-t border-border">
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="featured"
                  checked={formData.featured}
                  onChange={(e) => handleInputChange("featured", e.target.checked)}
                  className="rounded border-border"
                />
                <Label htmlFor="featured" className="text-sm text-muted-foreground">
                  {t.featured}
                </Label>
              </div>

              <div className="flex gap-4">
                <Button type="button" variant="outline" className="font-mono bg-transparent">
                  <Eye className="w-4 h-4 mr-2" />
                  {t.preview}
                </Button>
                <Button type="submit" className="font-mono">
                  <Save className="w-4 h-4 mr-2" />
                  {t.save}
                </Button>
              </div>
            </div>
          </form>
        </TerminalWindow>
      </div>
    </div>
  )
}
