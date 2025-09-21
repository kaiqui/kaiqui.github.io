// lib/articles-config.ts
export const articlesConfig = {
  articles: [
    {
      id: "tirando-da-era-da-pedra-langchain-vector-store",
      title: {
        pt: "Tirando sua empresa da Era da Pedra: LangChain e Vector Store",
        en: "Taking Your Company Out of the Stone Age: LangChain and Vector Store"
      },
      subtitle: {
        pt: "Como usar LangChain e armazenamento vetorial para aplicações modernas",
        en: "How to use LangChain and vector storage for modern applications"
      },
      excerpt: {
        pt: "Uma introdução ao LangChain e vector stores, e como podem modernizar sistemas legados.",
        en: "An introduction to LangChain and vector stores, and how they can modernize legacy systems."
      },
      tags: ["LangChain", "AI", "Vector Store", "Modernização"],
      category: "AI / Desenvolvimento",
      publishedDate: "2023-12-XX",   // data estimada — ajustar para a data real
      readTime: "7 min",             // estimativa — ajustar se souber
      image: "https://miro.medium.com/v2/resize:fit:720/format:webp/1*wo712p2APm3uOzp1FM6iHw.png",
      author: "Kai Lima",
      featured: false
    },
    {
      id: "enriquecimento-de-spans-datadog-observabilidade",
      title: {
        pt: "Enriquecimento de Spans no Datadog: Elevando sua Observabilidade a um Novo Patamar",
        en: "Span Enrichment in Datadog: Taking Your Observability to a New Level"
      },
      subtitle: {
        pt: "Como enriquecer spans para melhorar o rastreamento de transações e visibilidade",
        en: "How to enrich spans to improve transaction tracing and visibility"
      },
      excerpt: {
        pt: "Uso de spans enriquecidos no Datadog para diagnosticar problemas mais rapidamente e contexto mais profundo nos tracebacks.",
        en: "Using enriched spans in Datadog to diagnose issues faster and gain deeper context in tracebacks."
      },
      tags: ["Observability", "Datadog", "Tracing", "Performance"],
      category: "Observabilidade",
      publishedDate: "2023-11-XX",
      readTime: "6 min",
      image: "https://miro.medium.com/v2/resize:fit:720/format:webp/1*v3txxfWA2icGA_W-4XjL1w.png",
      author: "Kai Lima",
      featured: true
    },
    {
      id: "seguranca-nivel-chuck-norris-github-action",
      title: {
        pt: "Segurança Nível Chuck Norris: A GitHub Action que não brinca em serviço",
        en: "Chuck Norris-Level Security: The GitHub Action That Means Business"
      },
      subtitle: {
        pt: "Como automatizar segurança com GitHub Actions de forma rigorosa",
        en: "How to automate security rigorously with GitHub Actions"
      },
      excerpt: {
        pt: "Uso de GitHub Actions para fortalecer pipelines de segurança, incluindo checagens automatizadas e políticas de compliance.",
        en: "Using GitHub Actions to strengthen security pipelines, including automated checks and compliance policies."
      },
      tags: ["GitHub Actions", "Security Automation", "CI/CD", "Compliance"],
      category: "Security",
      publishedDate: "2023-10-XX",
      readTime: "5 min",
      image: "https://miro.medium.com/v2/resize:fit:720/format:webp/1*768luHqQxrzW7CcTaxWbrQ.png",
      author: "Kai Lima",
      featured: false
    },
    {
      id: "reduzir-custos-de-infraestrutura-deep-learning",
      title: {
        pt: "Como reduzir custos de infraestrutura com Deep Learning",
        en: "How to Reduce Infrastructure Costs with Deep Learning"
      },
      subtitle: {
        pt: "Estratégias para otimização de recursos em modelos de DL",
        en: "Strategies to optimize resources in DL models"
      },
      excerpt: {
        pt: "Dicas para reduzir gastos em GPU, armazenamento e provisionamento automático em projetos de deep learning.",
        en: "Tips to lower spending on GPU, storage, and autoscaling in deep learning projects."
      },
      tags: ["Deep Learning", "Infraestrutura", "Custos", "Cloud"],
      category: "AI / Infraestrutura",
      publishedDate: "2023-09-XX",
      readTime: "7 min",
      image: "https://miro.medium.com/v2/resize:fit:720/format:webp/1*-ZtzBuSgCaFyC8AJEIjlbA.png",
      author: "Kai Lima",
      featured: false
    },
    {
      id: "integrando-deep-learning-ao-monitoramento-de-ti",
      title: {
        pt: "Integrando Deep Learning ao Monitoramento de uma Infraestrutura de TI",
        en: "Integrating Deep Learning into Monitoring IT Infrastructure"
      },
      subtitle: {
        pt: "Como aplicar modelos de DL para detecção proativa de problemas em sistemas",
        en: "How to apply DL models for proactive problem detection in systems"
      },
      excerpt: {
        pt: "Exploração de como aprendizado profundo pode melhorar alertas, anomalias e visibilidade em infraestruturas de TI.",
        en: "Exploring how deep learning can improve alerts, anomalies, and visibility in IT infrastructures."
      },
      tags: ["Deep Learning", "Monitoring", "AI", "Infraestrutura"],
      category: "Observabilidade / AI",
      publishedDate: "2023-08-XX",
      readTime: "6 min",
      image: "https://miro.medium.com/v2/resize:fit:720/format:webp/1*6Vh7O98LRXt6SVqIbimVVg.jpeg",
      author: "Kai Lima",
      featured: false
    },
    {
    id: "devsecops-iac-automation",
    title: {
        pt: "DevSecOps: Automação de análise de segurança em IaC",
        en: "DevSecOps: Automating Security Analysis in IaC"
    },
    subtitle: {
        pt: "Como automatizar verificações de segurança em ambientes de infraestrutura como código",
        en: "How to automate security checks in infrastructure-as-code environments"
    },
    excerpt: {
        pt: "Visão geral sobre a importância de automatizar a análise de segurança em IaC, com exemplos de OPA (Rego) e Checkov para validação de políticas e detecção de vulnerabilidades em Terraform.",
        en: "Overview of why automating security analysis in IaC is important, with examples using OPA (Rego) and Checkov to validate policies and detect vulnerabilities in Terraform."
    },
    tags: ["DevOps", "AWS", "Security", "Cloud Computing", "Python"],
    category: "Security",
    publishedDate: "2023-06-18",
    readTime: "6 min",
    image: "https://miro.medium.com/v2/resize:fit:720/format:webp/1*txBrBVBLXqfLFA8ZF8aRkw.png",
    author: "Kaique Lima",
    featured: false
    }

    // Adicione outros artigos aqui...
  ]
} as const;