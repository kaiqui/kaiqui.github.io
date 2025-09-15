"use client"
import { Button } from "@/components/ui/button"
import { TerminalWindow } from "@/components/terminal-window"
import { LanguageToggle } from "@/components/language-toggle"
import { useLanguage } from "@/lib/language-context"
import Link from "next/link"

const translations = {
  pt: {
    title: "Resumo Profissional",
    subtitle: "Engenheiro Sênior em Segurança, SRE e Software",
    backHome: "Voltar ao Terminal",
    downloadPdf: "Download PDF",
    contact: "Contato",
    experience: "Experiência",
    skills: "Habilidades",
    education: "Educação",
    certifications: "Certificações",
    projects: "Projetos",
    languages: "Idiomas",
    summary: "Resumo",
  },
  en: {
    title: "Professional Resume",
    subtitle: "Senior Engineer in Security, SRE and Software",
    backHome: "Back to Terminal",
    downloadPdf: "Download PDF",
    contact: "Contact",
    experience: "Experience",
    skills: "Skills",
    education: "Education",
    certifications: "Certifications",
    projects: "Projects",
    languages: "Languages",
    summary: "Summary",
  },
}

const resumeData = {
  pt: {
    summary:
      "Engenheiro sênior especializado em segurança cibernética, SRE e desenvolvimento de software com mais de 8 anos de experiência. Expertise em arquiteturas distribuídas, implementação de práticas DevSecOps e construção de sistemas resilientes e seguros.",
    contact: {
      email: "kai@example.com",
      location: "São Paulo, Brasil",
      github: "github.com/kai",
      linkedin: "linkedin.com/in/kai",
    },
    experience: [
      {
        title: "Engenheiro Sênior de Segurança",
        company: "TechCorp",
        period: "2022 - Presente",
        description:
          "Liderança em implementação de arquiteturas Zero Trust, desenvolvimento de políticas de segurança e automação de processos de compliance.",
        achievements: [
          "Reduziu incidentes de segurança em 85%",
          "Implementou pipeline DevSecOps completo",
          "Liderou equipe de 5 engenheiros",
        ],
      },
      {
        title: "SRE Sênior",
        company: "CloudSystems",
        period: "2020 - 2022",
        description: "Responsável por observabilidade, automação e confiabilidade de sistemas distribuídos em escala.",
        achievements: [
          "Alcançou 99.99% de uptime",
          "Implementou monitoramento com Prometheus/Grafana",
          "Automatizou deploys com GitOps",
        ],
      },
      {
        title: "Desenvolvedor Full Stack",
        company: "StartupTech",
        period: "2018 - 2020",
        description: "Desenvolvimento de aplicações web escaláveis usando tecnologias modernas e práticas ágeis.",
        achievements: [
          "Desenvolveu 15+ aplicações web",
          "Implementou arquitetura de microserviços",
          "Mentoria de desenvolvedores júnior",
        ],
      },
    ],
    skills: {
      security: ["Zero Trust", "SIEM", "Penetration Testing", "Compliance", "IAM"],
      sre: ["Kubernetes", "Prometheus", "Grafana", "Terraform", "GitOps"],
      development: ["Python", "Go", "TypeScript", "React", "Node.js"],
      cloud: ["AWS", "GCP", "Azure", "Docker", "Helm"],
    },
    education: [
      {
        degree: "Mestrado em Segurança da Informação",
        institution: "Universidade de São Paulo",
        year: "2018",
      },
      {
        degree: "Bacharelado em Ciência da Computação",
        institution: "UNICAMP",
        year: "2016",
      },
    ],
    certifications: [
      "CISSP - Certified Information Systems Security Professional",
      "CKA - Certified Kubernetes Administrator",
      "AWS Solutions Architect Professional",
      "OSCP - Offensive Security Certified Professional",
    ],
    projects: [
      {
        name: "SecureCloud Platform",
        description: "Plataforma de segurança em nuvem com detecção automática de ameaças",
        tech: ["Python", "Kubernetes", "ML"],
      },
      {
        name: "ObservabilityStack",
        description: "Stack completo de observabilidade para microserviços",
        tech: ["Prometheus", "Grafana", "Jaeger"],
      },
    ],
    languages: [
      { name: "Português", level: "Nativo" },
      { name: "Inglês", level: "Fluente" },
      { name: "Espanhol", level: "Intermediário" },
    ],
  },
  en: {
    summary:
      "Senior engineer specialized in cybersecurity, SRE, and software development with over 8 years of experience. Expertise in distributed architectures, DevSecOps practices implementation, and building resilient and secure systems.",
    contact: {
      email: "kai@example.com",
      location: "São Paulo, Brazil",
      github: "github.com/kai",
      linkedin: "linkedin.com/in/kai",
    },
    experience: [
      {
        title: "Senior Security Engineer",
        company: "TechCorp",
        period: "2022 - Present",
        description:
          "Leading Zero Trust architecture implementation, security policy development, and compliance process automation.",
        achievements: [
          "Reduced security incidents by 85%",
          "Implemented complete DevSecOps pipeline",
          "Led team of 5 engineers",
        ],
      },
      {
        title: "Senior SRE",
        company: "CloudSystems",
        period: "2020 - 2022",
        description: "Responsible for observability, automation, and reliability of distributed systems at scale.",
        achievements: [
          "Achieved 99.99% uptime",
          "Implemented monitoring with Prometheus/Grafana",
          "Automated deployments with GitOps",
        ],
      },
      {
        title: "Full Stack Developer",
        company: "StartupTech",
        period: "2018 - 2020",
        description: "Development of scalable web applications using modern technologies and agile practices.",
        achievements: [
          "Developed 15+ web applications",
          "Implemented microservices architecture",
          "Mentored junior developers",
        ],
      },
    ],
    skills: {
      security: ["Zero Trust", "SIEM", "Penetration Testing", "Compliance", "IAM"],
      sre: ["Kubernetes", "Prometheus", "Grafana", "Terraform", "GitOps"],
      development: ["Python", "Go", "TypeScript", "React", "Node.js"],
      cloud: ["AWS", "GCP", "Azure", "Docker", "Helm"],
    },
    education: [
      {
        degree: "Master's in Information Security",
        institution: "University of São Paulo",
        year: "2018",
      },
      {
        degree: "Bachelor's in Computer Science",
        institution: "UNICAMP",
        year: "2016",
      },
    ],
    certifications: [
      "CISSP - Certified Information Systems Security Professional",
      "CKA - Certified Kubernetes Administrator",
      "AWS Solutions Architect Professional",
      "OSCP - Offensive Security Certified Professional",
    ],
    projects: [
      {
        name: "SecureCloud Platform",
        description: "Cloud security platform with automatic threat detection",
        tech: ["Python", "Kubernetes", "ML"],
      },
      {
        name: "ObservabilityStack",
        description: "Complete observability stack for microservices",
        tech: ["Prometheus", "Grafana", "Jaeger"],
      },
    ],
    languages: [
      { name: "Portuguese", level: "Native" },
      { name: "English", level: "Fluent" },
      { name: "Spanish", level: "Intermediate" },
    ],
  },
}

export default function ResumePage() {
  const { language } = useLanguage()

  const t = translations[language]
  const resume = resumeData[language]

  const handleDownloadPDF = () => {
    const pdfPath = language === "pt" ? "/resume-kai-pt.pdf" : "/resume-kai-en.pdf"
    const link = document.createElement("a")
    link.href = pdfPath
    link.download = `resume-kai-${language}.pdf`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="min-h-screen p-4">
      <LanguageToggle currentLanguage={language} />

      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold text-primary neon-glow">KAI</h1>
          <p className="text-xl text-accent">{t.subtitle}</p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/">
              <Button variant="outline" className="font-mono bg-transparent">
                {"< " + t.backHome}
              </Button>
            </Link>
            <Button onClick={handleDownloadPDF} className="font-mono bg-secondary hover:bg-secondary/80">
              {"> " + t.downloadPdf}
            </Button>
          </div>
        </div>

        {/* Resume Content */}
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Left Column */}
          <div className="lg:col-span-1 space-y-6">
            {/* Contact */}
            <TerminalWindow title="CONTACT.INFO">
              <div className="space-y-3">
                <div className="text-green-400">
                  <span className="text-muted-foreground">kai@system:~$ </span>
                  <span>whoami</span>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <span className="text-accent">@</span>
                    <span>{resume.contact.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-accent">📍</span>
                    <span>{resume.contact.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-accent">🔗</span>
                    <span>{resume.contact.github}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-accent">💼</span>
                    <span>{resume.contact.linkedin}</span>
                  </div>
                </div>
              </div>
            </TerminalWindow>

            {/* Skills */}
            <TerminalWindow title="SKILLS.DB">
              <div className="space-y-4">
                <div className="text-green-400">
                  <span className="text-muted-foreground">kai@system:~$ </span>
                  <span>cat skills.json</span>
                </div>

                {Object.entries(resume.skills).map(([category, skills]) => (
                  <div key={category} className="space-y-2">
                    <h4 className="text-primary font-bold uppercase text-sm">{category}:</h4>
                    <div className="flex flex-wrap gap-1">
                      {skills.map((skill) => (
                        <span
                          key={skill}
                          className="text-xs bg-accent/20 text-accent px-2 py-1 rounded border border-accent/30"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </TerminalWindow>

            {/* Languages */}
            <TerminalWindow title="LANGUAGES.CFG">
              <div className="space-y-3">
                <div className="text-green-400">
                  <span className="text-muted-foreground">kai@system:~$ </span>
                  <span>locale -a</span>
                </div>
                {resume.languages.map((lang) => (
                  <div key={lang.name} className="flex justify-between items-center">
                    <span className="text-foreground">{lang.name}</span>
                    <span className="text-accent text-sm">{lang.level}</span>
                  </div>
                ))}
              </div>
            </TerminalWindow>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Summary */}
            <TerminalWindow title="SUMMARY.TXT">
              <div className="space-y-3">
                <div className="text-green-400">
                  <span className="text-muted-foreground">kai@system:~$ </span>
                  <span>cat summary.txt</span>
                </div>
                <p className="text-foreground leading-relaxed">{resume.summary}</p>
              </div>
            </TerminalWindow>

            {/* Experience */}
            <TerminalWindow title="EXPERIENCE.LOG">
              <div className="space-y-6">
                <div className="text-green-400">
                  <span className="text-muted-foreground">kai@system:~$ </span>
                  <span>tail -f experience.log</span>
                </div>

                {resume.experience.map((exp, index) => (
                  <div key={index} className="border-l-2 border-primary pl-4 space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                      <h3 className="text-accent font-bold">{exp.title}</h3>
                      <span className="text-secondary text-sm">{exp.period}</span>
                    </div>
                    <p className="text-primary font-semibold">{exp.company}</p>
                    <p className="text-foreground text-sm leading-relaxed">{exp.description}</p>
                    <ul className="space-y-1">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="text-accent mt-1">▸</span>
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </TerminalWindow>

            {/* Education & Certifications */}
            <div className="grid gap-6 md:grid-cols-2">
              <TerminalWindow title="EDUCATION.DB">
                <div className="space-y-4">
                  <div className="text-green-400">
                    <span className="text-muted-foreground">kai@system:~$ </span>
                    <span>select * from education;</span>
                  </div>

                  {resume.education.map((edu, index) => (
                    <div key={index} className="space-y-1">
                      <h4 className="text-accent font-semibold text-sm">{edu.degree}</h4>
                      <p className="text-foreground text-sm">{edu.institution}</p>
                      <p className="text-secondary text-xs">{edu.year}</p>
                    </div>
                  ))}
                </div>
              </TerminalWindow>

              <TerminalWindow title="CERTS.LIST">
                <div className="space-y-4">
                  <div className="text-green-400">
                    <span className="text-muted-foreground">kai@system:~$ </span>
                    <span>ls -la certs/</span>
                  </div>

                  {resume.certifications.map((cert, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <span className="text-accent mt-1">🏆</span>
                      <span className="text-foreground text-sm">{cert}</span>
                    </div>
                  ))}
                </div>
              </TerminalWindow>
            </div>

            {/* Projects */}
            <TerminalWindow title="PROJECTS.GIT">
              <div className="space-y-4">
                <div className="text-green-400">
                  <span className="text-muted-foreground">kai@system:~$ </span>
                  <span>git log --oneline</span>
                </div>

                {resume.projects.map((project, index) => (
                  <div key={index} className="space-y-2">
                    <h4 className="text-primary font-bold">{project.name}</h4>
                    <p className="text-foreground text-sm">{project.description}</p>
                    <div className="flex flex-wrap gap-1">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs bg-secondary/20 text-secondary px-2 py-1 rounded border border-secondary/30"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </TerminalWindow>
          </div>
        </div>
      </div>
    </div>
  )
}
