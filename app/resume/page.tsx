/* @ts-nocheck */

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
      "Engenheiro SRE e AppSec com sólido background em segurança da informação, DevSecOps e engenharia de confiabilidade. Experiência em automação, IaC, observabilidade e construção de ambientes escaláveis e seguros (AWS, Kubernetes, Terraform).",
    contact: {
      email: "kaiqui82@gmail.com",
      location: "São Paulo, Brasil",
      github: "github.com/kaiqui82",
      linkedin: "linkedin.com/in/kaiqui",
    },
    experience: [
      {
        title: "Site Reliability Engineer | Software Engineer",
        company: "Itaú Unibanco",
        period: "jul 2024 - Presente",
        description:
          "Atuação em engenharia de software e SRE focada em escalabilidade, automação e confiabilidade de aplicações em nuvem.",
        achievements: [
          "Desenvolveu e manteve pipelines CI/CD e automações operacionais (Jenkins, scripts em Python/Shell).",
          "Infraestrutura como código com Terraform e provisionamento de ambientes AWS (ECS, EKS, EC2, Lambda).",
          "Implementou monitoramento e runbooks com Datadog e Splunk para detecção e resposta a incidentes.",
        ],
      },
      {
        title: "Application Security Engineer | DevSecOps",
        company: "Luizalabs / Sinqia / PagBank PagSeguro",
        period: "fev 2023 - jul 2024 (contratos/rotatividade)",
        description:
          "Atuação em AppSec integrada ao ciclo de desenvolvimento: análise estática/dinâmica, modelagem de ameaças e gestão de vulnerabilidades.",
        achievements: [
          "Conduziu modelagem de ameaças e integração de ferramentas SAST/DAST/SCA em pipelines CI/CD.",
          "Definiu práticas de SDLC seguro alinhadas a OWASP, NIST e requisitos de compliance (PCI-DSS, LGPD).",
          "Colaborou com times de desenvolvimento para remediação e priorização de vulnerabilidades.",
        ],
      },
      {
        title: "Site Reliability Engineer",
        company: "TIM Brasil (via Engineering Brasil)",
        period: "dez 2020 - mai 2022",
        description:
          "SRE em ambientes críticos com foco em automação, observabilidade e otimização operacional.",
        achievements: [
          "Implementou monitoramento com Grafana, Prometheus e ELK; troubleshooting de ambientes distribuídos.",
          "Automatizou processos operacionais com Shell Scripts, Ansible e integração Jenkins CI/CD.",
          "Desenvolveu modelos de ML para previsão de SLA e reduziu falhas operacionais via IOPs.",
        ],
      },
      {
        title: "Estágio em TI",
        company: "TIM Brasil",
        period: "jan 2020 - nov 2020",
        description:
          "Suporte e automação em processos de operações, integração com sistemas legados e aprendizado em infraestrutura.",
        achievements: [
          "Suporte a integrações com APIs REST/SOAP e automação de rotinas operacionais.",
        ],
      },
    ],
    skills: {
      security: [
        "DevSecOps",
        "Threat Modeling",
        "Vulnerability Management",
        "SAST/DAST/SCA",
        "OWASP",
        "NIST",
        "PCI-DSS",
        "LGPD",
        "Mitre ATT&CK",
      ],
      sre: [
        "Kubernetes (EKS)",
        "Docker",
        "Prometheus",
        "Grafana",
        "Datadog",
        "Splunk",
        "ELK",
        "Observability",
        "CI/CD",
      ],
      infra_iac: ["Terraform", "Ansible", "CloudFormation", "JFrog", "IaC"],
      development: ["Java", "Python", "Golang", "Node.js", "Shell Scripting"],
      cloud: ["AWS", "GCP", "ECS", "EKS", "Lambda", "SQS", "SNS", "DynamoDB"],
    },
    education: [
      {
        degree: "Pós-graduação em Offensive Cyber Security (Red Team Operations)",
        institution: "FIAP",
        year: "2023 - 2024",
      },
      {
        degree: "Tecnólogo em Segurança da Informação",
        institution: "Faculdade de Tecnologia São Caetano do Sul",
        year: "2018 - 2021",
      },
    ],
    certifications: [],
    projects: [
      {
        name: "Automação de Observability & Runbooks",
        description:
          "Implementação de pipelines e runbooks integrados com Datadog/Splunk para detecção e resposta a incidentes.",
        tech: ["Datadog", "Splunk", "Jenkins", "Python"],
      },
      {
        name: "Previsão de SLA (PoC)",
        description:
          "Modelo de machine learning para previsão de SLA usado na redução de falhas operacionais.",
        tech: ["Python", "ML", "PL/SQL"],
      },
    ],
    languages: [
      { name: "Português", level: "Nativo" },
      { name: "Inglês", level: "Avançado" },
    ],
  },

  en: {
    summary:
      "SRE and AppSec engineer with a strong background in information security, DevSecOps and reliability engineering. Experienced in automation, IaC, observability and building scalable, secure cloud environments (AWS, Kubernetes, Terraform).",
    contact: {
      email: "kaiqui82@gmail.com",
      location: "São Paulo, Brazil",
      github: "github.com/kaiqui82",
      linkedin: "linkedin.com/in/kaiqui",
    },
    experience: [
      {
        title: "Site Reliability Engineer | Software Engineer",
        company: "Itaú Unibanco",
        period: "Jul 2024 - Present",
        description:
          "SRE/software engineering role focused on scalability, automation and reliability of cloud-native applications.",
        achievements: [
          "Built and maintained CI/CD pipelines and operational automations (Jenkins, Python/Shell).",
          "Infrastructure as code with Terraform and provisioning on AWS (ECS, EKS, EC2, Lambda).",
          "Implemented monitoring and runbooks with Datadog and Splunk for incident detection and response.",
        ],
      },
      {
        title: "Application Security Engineer | DevSecOps",
        company: "Luizalabs / Sinqia / PagBank PagSeguro",
        period: "Feb 2023 - Jul 2024 (contracts)",
        description:
          "AppSec across the SDLC: static/dynamic analysis, threat modeling and vulnerability management.",
        achievements: [
          "Integrated SAST/DAST/SCA tools into CI/CD pipelines and conducted threat modeling sessions.",
          "Defined secure SDLC practices aligned with OWASP and NIST; supported compliance (PCI-DSS, LGPD).",
          "Collaborated with development teams to prioritize and remediate vulnerabilities.",
        ],
      },
      {
        title: "Site Reliability Engineer",
        company: "TIM Brasil (via Engineering Brasil)",
        period: "Dec 2020 - May 2022",
        description:
          "SRE in high-criticality systems with emphasis on automation, observability and operational efficiency.",
        achievements: [
          "Implemented monitoring with Grafana, Prometheus and ELK; performed distributed system troubleshooting.",
          "Automated operations using Shell Scripts, Ansible and Jenkins CI/CD pipelines.",
          "Developed ML models for SLA prediction and reduced operational failures via IOPs.",
        ],
      },
      {
        title: "IT Intern",
        company: "TIM Brasil",
        period: "Jan 2020 - Nov 2020",
        description:
          "Support and automation of operational processes, integrations with legacy systems.",
        achievements: [
          "Supported API integrations (REST/SOAP) and automated routine operational tasks.",
        ],
      },
    ],
    skills: {
      security: [
        "DevSecOps",
        "Threat Modeling",
        "Vulnerability Management",
        "SAST/DAST/SCA",
        "OWASP",
        "NIST",
        "PCI-DSS",
        "LGPD",
        "Mitre ATT&CK",
      ],
      sre: [
        "Kubernetes (EKS)",
        "Docker",
        "Prometheus",
        "Grafana",
        "Datadog",
        "Splunk",
        "ELK",
        "Observability",
        "CI/CD",
      ],
      infra_iac: ["Terraform", "Ansible", "CloudFormation", "JFrog", "IaC"],
      development: ["Java", "Python", "Golang", "Node.js", "Shell Scripting"],
      cloud: ["AWS", "GCP", "ECS", "EKS", "Lambda", "SQS", "SNS", "DynamoDB"],
    },
    education: [
      {
        degree: "Postgraduate - Offensive Cyber Security (Red Team Operations)",
        institution: "FIAP",
        year: "2023 - 2024",
      },
      {
        degree: "Technologist - Information Security",
        institution: "Faculdade de Tecnologia São Caetano do Sul",
        year: "2018 - 2021",
      },
    ],
    certifications: [],
    projects: [
      {
        name: "Observability & Runbooks Automation",
        description:
          "Implemented pipelines and runbooks integrated with Datadog/Splunk for incident detection and response.",
        tech: ["Datadog", "Splunk", "Jenkins", "Python"],
      },
      {
        name: "SLA Prediction (PoC)",
        description:
          "Machine learning model to predict SLA behavior and reduce operational failures.",
        tech: ["Python", "ML", "PL/SQL"],
      },
    ],
    languages: [
      { name: "Portuguese", level: "Native" },
      { name: "English", level: "Advanced" },
    ],
  },
};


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
