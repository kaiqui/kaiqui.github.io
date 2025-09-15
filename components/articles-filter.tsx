"use client"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search, Filter, X } from "lucide-react"
import { useState } from "react"

interface ArticlesFilterProps {
  categories: string[]
  tags: string[]
  onCategoryChange: (category: string | null) => void
  onTagChange: (tag: string | null) => void
  onSearchChange: (search: string) => void
  selectedCategory: string | null
  selectedTag: string | null
  searchTerm: string
  language: "pt" | "en"
}

const translations = {
  pt: {
    search: "Buscar artigos...",
    allCategories: "Todas Categorias",
    allTags: "Todas Tags",
    clearFilters: "Limpar Filtros",
    filters: "Filtros",
  },
  en: {
    search: "Search articles...",
    allCategories: "All Categories",
    allTags: "All Tags",
    clearFilters: "Clear Filters",
    filters: "Filters",
  },
}

export function ArticlesFilter({
  categories,
  tags,
  onCategoryChange,
  onTagChange,
  onSearchChange,
  selectedCategory,
  selectedTag,
  searchTerm,
  language,
}: ArticlesFilterProps) {
  const [showFilters, setShowFilters] = useState(false)
  const t = translations[language]

  const hasActiveFilters = selectedCategory || selectedTag || searchTerm

  const clearAllFilters = () => {
    onCategoryChange(null)
    onTagChange(null)
    onSearchChange("")
  }

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
        <Input
          placeholder={t.search}
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10 bg-background/50 border-border"
        />
      </div>

      {/* Filter Toggle */}
      <div className="flex items-center justify-between">
        <Button variant="outline" size="sm" onClick={() => setShowFilters(!showFilters)} className="font-mono">
          <Filter className="w-4 h-4 mr-2" />
          {t.filters}
        </Button>

        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearAllFilters}
            className="text-muted-foreground hover:text-foreground"
          >
            <X className="w-4 h-4 mr-2" />
            {t.clearFilters}
          </Button>
        )}
      </div>

      {/* Filters */}
      {showFilters && (
        <div className="space-y-4 p-4 bg-muted/20 rounded-lg border border-border">
          {/* Categories */}
          <div>
            <h4 className="text-sm font-medium mb-2 text-accent">Categorias</h4>
            <div className="flex flex-wrap gap-2">
              <Badge
                variant={selectedCategory === null ? "default" : "outline"}
                className="cursor-pointer hover:bg-primary/20"
                onClick={() => onCategoryChange(null)}
              >
                {t.allCategories}
              </Badge>
              {categories.map((category) => (
                <Badge
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  className="cursor-pointer hover:bg-primary/20"
                  onClick={() => onCategoryChange(category)}
                >
                  {category}
                </Badge>
              ))}
            </div>
          </div>

          {/* Tags */}
          <div>
            <h4 className="text-sm font-medium mb-2 text-accent">Tags</h4>
            <div className="flex flex-wrap gap-2">
              <Badge
                variant={selectedTag === null ? "default" : "outline"}
                className="cursor-pointer hover:bg-primary/20"
                onClick={() => onTagChange(null)}
              >
                {t.allTags}
              </Badge>
              {tags.map((tag) => (
                <Badge
                  key={tag}
                  variant={selectedTag === tag ? "default" : "outline"}
                  className="cursor-pointer hover:bg-primary/20"
                  onClick={() => onTagChange(tag)}
                >
                  #{tag}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
