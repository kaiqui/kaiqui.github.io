export interface Article {
  id: string
  title: string
  subtitle: string
  excerpt: string
  content?: string
  tags: string[]
  category: string
  publishedDate: string
  readTime: string
  image: string
  author: string
  featured?: boolean
}

export interface ArticleTranslations {
  pt: Article[]
  en: Article[]
}

export const articlesData: ArticleTranslations = {
  pt: [
    {
      id: "kubernetes-security",
      title: "Segurança em Kubernetes: Melhores Práticas",
      subtitle: "Como implementar segurança robusta em clusters Kubernetes",
      excerpt:
        "Explore as principais estratégias de segurança para ambientes Kubernetes, incluindo RBAC, Network Policies e Pod Security Standards.",
      tags: ["Kubernetes", "Segurança", "DevOps"],
      category: "Segurança",
      publishedDate: "2024-01-15",
      readTime: "8 min",
      image: "/kubernetes-security-dashboard.jpg",
      author: "Kai Lima",
      featured: true,
    },
    {
      id: "sre-monitoring",
      title: "Monitoramento SRE: Observabilidade Completa",
      subtitle: "Implementando observabilidade em sistemas distribuídos",
      excerpt:
        "Descubra como implementar monitoramento eficaz usando Prometheus, Grafana e OpenTelemetry para sistemas de alta disponibilidade.",
      tags: ["SRE", "Monitoramento", "Observabilidade"],
      category: "SRE",
      publishedDate: "2024-01-10",
      readTime: "12 min",
      image: "/monitoring-dashboard-grafana-prometheus.jpg",
      author: "Kai Lima",
      featured: true,
    },
    {
      id: "zero-trust-architecture",
      title: "Arquitetura Zero Trust: Implementação Prática",
      subtitle: "Construindo sistemas seguros por design",
      excerpt:
        "Aprenda a implementar uma arquitetura Zero Trust completa, desde a autenticação até a autorização granular de recursos.",
      tags: ["Segurança", "Zero Trust", "Arquitetura"],
      category: "Segurança",
      publishedDate: "2024-01-05",
      readTime: "15 min",
      image: "/zero-trust-architecture.png",
      author: "Kai Lima",
    },
    {
      id: "golang-performance",
      title: "Otimização de Performance em Go",
      subtitle: "Técnicas avançadas para aplicações de alta performance",
      excerpt:
        "Descubra técnicas de profiling, otimização de memória e concorrência para maximizar a performance de aplicações Go.",
      tags: ["Go", "Performance", "Otimização"],
      category: "Desenvolvimento",
      publishedDate: "2024-01-20",
      readTime: "10 min",
      image: "/golang-performance-optimization.jpg",
      author: "Kai Lima",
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
      category: "Security",
      publishedDate: "2024-01-15",
      readTime: "8 min",
      image: "/kubernetes-security-dashboard.jpg",
      author: "Kai Lima",
      featured: true,
    },
    {
      id: "sre-monitoring",
      title: "SRE Monitoring: Complete Observability",
      subtitle: "Implementing observability in distributed systems",
      excerpt:
        "Discover how to implement effective monitoring using Prometheus, Grafana, and OpenTelemetry for high-availability systems.",
      tags: ["SRE", "Monitoring", "Observability"],
      category: "SRE",
      publishedDate: "2024-01-10",
      readTime: "12 min",
      image: "/monitoring-dashboard-grafana-prometheus.jpg",
      author: "Kai Lima",
      featured: true,
    },
    {
      id: "zero-trust-architecture",
      title: "Zero Trust Architecture: Practical Implementation",
      subtitle: "Building secure systems by design",
      excerpt:
        "Learn to implement a complete Zero Trust architecture, from authentication to granular resource authorization.",
      tags: ["Security", "Zero Trust", "Architecture"],
      category: "Security",
      publishedDate: "2024-01-05",
      readTime: "15 min",
      image: "/zero-trust-architecture.png",
      author: "Kai Lima",
    },
    {
      id: "golang-performance",
      title: "Go Performance Optimization",
      subtitle: "Advanced techniques for high-performance applications",
      excerpt:
        "Discover profiling techniques, memory optimization, and concurrency patterns to maximize Go application performance.",
      tags: ["Go", "Performance", "Optimization"],
      category: "Development",
      publishedDate: "2024-01-20",
      readTime: "10 min",
      image: "/golang-performance-optimization.jpg",
      author: "Kai Lima",
    },
  ],
}

export const getArticlesByCategory = (language: "pt" | "en", category?: string) => {
  const articles = articlesData[language]
  if (!category) return articles
  return articles.filter((article) => article.category === category)
}

export const getFeaturedArticles = (language: "pt" | "en") => {
  return articlesData[language].filter((article) => article.featured)
}

export const getArticleById = (language: "pt" | "en", id: string) => {
  return articlesData[language].find((article) => article.id === id)
}

export const getAllCategories = (language: "pt" | "en") => {
  const articles = articlesData[language]
  return [...new Set(articles.map((article) => article.category))]
}

export const getAllTags = (language: "pt" | "en") => {
  const articles = articlesData[language]
  const allTags = articles.flatMap((article) => article.tags)
  return [...new Set(allTags)]
}
