import React, { useState, useEffect } from "react";
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Code2,
  Database,
  Globe,
  Server,
  Smartphone,
  Terminal,
  Moon,
  Sun,
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";

export default function Portfolio() {
  const [darkMode, setDarkMode] = useState(false);
  const [visibleSections, setVisibleSections] = useState(new Set());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
    document.documentElement.style.scrollBehavior = "smooth";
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
    { name: "TypeScript", icon: Terminal, category: "Language" },
    { name: "MongoDB", icon: Database, category: "Database" },
    { name: "Next.js", icon: Globe, category: "Framework" },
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
      role: "Lead Front-End Developer",
      company: "Tech Corp",
      period: "2022 - Present",
      description:
        "Lead development of enterprise applications serving 100K+ users. Architected microservices infrastructure and mentored junior developers.",
      achievements: [
        "Reduced application load time by 60% through optimization",
        "Implemented CI/CD pipeline reducing deployment time by 75%",
        "Led team of 5 developers in agile environment",
      ],
    },
    {
      role: "Full Stack Developer",
      company: "StartUp Inc",
      period: "2020 - 2022",
      description:
        "Developed and maintained multiple client projects. Collaborated with designers and product managers to deliver high-quality solutions.",
      achievements: [
        "Built 15+ production-ready web applications",
        "Improved code coverage from 40% to 85%",
        "Mentored 3 junior developers",
      ],
    },
  ];

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-500 ${
        darkMode
          ? "bg-neutral-950 text-neutral-100"
          : "bg-neutral-50 text-neutral-900"
      }`}
    >
      {/* Decorative Blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div
          className={`absolute -top-40 -right-40 w-96 h-96 rounded-full blur-3xl opacity-30 transition-colors duration-500 ${
            darkMode ? "bg-neutral-800" : "bg-neutral-300"
          }`}
          style={{ animation: "float 20s ease-in-out infinite" }}
        ></div>
        <div
          className={`absolute top-1/2 -left-40 w-80 h-80 rounded-full blur-3xl opacity-30 transition-colors duration-500 ${
            darkMode ? "bg-neutral-800" : "bg-neutral-300"
          }`}
          style={{ animation: "float 25s ease-in-out infinite 5s" }}
        ></div>
        <div
          className={`absolute bottom-20 right-1/3 w-72 h-72 rounded-full blur-3xl opacity-30 transition-colors duration-500 ${
            darkMode ? "bg-neutral-800" : "bg-neutral-300"
          }`}
          style={{ animation: "float 30s ease-in-out infinite 10s" }}
        ></div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -30px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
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
        .mobile-menu {
          animation: slideIn 0.3s ease-out;
        }
      `}</style>

      {/* Header */}
      <header
        className={`border-b transition-all duration-500 sticky top-0 z-50 backdrop-blur-xl ${
          scrolled
            ? darkMode
              ? "border-neutral-800 bg-neutral-950/95 shadow-lg shadow-neutral-900/10"
              : "border-neutral-200 bg-white/95 shadow-lg shadow-neutral-900/5"
            : darkMode
            ? "border-neutral-800 bg-neutral-950/80"
            : "border-neutral-200 bg-white/80"
        }`}
      >
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 py-4 sm:py-5 flex justify-between items-center">
          <div className="text-xl sm:text-2xl font-semibold tracking-tight">
            JD
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-8 items-center">
            <a
              href="#about"
              className={`text-sm font-medium transition-colors duration-300 ${
                darkMode ? "hover:text-neutral-300" : "hover:text-neutral-700"
              }`}
            >
              About
            </a>
            <a
              href="#experience"
              className={`text-sm font-medium transition-colors duration-300 ${
                darkMode ? "hover:text-neutral-300" : "hover:text-neutral-700"
              }`}
            >
              Experience
            </a>
            <a
              href="#projects"
              className={`text-sm font-medium transition-colors duration-300 ${
                darkMode ? "hover:text-neutral-300" : "hover:text-neutral-700"
              }`}
            >
              Projects
            </a>
            <a
              href="#contact"
              className={`text-sm font-medium transition-colors duration-300 ${
                darkMode ? "hover:text-neutral-300" : "hover:text-neutral-700"
              }`}
            >
              Contact
            </a>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2.5 rounded-full transition-all duration-300 ${
                darkMode
                  ? "bg-neutral-800 hover:bg-neutral-700"
                  : "bg-neutral-200 hover:bg-neutral-300"
              }`}
              aria-label="Toggle dark mode"
            >
              {darkMode ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden gap-2 items-center">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2.5 rounded-full transition-all duration-300 ${
                darkMode
                  ? "bg-neutral-800 hover:bg-neutral-700"
                  : "bg-neutral-200 hover:bg-neutral-300"
              }`}
              aria-label="Toggle dark mode"
            >
              {darkMode ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2.5 rounded-full transition-all duration-300 ${
                darkMode
                  ? "bg-neutral-800 hover:bg-neutral-700"
                  : "bg-neutral-200 hover:bg-neutral-300"
              }`}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div
            className={`md:hidden mobile-menu fixed inset-0 top-[73px] z-40 ${
              darkMode ? "bg-neutral-950" : "bg-white"
            }`}
          >
            <div className="flex flex-col p-6 space-y-6">
              <a
                href="#about"
                onClick={handleNavClick}
                className={`text-lg font-medium transition-colors duration-300 ${
                  darkMode ? "hover:text-neutral-300" : "hover:text-neutral-700"
                }`}
              >
                About
              </a>
              <a
                href="#experience"
                onClick={handleNavClick}
                className={`text-lg font-medium transition-colors duration-300 ${
                  darkMode ? "hover:text-neutral-300" : "hover:text-neutral-700"
                }`}
              >
                Experience
              </a>
              <a
                href="#projects"
                onClick={handleNavClick}
                className={`text-lg font-medium transition-colors duration-300 ${
                  darkMode ? "hover:text-neutral-300" : "hover:text-neutral-700"
                }`}
              >
                Projects
              </a>
              <a
                href="#contact"
                onClick={handleNavClick}
                className={`text-lg font-medium transition-colors duration-300 ${
                  darkMode ? "hover:text-neutral-300" : "hover:text-neutral-700"
                }`}
              >
                Contact
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-28 lg:py-36 relative">
        <div
          className="max-w-4xl"
          style={{ animation: "fadeInUp 1s ease-out" }}
        >
          <div
            className={`inline-block px-4 py-1.5 rounded-full mb-6 text-sm font-medium ${
              darkMode
                ? "bg-neutral-800 text-neutral-300"
                : "bg-white text-neutral-700"
            } border ${darkMode ? "border-neutral-700" : "border-neutral-200"}`}
          >
            Available for opportunities
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 tracking-tight leading-tight">
            Full Stack
            <br />
            Developer
          </h1>
          <p
            className={`text-lg sm:text-xl mb-8 leading-relaxed max-w-2xl transition-colors duration-500 ${
              darkMode ? "text-neutral-400" : "text-neutral-600"
            }`}
          >
            Crafting elegant solutions through clean code and thoughtful design.
            Specialized in building scalable web applications with modern
            technologies.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#contact"
              className={`group px-8 py-4 text-sm font-medium text-center transition-all duration-300 rounded-lg flex items-center justify-center gap-2 ${
                darkMode
                  ? "bg-neutral-100 text-neutral-900 hover:bg-neutral-200"
                  : "bg-neutral-900 text-white hover:bg-neutral-800"
              }`}
            >
              Get in touch
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
            <a
              href="#projects"
              className={`px-8 py-4 border text-sm font-medium text-center transition-all duration-300 rounded-lg ${
                darkMode
                  ? "border-neutral-700 hover:border-neutral-500 hover:bg-neutral-800"
                  : "border-neutral-300 hover:border-neutral-900 hover:bg-white"
              }`}
            >
              View work
            </a>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section
        id="about"
        className={`py-20 sm:py-28 transition-colors duration-500 ${
          darkMode ? "bg-neutral-900/50" : "bg-white"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2
            data-animate
            id="tech-header"
            className={`text-xs sm:text-sm uppercase tracking-widest mb-12 font-semibold transition-colors duration-500 ${
              visibleSections.has("tech-header") ? "visible" : ""
            } ${darkMode ? "text-neutral-500" : "text-neutral-500"}`}
          >
            Tech Stack
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
            {techStack.map((tech, index) => (
              <div
                key={index}
                data-animate
                id={`tech-${index}`}
                className={`group flex flex-col items-center gap-4 p-6 sm:p-8 rounded-2xl border transition-all duration-500 hover:scale-105 ${
                  visibleSections.has(`tech-${index}`)
                    ? `visible stagger-${(index % 6) + 1}`
                    : ""
                } ${
                  darkMode
                    ? "bg-neutral-900 border-neutral-800 hover:border-neutral-600 hover:bg-neutral-800"
                    : "bg-neutral-50 border-neutral-200 hover:border-neutral-400 hover:bg-white"
                }`}
              >
                <tech.icon
                  className={`w-8 h-8 sm:w-10 sm:h-10 transition-all duration-300 ${
                    darkMode
                      ? "text-neutral-400 group-hover:text-neutral-100"
                      : "text-neutral-600 group-hover:text-neutral-900"
                  }`}
                  strokeWidth={1.5}
                />
                <div className="text-center">
                  <div className="font-semibold text-sm sm:text-base">
                    {tech.name}
                  </div>
                  <div
                    className={`text-xs mt-1 transition-colors duration-300 ${
                      darkMode ? "text-neutral-600" : "text-neutral-500"
                    }`}
                  >
                    {tech.category}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-16 sm:mt-20 grid sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-12">
            {["Frontend", "Backend", "Database & Tools"].map((title, index) => (
              <div
                key={index}
                data-animate
                id={`detail-${index}`}
                className={`${
                  visibleSections.has(`detail-${index}`)
                    ? `visible stagger-${index + 1}`
                    : ""
                }`}
              >
                <h3 className="font-semibold text-lg mb-3 sm:mb-4">{title}</h3>
                <p
                  className={`text-sm leading-relaxed transition-colors duration-300 ${
                    darkMode ? "text-neutral-400" : "text-neutral-600"
                  }`}
                >
                  {index === 0 &&
                    "React, Next.js, TypeScript, Tailwind CSS, Redux, React Query"}
                  {index === 1 &&
                    "Node.js, Express, NestJS, Python, FastAPI, REST APIs, GraphQL"}
                  {index === 2 &&
                    "MongoDB, PostgreSQL, Redis, Docker, AWS, Git, CI/CD"}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2
            data-animate
            id="exp-header"
            className={`text-xs sm:text-sm uppercase tracking-widest mb-12 font-semibold transition-colors duration-500 ${
              visibleSections.has("exp-header") ? "visible" : ""
            } ${darkMode ? "text-neutral-500" : "text-neutral-500"}`}
          >
            Experience
          </h2>
          <div className="space-y-12 sm:space-y-16">
            {experience.map((exp, index) => (
              <div
                key={index}
                data-animate
                id={`exp-${index}`}
                className={`border-l-2 pl-8 sm:pl-10 transition-all duration-500 ${
                  visibleSections.has(`exp-${index}`) ? "visible" : ""
                } ${darkMode ? "border-neutral-800" : "border-neutral-300"}`}
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold mb-2">
                      {exp.role}
                    </h3>
                    <p
                      className={`font-medium transition-colors duration-300 ${
                        darkMode ? "text-neutral-400" : "text-neutral-600"
                      }`}
                    >
                      {exp.company}
                    </p>
                  </div>
                  <span
                    className={`text-sm mt-2 md:mt-0 font-medium transition-colors duration-300 ${
                      darkMode ? "text-neutral-500" : "text-neutral-500"
                    }`}
                  >
                    {exp.period}
                  </span>
                </div>
                <p
                  className={`mb-6 leading-relaxed text-sm sm:text-base transition-colors duration-300 ${
                    darkMode ? "text-neutral-300" : "text-neutral-700"
                  }`}
                >
                  {exp.description}
                </p>
                <ul className="space-y-3">
                  {exp.achievements.map((achievement, i) => (
                    <li
                      key={i}
                      className={`text-sm flex items-start gap-3 transition-colors duration-300 ${
                        darkMode ? "text-neutral-400" : "text-neutral-600"
                      }`}
                    >
                      <span
                        className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 transition-colors duration-300 ${
                          darkMode ? "bg-neutral-600" : "bg-neutral-400"
                        }`}
                      ></span>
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
        className={`py-20 sm:py-28 transition-colors duration-500 ${
          darkMode ? "bg-neutral-900/50" : "bg-white"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2
            data-animate
            id="proj-header"
            className={`text-xs sm:text-sm uppercase tracking-widest mb-12 font-semibold transition-colors duration-500 ${
              visibleSections.has("proj-header") ? "visible" : ""
            } ${darkMode ? "text-neutral-500" : "text-neutral-500"}`}
          >
            Selected Projects
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                data-animate
                id={`proj-${index}`}
                className={`group border p-8 rounded-2xl transition-all duration-500 hover:scale-[1.02] hover:-translate-y-1 ${
                  visibleSections.has(`proj-${index}`)
                    ? `visible stagger-${index + 1}`
                    : ""
                } ${
                  darkMode
                    ? "bg-neutral-900 border-neutral-800 hover:border-neutral-600"
                    : "bg-neutral-50 border-neutral-200 hover:border-neutral-400 hover:bg-white"
                }`}
              >
                <h3 className="text-lg sm:text-xl font-bold mb-3">
                  {project.title}
                </h3>
                <p
                  className={`text-sm mb-6 leading-relaxed transition-colors duration-300 ${
                    darkMode ? "text-neutral-400" : "text-neutral-600"
                  }`}
                >
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className={`text-xs px-3 py-1.5 rounded-full font-medium transition-colors duration-300 ${
                        darkMode
                          ? "bg-neutral-800 text-neutral-300"
                          : "bg-neutral-200 text-neutral-700"
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div
                  className={`flex gap-4 pt-4 border-t transition-colors duration-300 ${
                    darkMode ? "border-neutral-800" : "border-neutral-200"
                  }`}
                >
                  <a
                    href={project.link}
                    className={`text-sm flex items-center gap-1 font-medium transition-colors duration-300 ${
                      darkMode
                        ? "hover:text-neutral-300"
                        : "hover:text-neutral-700"
                    }`}
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live
                  </a>
                  <a
                    href={project.github}
                    className={`text-sm flex items-center gap-1 font-medium transition-colors duration-300 ${
                      darkMode
                        ? "hover:text-neutral-300"
                        : "hover:text-neutral-700"
                    }`}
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
      <section id="contact" className="py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2
            data-animate
            id="contact-header"
            className={`text-xs sm:text-sm uppercase tracking-widest mb-12 font-semibold transition-colors duration-500 ${
              visibleSections.has("contact-header") ? "visible" : ""
            } ${darkMode ? "text-neutral-500" : "text-neutral-500"}`}
          >
            Get in Touch
          </h2>
          <div className="max-w-2xl">
            <p
              data-animate
              id="contact-text"
              className={`text-2xl sm:text-3xl font-bold mb-12 leading-relaxed ${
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
                  text: "hello@example.com",
                  href: "mailto:hello@example.com",
                },
                {
                  icon: Github,
                  text: "github.com/username",
                  href: "https://github.com",
                },
                {
                  icon: Linkedin,
                  text: "linkedin.com/in/username",
                  href: "https://linkedin.com",
                },
              ].map((item, index) => (
                <a
                  key={index}
                  data-animate
                  id={`contact-${index}`}
                  href={item.href}
                  className={`flex items-center gap-4 p-6 border rounded-2xl transition-all duration-500 hover:scale-[1.02] ${
                    visibleSections.has(`contact-${index}`)
                      ? `visible stagger-${index + 1}`
                      : ""
                  } ${
                    darkMode
                      ? "border-neutral-800 hover:border-neutral-600 hover:bg-neutral-900"
                      : "border-neutral-200 hover:border-neutral-400 hover:bg-white"
                  } group`}
                >
                  <item.icon
                    className={`w-5 h-5 sm:w-6 sm:h-6 transition-colors duration-300 ${
                      darkMode
                        ? "text-neutral-600 group-hover:text-neutral-100"
                        : "text-neutral-400 group-hover:text-neutral-900"
                    }`}
                  />
                  <span
                    className={`text-sm sm:text-base font-medium transition-colors duration-300 break-all ${
                      darkMode
                        ? "text-neutral-400 group-hover:text-neutral-100"
                        : "text-neutral-600 group-hover:text-neutral-900"
                    }`}
                  >
                    {item.text}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className={`border-t py-8 sm:py-12 transition-colors duration-500 ${
          darkMode ? "border-neutral-800" : "border-neutral-200"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <p
            className={`text-xs sm:text-sm font-medium transition-colors duration-300 ${
              darkMode ? "text-neutral-500" : "text-neutral-500"
            }`}
          >
            © 2024 All rights reserved
          </p>
          <p
            className={`text-xs sm:text-sm font-medium transition-colors duration-300 ${
              darkMode ? "text-neutral-500" : "text-neutral-500"
            }`}
          >
            Designed & Built with React
          </p>
        </div>
      </footer>
    </div>
  );
}
