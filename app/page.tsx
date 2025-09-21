"use client"
import { useState, useEffect } from "react"
import { LanguageToggle } from "@/components/language-toggle"
import { useLanguage } from "@/lib/language-context"
import Link from "next/link"
import Image from "next/image"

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
  const fullCode = currentProgrammingLang.code[language]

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
          typingTimer = setTimeout(typeNextChar, 5)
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
                <pre className="font-mono invisible absolute">{fullCode}</pre>
                <pre className="font-mono relative">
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
            <a href="https://linkedin.com/in/kaiqui" target="_blank" rel="noopener noreferrer" aria-label={t.linkedin}>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" stroke-linejoin="round" className="lucide lucide-linkedin-icon lucide-linkedin"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
            <a href="https://github.com/kaiqui" target="_blank" rel="noopener noreferrer" aria-label={t.github}>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" stroke-linejoin="round" className="lucide lucide-github-icon lucide-github"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
            </a>
          </div>
        </section>
      </div>
    </div>
  )
}
