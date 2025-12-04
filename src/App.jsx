import React, { useState, useEffect } from "react";
import {
  Github,
  Linkedin,
  AppWindowMac,
  Mail,
  ExternalLink,
  Code2,
  Database,
  Globe,
  Server,
  Smartphone,
  Terminal,
  Menu,
  X,
  Palette,
  Sparkles,
  Zap,
  Cpu,
} from "lucide-react";

export default function Portfolio() {
  const [theme, setTheme] = useState("simple");
  const [visibleSections, setVisibleSections] = useState(new Set());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showThemeMenu, setShowThemeMenu] = useState(false);

  const themes = {
    simple: {
      name: "Simple",
      bg: "bg-neutral-100",
      text: "text-slate-800",
      secondary: "text-slate-600",
      accent: "bg-neutral-900",
      accentHover: "hover:bg-neutral-800",
      accentText: "text-neutral-800",
      border: "border-neutral-200",
      borderHover: "hover:border-neutral-300",
      card: "bg-white",
      cardHover: "hover:bg-neutral-800",
      section: "bg-neutral-50",
      gradient: "from-neutral-400/10 via-neutral-500/10 to-neutral-600/10",
      icon: AppWindowMac,
    },
    midnight: {
      name: "Midnight",
      bg: "bg-slate-950",
      text: "text-slate-100",
      secondary: "text-slate-400",
      accent: "bg-blue-500",
      accentHover: "hover:bg-blue-600",
      accentText: "text-blue-400",
      border: "border-slate-800",
      borderHover: "hover:border-blue-500",
      card: "bg-slate-900",
      cardHover: "hover:bg-slate-800",
      section: "bg-slate-900/50",
      gradient: "from-blue-500/20 via-purple-500/20 to-pink-500/20",
      icon: Sparkles,
    },
    ocean: {
      name: "Ocean",
      bg: "bg-cyan-950",
      text: "text-cyan-50",
      secondary: "text-cyan-300",
      accent: "bg-teal-500",
      accentHover: "hover:bg-teal-600",
      accentText: "text-teal-400",
      border: "border-cyan-800",
      borderHover: "hover:border-teal-400",
      card: "bg-cyan-900",
      cardHover: "hover:bg-cyan-800",
      section: "bg-cyan-900/50",
      gradient: "from-teal-500/20 via-cyan-500/20 to-blue-500/20",
      icon: Globe,
    },
    sunset: {
      name: "Sunset",
      bg: "bg-orange-950",
      text: "text-orange-50",
      secondary: "text-orange-300",
      accent: "bg-rose-500",
      accentHover: "hover:bg-rose-600",
      accentText: "text-rose-400",
      border: "border-orange-800",
      borderHover: "hover:border-rose-400",
      card: "bg-orange-900",
      cardHover: "hover:bg-orange-800",
      section: "bg-orange-900/50",
      gradient: "from-rose-500/20 via-orange-500/20 to-yellow-500/20",
      icon: Zap,
    },
    forest: {
      name: "Forest",
      bg: "bg-emerald-950",
      text: "text-emerald-50",
      secondary: "text-emerald-300",
      accent: "bg-green-500",
      accentHover: "hover:bg-green-600",
      accentText: "text-green-400",
      border: "border-emerald-800",
      borderHover: "hover:border-green-400",
      card: "bg-emerald-900",
      cardHover: "hover:bg-emerald-800",
      section: "bg-emerald-900/50",
      gradient: "from-green-500/20 via-emerald-500/20 to-teal-500/20",
      icon: Cpu,
    },
  };

  const currentTheme = themes[theme];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set([...prev, entry.target.id]));
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll("[data-animate]").forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [mobileMenuOpen]);

  const techStack = [
    { name: "React", icon: Code2, category: "Frontend" },
    { name: "Node.js", icon: Server, category: "Backend" },
    { name: "JavaScript", icon: Terminal, category: "Language" },
    { name: "MySQL", icon: Database, category: "Database" },
    { name: "Express", icon: Globe, category: "Framework" },
    { name: "React Native", icon: Smartphone, category: "Mobile" },
  ];

  const projects = [
    {
      title: "E-Commerce Platform",
      description:
        "Full-stack e-commerce solution with real-time inventory management, payment processing, and admin dashboard. Built with React, Node.js, and MongoDB.",
      tech: ["React", "Node.js", "MongoDB", "Stripe"],
      link: "#",
      github: "#",
    },
    {
      title: "Task Management System",
      description:
        "Collaborative project management tool featuring real-time updates, team collaboration, and advanced analytics. Implements WebSocket for live synchronization.",
      tech: ["Next.js", "PostgreSQL", "WebSocket", "TypeScript"],
      link: "#",
      github: "#",
    },
    {
      title: "AI Content Generator",
      description:
        "AI-powered content creation platform utilizing natural language processing. Features include template management, content optimization, and export functionality.",
      tech: ["React", "Python", "OpenAI API", "FastAPI"],
      link: "#",
      github: "#",
    },
  ];

  const experience = [
    {
      role: "Lead Frontend Developer",
      company: "Philippine Navy",
      period: "2023 Aug - Present",
      description:
        "Lead development of enterprise applications serving 100K+ users. Architected microservices infrastructure and mentored junior developers.",
      achievements: [
        "Reduced application load time by 60% through optimization",
        "Implemented CI/CD pipeline reducing deployment time by 75%",
        "Led team of 5 developers in agile environment",
      ],
    },
    {
      role: "Web Developer Intern",
      company: "Lamina Studios",
      period: "2023 Feb - 2023 March",
      description:
        "Developed and maintained multiple client projects. Collaborated with designers and product managers to deliver high-quality solutions.",
      achievements: [
        "Built 15+ production-ready web applications",
        "Improved code coverage from 40% to 85%",
        "Mentored 3 junior developers",
      ],
    },
  ];

  return (
    <div
      className={`min-h-screen transition-all duration-700 ${currentTheme.bg} ${currentTheme.text}`}
    >
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div
          className={`absolute -top-40 -right-40 w-96 h-96 rounded-full blur-3xl opacity-30 bg-gradient-to-br ${currentTheme.gradient}`}
          style={{ animation: "float 20s ease-in-out infinite" }}
        ></div>
        <div
          className={`absolute top-1/3 -left-40 w-80 h-80 rounded-full blur-3xl opacity-30 bg-gradient-to-br ${currentTheme.gradient}`}
          style={{ animation: "float 25s ease-in-out infinite 5s" }}
        ></div>
        <div
          className={`absolute bottom-20 right-1/4 w-72 h-72 rounded-full blur-3xl opacity-30 bg-gradient-to-br ${currentTheme.gradient}`}
          style={{ animation: "float 30s ease-in-out infinite 10s" }}
        ></div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translate(0, 0) scale(1) rotate(0deg); }
          33% { transform: translate(30px, -30px) scale(1.1) rotate(5deg); }
          66% { transform: translate(-20px, 20px) scale(0.9) rotate(-5deg); }
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes slideIn {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0);
          }
        }
        [data-animate] {
          opacity: 0;
        }
        [data-animate].visible {
          animation: fadeInUp 0.8s ease-out forwards;
        }
        .stagger-1 { animation-delay: 0.1s; }
        .stagger-2 { animation-delay: 0.2s; }
        .stagger-3 { animation-delay: 0.3s; }
        .stagger-4 { animation-delay: 0.4s; }
        .stagger-5 { animation-delay: 0.5s; }
        .stagger-6 { animation-delay: 0.6s; }
      `}</style>

      {/* Header */}
      <header
        className={`border-b ${currentTheme.border} sticky top-0 z-50 backdrop-blur-xl ${currentTheme.bg}/80`}
      >
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 py-4 sm:py-6 flex justify-between items-center">
          <div className="text-xl sm:text-2xl font-bold tracking-tight">
            <span className={currentTheme.accentText}>And</span>rei
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-6 items-center">
            <a
              href="#about"
              className={`text-sm transition-colors duration-300 ${currentTheme.secondary}`}
            >
              About
            </a>
            <a
              href="#experience"
              className={`text-sm transition-colors duration-300 ${currentTheme.secondary}`}
            >
              Experience
            </a>
            <a
              href="#projects"
              className={`text-sm transition-colors duration-300 ${currentTheme.secondary}`}
            >
              Projects
            </a>
            <a
              href="#contact"
              className={`text-sm transition-colors duration-300 ${currentTheme.secondary}`}
            >
              Contact
            </a>
            <div className="relative">
              <button
                onClick={() => setShowThemeMenu(!showThemeMenu)}
                className={`p-2 rounded-lg transition-all duration-300 ${currentTheme.card} ${currentTheme.cardHover}`}
              >
                <Palette className="w-4 h-4" />
              </button>
              {showThemeMenu && (
                <div
                  className={`absolute right-0 mt-2 w-48 ${currentTheme.card} border ${currentTheme.border} rounded-lg shadow-xl overflow-hidden`}
                >
                  {Object.entries(themes).map(([key, t]) => {
                    const Icon = t.icon;
                    return (
                      <button
                        key={key}
                        onClick={() => {
                          setTheme(key);
                          setShowThemeMenu(false);
                        }}
                        className={`w-full px-4 py-3 text-left flex items-center gap-3 transition-colors ${
                          theme === key
                            ? currentTheme.accent + " text-white"
                            : currentTheme.cardHover
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span className="text-sm">{t.name}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Buttons */}
          <div className="flex md:hidden gap-2 items-center">
            <button
              onClick={() => setShowThemeMenu(!showThemeMenu)}
              className={`p-2 rounded-lg transition-all duration-300 ${currentTheme.card} ${currentTheme.cardHover}`}
            >
              <Palette className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg transition-all duration-300 ${currentTheme.card} ${currentTheme.cardHover}`}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile Theme Menu */}
        {showThemeMenu && (
          <div
            className={`md:hidden ${currentTheme.card} border-t ${currentTheme.border}`}
          >
            <div className="grid grid-cols-2 gap-2 p-4">
              {Object.entries(themes).map(([key, t]) => {
                const Icon = t.icon;
                return (
                  <button
                    key={key}
                    onClick={() => {
                      setTheme(key);
                      setShowThemeMenu(false);
                    }}
                    className={`px-4 py-3 rounded-lg flex items-center gap-2 transition-colors ${
                      theme === key
                        ? currentTheme.accent + " text-white"
                        : currentTheme.cardHover
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-sm">{t.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <div
            className={`md:hidden ${currentTheme.bg} border-t ${currentTheme.border}`}
          >
            <div className="flex flex-col p-6 space-y-6">
              <a
                href="#about"
                onClick={() => setMobileMenuOpen(false)}
                className={`text-lg transition-colors duration-300 ${currentTheme.secondary}`}
              >
                About
              </a>
              <a
                href="#experience"
                onClick={() => setMobileMenuOpen(false)}
                className={`text-lg transition-colors duration-300 ${currentTheme.secondary}`}
              >
                Experience
              </a>
              <a
                href="#projects"
                onClick={() => setMobileMenuOpen(false)}
                className={`text-lg transition-colors duration-300 ${currentTheme.secondary}`}
              >
                Projects
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className={`text-lg transition-colors duration-300 ${currentTheme.secondary}`}
              >
                Contact
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 lg:py-32 relative">
        <div
          className="max-w-3xl mx-auto text-center"
          style={{ animation: "fadeInUp 1s ease-out" }}
        >
          <div
            className={`inline-block px-4 py-2 rounded-full ${currentTheme.card} border ${currentTheme.border} mb-6`}
          >
            <span className="text-sm">Hi! I'm Andrei</span>
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 flex flex-col md:flex-row justify-center tracking-tight">
            Software&nbsp;
            <span className={currentTheme.accentText}>Developer</span>
          </h1>
          <p
            className={`text-lg sm:text-xl mb-8 leading-relaxed ${currentTheme.secondary}`}
          >
            Crafting elegant solutions through clean code and thoughtful design.
            Specialized in building scalable web applications with modern
            technologies.
          </p>
          <div className="flex items-center justify-center flex-row gap-4">
            <a
              href="#contact"
              className={`px-8 py-4 text-sm text-center transition-all duration-300 ${currentTheme.accent} ${currentTheme.accentHover} text-white font-medium rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1`}
            >
              Get in touch
            </a>
            <a
              href="#projects"
              className={`px-8 py-4 border ${currentTheme.border} ${currentTheme.borderHover} text-sm text-center transition-all duration-300 rounded-lg hover:shadow-lg transform hover:-translate-y-1`}
            >
              View work
            </a>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section id="about" className={`py-16 sm:py-24 ${currentTheme.section}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2
            data-animate
            id="tech-header"
            className={`text-sm uppercase tracking-widest mb-12 ${
              currentTheme.secondary
            } ${visibleSections.has("tech-header") ? "visible" : ""}`}
          >
            Tech Stack
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {techStack.map((tech, index) => {
              const Icon = tech.icon;
              return (
                <div
                  key={index}
                  data-animate
                  id={`tech-${index}`}
                  className={`flex flex-col items-center gap-4 p-6 border ${
                    currentTheme.border
                  } ${
                    currentTheme.card
                  } rounded-xl transition-all duration-500 hover:scale-110 hover:shadow-xl ${
                    currentTheme.borderHover
                  } ${
                    visibleSections.has(`tech-${index}`)
                      ? `visible stagger-${(index % 6) + 1}`
                      : ""
                  }`}
                >
                  <Icon className="w-8 h-8" strokeWidth={1.5} />
                  <div className="text-center">
                    <div className="font-medium text-sm">{tech.name}</div>
                    <div className={`text-xs mt-1 ${currentTheme.secondary}`}>
                      {tech.category}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-16 grid sm:grid-cols-2 md:grid-cols-3 gap-8">
            {["Frontend", "Backend", "Database & Tools"].map((title, index) => (
              <div
                key={index}
                data-animate
                id={`detail-${index}`}
                className={`p-6 ${currentTheme.card} rounded-xl border ${
                  currentTheme.border
                } ${
                  visibleSections.has(`detail-${index}`)
                    ? `visible stagger-${index + 1}`
                    : ""
                }`}
              >
                <h3 className="font-semibold mb-4 text-lg">{title}</h3>
                <p
                  className={`text-sm leading-relaxed ${currentTheme.secondary}`}
                >
                  {index === 0 &&
                    "HTML5, CSS3, JavaScript, React,     Tailwind CSS, Bootstrap, Media Query"}
                  {index === 1 && "Node.js, Express, PHP, FastAPI, REST APIs"}
                  {index === 2 && "MySQL, Redis, Docker, AWS, Git, CI/CD"}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2
            data-animate
            id="exp-header"
            className={`text-sm uppercase tracking-widest mb-12 ${
              currentTheme.secondary
            } ${visibleSections.has("exp-header") ? "visible" : ""}`}
          >
            Experience
          </h2>
          <div className="space-y-12">
            {experience.map((exp, index) => (
              <div
                key={index}
                data-animate
                id={`exp-${index}`}
                className={`p-8 ${currentTheme.card} rounded-xl border ${
                  currentTheme.border
                } transition-all duration-500 hover:shadow-xl ${
                  currentTheme.borderHover
                } ${visibleSections.has(`exp-${index}`) ? "visible" : ""}`}
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-bold mb-2">{exp.role}</h3>
                    <p className={currentTheme.accentText}>{exp.company}</p>
                  </div>
                  <span
                    className={`text-sm mt-2 md:mt-0 ${currentTheme.secondary}`}
                  >
                    {exp.period}
                  </span>
                </div>
                <p className={`mb-6 leading-relaxed ${currentTheme.secondary}`}>
                  {exp.description}
                </p>
                <ul className="space-y-2">
                  {exp.achievements.map((achievement, i) => (
                    <li
                      key={i}
                      className={`text-sm flex items-start gap-3 ${currentTheme.secondary}`}
                    >
                      <span className={currentTheme.accentText}>▹</span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section
        id="projects"
        className={`py-16 sm:py-24 ${currentTheme.section}`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2
            data-animate
            id="proj-header"
            className={`text-sm uppercase tracking-widest mb-12 ${
              currentTheme.secondary
            } ${visibleSections.has("proj-header") ? "visible" : ""}`}
          >
            Selected Projects
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                data-animate
                id={`proj-${index}`}
                className={`p-8 border ${currentTheme.border} ${
                  currentTheme.card
                } rounded-xl transition-all duration-500 hover:scale-105 hover:-translate-y-2 hover:shadow-2xl ${
                  currentTheme.borderHover
                } ${
                  visibleSections.has(`proj-${index}`)
                    ? `visible stagger-${index + 1}`
                    : ""
                }`}
              >
                <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                <p
                  className={`text-sm mb-6 leading-relaxed ${currentTheme.secondary}`}
                >
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className={`text-xs px-3 py-1 rounded-full border ${currentTheme.border} ${currentTheme.secondary}`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div
                  className={`flex gap-4 pt-4 border-t ${currentTheme.border}`}
                >
                  <a
                    href={project.link}
                    className={`text-sm flex items-center gap-2 transition-colors ${currentTheme.accentText} hover:underline`}
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live
                  </a>
                  <a
                    href={project.github}
                    className={`text-sm flex items-center gap-2 transition-colors ${currentTheme.accentText} hover:underline`}
                  >
                    <Github className="w-4 h-4" />
                    Code
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2
            data-animate
            id="contact-header"
            className={`text-sm uppercase tracking-widest mb-12 ${
              currentTheme.secondary
            } ${visibleSections.has("contact-header") ? "visible" : ""}`}
          >
            Get in Touch
          </h2>
          <div className="max-w-2xl">
            <p
              data-animate
              id="contact-text"
              className={`text-2xl font-bold mb-12 leading-relaxed ${
                visibleSections.has("contact-text") ? "visible" : ""
              }`}
            >
              I'm currently available for freelance work and full-time
              opportunities. Let's discuss how we can work together.
            </p>
            <div className="space-y-4">
              {[
                {
                  icon: Mail,
                  text: "ronaldserafinesportugal@gmail.com",
                  href: "mailto:ronaldserafinesportugal@gmail.com",
                },
                {
                  icon: Github,
                  text: "github.com/andreiserafines",
                  href: "https://github.com/andreiserafines",
                },
                {
                  icon: Linkedin,
                  text: "linkedin.com/in/ronaldserafines",
                  href: "https://linkedin.com/in/ronaldserafines",
                },
              ].map((item, index) => {
                const Icon = item.icon;
                return (
                  <a
                    key={index}
                    data-animate
                    id={`contact-${index}`}
                    href={item.href}
                    className={`flex items-center gap-4 p-6 border ${
                      currentTheme.border
                    } ${
                      currentTheme.card
                    } rounded-xl transition-all duration-500 hover:scale-105 hover:shadow-xl ${
                      currentTheme.borderHover
                    } group ${
                      visibleSections.has(`contact-${index}`)
                        ? `visible stagger-${index + 1}`
                        : ""
                    }`}
                  >
                    <Icon className={`w-6 h-6 ${currentTheme.accentText}`} />
                    <span className={`break-all ${currentTheme.secondary}`}>
                      {item.text}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`border-t ${currentTheme.border} py-12`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className={`text-sm ${currentTheme.secondary}`}>
            © 2024 All rights reserved
          </p>
          <p className={`text-sm ${currentTheme.secondary}`}>
            Designed & Built by Andrei Portugal
          </p>
        </div>
      </footer>
    </div>
  );
}
