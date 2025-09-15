"use client"
import { useState, useEffect } from "react"
import { LanguageToggle } from "@/components/language-toggle"
import { useLanguage } from "@/lib/language-context"
import Link from "next/link"

const programmingLanguages = {
  kotlin: {
    name: "Kotlin",
    extension: "kt",
    logo: `
    ██╗  ██╗
    ██║ ██╔╝
    █████╔╝ 
    ██╔═██╗ 
    ██║  ██╗
    ╚═╝  ╚═╝`,
    code: {
      pt: `fun engineerSenior(user: Kaique): Developer {
    return Developer(
        name = "Kai",
        specialties = listOf("Security", "SRE", "Software"),
        experience = "Senior Level",
        passion = "Building secure & scalable systems"
    )
}`,
      en: `fun engineerSenior(user: Kaique): Developer {
    return Developer(
        name = "Kai",
        specialties = listOf("Security", "SRE", "Software"),
        experience = "Senior Level",
        passion = "Building secure & scalable systems"
    )
}`,
    },
  },
  java: {
    name: "Java",
    extension: "java",
    logo: `
     ██╗ █████╗ ██╗   ██╗ █████╗ 
     ██║██╔══██╗██║   ██║██╔══██╗
     ██║███████║██║   ██║███████║
██   ██║██╔══██║╚██╗ ██╔╝██╔══██║
╚█████╔╝██║  ██║ ╚████╔╝ ██║  ██║
 ╚════╝ ╚═╝  ╚═╝  ╚═══╝  ╚═╝  ╚═╝`,
    code: {
      pt: `public class EngineerSenior {
    public static Developer createDeveloper(String user) {
        return new Developer.Builder()
            .setName("Kai")
            .setSpecialties(Arrays.asList("Security", "SRE", "Software"))
            .setExperience("Senior Level")
            .setPassion("Building secure & scalable systems")
            .build();
    }
}`,
      en: `public class EngineerSenior {
    public static Developer createDeveloper(String user) {
        return new Developer.Builder()
            .setName("Kai")
            .setSpecialties(Arrays.asList("Security", "SRE", "Software"))
            .setExperience("Senior Level")
            .setPassion("Building secure & scalable systems")
            .build();
    }
}`,
    },
  },
  python: {
    name: "Python",
    extension: "py",
    logo: `
██████╗ ██╗   ██╗
██╔══██╗╚██╗ ██╔╝
██████╔╝ ╚████╔╝ 
██╔═══╝   ╚██╔╝  
██║        ██║   
╚═╝        ╚═╝   `,
    code: {
      pt: `def engineer_senior(user: str = "Kaique") -> dict:
    return {
        "name": "Kai",
        "specialties": ["Security", "SRE", "Software"],
        "experience": "Senior Level",
        "passion": "Building secure & scalable systems",
        "skills": ["Python", "DevOps", "Cybersecurity"]
    }`,
      en: `def engineer_senior(user: str = "Kaique") -> dict:
    return {
        "name": "Kai",
        "specialties": ["Security", "SRE", "Software"],
        "experience": "Senior Level",
        "passion": "Building secure & scalable systems",
        "skills": ["Python", "DevOps", "Cybersecurity"]
    }`,
    },
  },
  golang: {
    name: "Go",
    extension: "go",
    logo: `
 ██████╗  ██████╗ 
██╔════╝ ██╔═══██╗
██║  ███╗██║   ██║
██║   ██║██║   ██║
╚██████╔╝╚██████╔╝
 ╚═════╝  ╚═════╝ `,
    code: {
      pt: `package main

type Developer struct {
    Name        string   \`json:"name"\`
    Specialties []string \`json:"specialties"\`
    Experience  string   \`json:"experience"\`
    Passion     string   \`json:"passion"\`
}

func EngineerSenior(user string) Developer {
    return Developer{
        Name:        "Kai",
        Specialties: []string{"Security", "SRE", "Software"},
        Experience:  "Senior Level",
        Passion:     "Building secure & scalable systems",
    }
}`,
      en: `package main

type Developer struct {
    Name        string   \`json:"name"\`
    Specialties []string \`json:"specialties"\`
    Experience  string   \`json:"experience"\`
    Passion     string   \`json:"passion"\`
}

func EngineerSenior(user string) Developer {
    return Developer{
        Name:        "Kai",
        Specialties: []string{"Security", "SRE", "Software"},
        Experience:  "Senior Level",
        Passion:     "Building secure & scalable systems",
    }
}`,
    },
  },
  javascript: {
    name: "JavaScript",
    extension: "js",
    logo: `
     ██╗███████╗
     ██║██╔════╝
     ██║███████╗
██   ██║╚════██║
╚█████╔╝███████║
 ╚════╝ ╚══════╝`,
    code: {
      pt: `const engineerSenior = (user = "Kaique") => {
    return {
        name: "Kai",
        specialties: ["Security", "SRE", "Software"],
        experience: "Senior Level",
        passion: "Building secure & scalable systems",
        skills: ["Node.js", "React", "TypeScript"],
        getCurrentRole: () => "Senior Engineer"
    };
};`,
      en: `const engineerSenior = (user = "Kaique") => {
    return {
        name: "Kai",
        specialties: ["Security", "SRE", "Software"],
        experience: "Senior Level",
        passion: "Building secure & scalable systems",
        skills: ["Node.js", "React", "TypeScript"],
        getCurrentRole: () => "Senior Engineer"
    };
};`,
    },
  },
  rust: {
    name: "Rust",
    extension: "rs",
    logo: `
██████╗ ██╗   ██╗███████╗████████╗
██╔══██╗██║   ██║██╔════╝╚══██╔══╝
██████╔╝██║   ██║███████╗   ██║   
██╔══██╗██║   ██║╚════██║   ██║   
██║  ██║╚██████╔╝███████║   ██║   
╚═╝  ╚═╝ ╚═════╝ ╚══════╝   ╚═╝   `,
    code: {
      pt: `#[derive(Debug, Clone)]
struct Developer {
    name: String,
    specialties: Vec<String>,
    experience: String,
    passion: String,
}

fn engineer_senior(user: &str) -> Developer {
    Developer {
        name: "Kai".to_string(),
        specialties: vec!["Security".to_string(), "SRE".to_string(), "Software".to_string()],
        experience: "Senior Level".to_string(),
        passion: "Building secure & scalable systems".to_string(),
    }
}`,
      en: `#[derive(Debug, Clone)]
struct Developer {
    name: String,
    specialties: Vec<String>,
    experience: String,
    passion: String,
}

fn engineer_senior(user: &str) -> Developer {
    Developer {
        name: "Kai".to_string(),
        specialties: vec!["Security".to_string(), "SRE".to_string(), "Software".to_string()],
        experience: "Senior Level".to_string(),
        passion: "Building secure & scalable systems".to_string(),
    }
}`,
    },
  },
}

const translations = {
  pt: {
    articles: "artigos",
    resume: "currículo",
    github: "GitHub",
    gitlab: "GitLab",
    linkedin: "LinkedIn",
  },
  en: {
    articles: "articles",
    resume: "resume",
    github: "GitHub",
    gitlab: "GitLab",
    linkedin: "LinkedIn",
  },
}

export default function HomePage() {
  const { language } = useLanguage()
  const [showCursor, setShowCursor] = useState(true)
  const [typedCode, setTypedCode] = useState("")
  const [currentLang, setCurrentLang] = useState("kotlin")
  const [isTyping, setIsTyping] = useState(false)

  const t = translations[language]
  const currentProgrammingLang = programmingLanguages[currentLang]

  useEffect(() => {
    const autoRotateTimer = setInterval(() => {
      if (!isTyping) {
        const languages = Object.keys(programmingLanguages)
        const currentIndex = languages.indexOf(currentLang)
        const nextIndex = (currentIndex + 1) % languages.length
        setCurrentLang(languages[nextIndex])
      }
    }, 7000)

    return () => clearInterval(autoRotateTimer)
  }, [currentLang, isTyping])

  useEffect(() => {
    const code = currentProgrammingLang.code[language]
    let i = 0
    let typingTimer: NodeJS.Timeout

    const typeCode = () => {
      setIsTyping(true)
      setTypedCode("")

      const typeNextChar = () => {
        if (i < code.length) {
          setTypedCode(code.slice(0, i + 1))
          i++
          typingTimer = setTimeout(typeNextChar, 15)
        } else {
          setIsTyping(false)
        }
      }

      typeNextChar()
    }

    i = 0
    typeCode()

    return () => {
      if (typingTimer) clearTimeout(typingTimer)
    }
  }, [currentProgrammingLang.code, language])

  const handleLanguageChange = (langKey: string) => {
    if (!isTyping) {
      setCurrentLang(langKey)
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <LanguageToggle />

      <div className="container mx-auto px-4 py-8">
        <section className="hero-section">
          <div className="tech-banner-wrapper">
            <img
              src="/tech-banner.png"
              alt="Kailima Tech Banner - Programming Languages and Technologies"
              className="tech-banner-main"
            />
          </div>
        </section>

        <section className="code-editor-section">
          <div className="editor-container">
            <div className="editor-sidebar">
              <div className="current-language-display">
                <div className="language-logo-container">
                  <pre className="language-logo-ascii">{currentProgrammingLang.logo}</pre>
                </div>
                <div className="language-info">
                  <span className="language-name">{currentProgrammingLang.name}</span>
                  <span className="language-ext">.{currentProgrammingLang.extension}</span>
                </div>
              </div>
            </div>

            <div className="code-editor">
              <div className="editor-header">
                <div className="editor-buttons">
                  <div className="editor-button red bg-red-500 w-3 h-3 rounded-full"></div>
                  <div className="editor-button yellow bg-yellow-500 w-3 h-3 rounded-full"></div>
                  <div className="editor-button green bg-green-500 w-3 h-3 rounded-full"></div>
                </div>
                <div className="editor-title text-card-foreground font-mono font-semibold">
                  Engineer.{currentProgrammingLang.extension}
                </div>
                <div className="editor-lang">{currentProgrammingLang.name}</div>
              </div>
              <div className="editor-content">
                <pre className="font-mono">
                  {typedCode}
                  {showCursor && <span className="blink text-accent">|</span>}
                </pre>
              </div>
            </div>
          </div>
        </section>

        <section className="language-switcher">
          {Object.entries(programmingLanguages).map(([key, lang]) => (
            <button
              key={key}
              onClick={() => handleLanguageChange(key)}
              disabled={isTyping}
              className={`language-button ${currentLang === key ? "active" : "inactive"}`}
            >
              {lang.name}
            </button>
          ))}
        </section>

        <section className="navigation-section">
          <div className="navigation-buttons">
            <Link href="/articles" className="retro-button">
              <span className="retro-button-text">{t.articles}</span>
            </Link>
            <Link href="/resume" className="retro-button">
              <span className="retro-button-text">{t.resume}</span>
            </Link>
          </div>

          <div className="social-icons">
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label={t.linkedin}>
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label={t.github}>
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 2.807 1.552 3.297 1.23 3.297 1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
            </a>
            <a href="https://hackthebox.com" target="_blank" rel="noopener noreferrer" aria-label="HackTheBox">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22.351 8.019l-6.37-6.37a5.63 5.63 0 0 0-7.962 0l-6.37 6.37a5.63 5.63 0 0 0 0 7.962l6.37 6.37a5.63 5.63 0 0 0 7.962 0l6.37-6.37a5.63 5.63 0 0 0 0-7.962zM12 15.953a3.953 3.953 0 1 1 0-7.906 3.953 3.953 0 0 1 0 7.906z" />
              </svg>
            </a>
            <a href="https://x.com" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22.351 8.019l-6.37-6.37a5.63 5.63 0 0 0-7.962 0l-6.37 6.37a5.63 5.63 0 0 0 0 7.962l6.37 6.37a5.63 5.63 0 0 0 7.962 0l6.37-6.37a5.63 5.63 0 0 0 0-7.962zM12 15.953a3.953 3.953 0 1 1 0-7.906 3.953 3.953 0 0 1 0 7.906z" />
              </svg>
            </a>
            <a href="https://hashnode.com" target="_blank" rel="noopener noreferrer" aria-label="Hashnode">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22.351 8.019l-6.37-6.37a5.63 5.63 0 0 0-7.962 0l-6.37 6.37a5.63 5.63 0 0 0 0 7.962l6.37 6.37a5.63 5.63 0 0 0 7.962 0l6.37-6.37a5.63 5.63 0 0 0 0-7.962zM12 15.953a3.953 3.953 0 1 1 0-7.906 3.953 3.953 0 0 1 0 7.906z" />
              </svg>
            </a>
          </div>
        </section>
      </div>
    </div>
  )
}
