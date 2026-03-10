"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const navigation = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "landing-demos", label: "Landing Demos" },
  { id: "forms", label: "Forms" },
  { id: "ui-components", label: "UI Components" },
  { id: "contact", label: "Contact" },
];

const projectCards = [
  {
    eyebrow: "Landing Demo",
    title: "Bold launch pages",
    description:
      "High-contrast hero sections, layered motion, and product storytelling tuned for desktop and mobile.",
  },
  {
    eyebrow: "Forms",
    title: "Conversion-focused flows",
    description:
      "Inquiry, booking, and lead forms with clear hierarchy, input feedback, and stronger completion UX.",
  },
  {
    eyebrow: "Components",
    title: "Essential UI systems",
    description:
      "Reusable cards, content blocks, testimonials, stat groups, and navigation patterns ready for scaling.",
  },
];

function scrollToSection(sectionId: string, headerOffset = 0) {
  const element = document.getElementById(sectionId);
  if (!element) return;

  const elementTop = element.getBoundingClientRect().top + window.scrollY;
  const targetTop = Math.max(elementTop - headerOffset, 0);

  window.scrollTo({ top: targetTop, behavior: "smooth" });
}

export function PortfolioShowcase() {
  const [activeSection, setActiveSection] = useState("home");
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const sections = navigation
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section instanceof HTMLElement);

    if (!sections.length) return;

    const updateActiveSection = () => {
      const headerHeight = headerRef.current?.offsetHeight ?? 0;
      const activationLine = window.scrollY + headerHeight + 140;

      let currentSection = sections[0].id;

      for (const section of sections) {
        if (section.offsetTop <= activationLine) {
          currentSection = section.id;
        } else {
          break;
        }
      }

      setActiveSection(currentSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  return (
    <main className="portfolio-shell">
      {/* <div className="portfolio-orb portfolio-orb-a" /> */}
      <div className="portfolio-orb portfolio-orb-b" />

      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-4 px-3 py-3 sm:px-6 sm:py-4 lg:flex-row lg:gap-6 lg:px-8 lg:py-8">
        <div className="order-1 min-w-0 flex-1 lg:order-2">
          <header ref={headerRef} className="portfolio-header">
            <nav aria-label="Section navigation" className="header-nav">
              {navigation.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    scrollToSection(item.id, (headerRef.current?.offsetHeight ?? 0) + 24)
                  }
                  className={activeSection === item.id ? "nav-pill is-active" : "nav-pill"}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </header>

          <div className="space-y-4 pb-10 lg:space-y-5">
            <motion.section
              id="home"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="content-panel hero-panel"
            >
              <div className="hero-copy">
                <p className="hero-kicker">Saba&apos;s portfolio</p>
                <h2 className="hero-title">
                  I design and build modern portfolio experiences for products, demos, and
                  polished frontend presentation.
                </h2>
                <p className="hero-description">
                  This layout uses a sticky profile sidebar, a sticky section header, and
                  scroll-aware navigation so the active item updates as users move through the
                  page.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <button
                    className="btn-primary"
                    onClick={() =>
                      scrollToSection("landing-demos", (headerRef.current?.offsetHeight ?? 0) + 24)
                    }
                  >
                    My works
                  </button>
                  <button
                    className="btn-ghost"
                    onClick={() =>
                      scrollToSection("about", (headerRef.current?.offsetHeight ?? 0) + 24)
                    }
                  >
                    Discover more
                  </button>
                </div>
              </div>

              <div className="hero-sphere" aria-hidden="true">
                <div className="hero-sphere-ring" />
              </div>
            </motion.section>

            <motion.section
              id="about"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="content-panel section-grid"
            >
              <div>
                <p className="section-label">About</p>
                <h3 className="section-heading">Built to feel like a real personal brand site</h3>
              </div>
              <p className="section-body">
                The structure is intentionally editorial instead of generic: dark atmosphere,
                sticky navigation, controlled spacing, and clear sections for demos, forms, and
                future component showcases.
              </p>
            </motion.section>

            <motion.section
              id="landing-demos"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="content-panel"
            >
              <p className="section-label">Landing demos</p>
              <div className="section-intro">
                <h3 className="section-heading">Sections ready for showcase content</h3>
                <p className="section-body">
                  Replace these cards with your real demo thumbnails, screenshots, or featured
                  client work later.
                </p>
              </div>
              <div className="card-grid">
                {projectCards.map((card) => (
                  <article key={card.title} className="showcase-card">
                    <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">
                      {card.eyebrow}
                    </p>
                    <h4 className="mt-4 text-2xl font-semibold text-[var(--heading)]">
                      {card.title}
                    </h4>
                    <p className="mt-4 text-sm leading-7 text-[var(--text-soft)]">
                      {card.description}
                    </p>
                  </article>
                ))}
              </div>
            </motion.section>

            <motion.section
              id="forms"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="content-panel section-grid"
            >
              <div>
                <p className="section-label">Forms</p>
                <h3 className="section-heading">Place your inquiry and lead capture layouts here</h3>
              </div>
              <p className="section-body">
                This section is already in the navigation and active-state system, so you can add
                form components later without changing the layout logic.
              </p>
            </motion.section>

            <motion.section
              id="ui-components"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="content-panel section-grid"
            >
              <div>
                <p className="section-label">UI components</p>
                <h3 className="section-heading">Reserved for essential reusable pieces</h3>
              </div>
              <p className="section-body">
                Add testimonials, pricing cards, FAQ blocks, sliders, tabs, or any essential UI
                component set here when you are ready.
              </p>
            </motion.section>

            <motion.section
              id="contact"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="content-panel contact-panel"
            >
              <div>
                <p className="section-label">Contact</p>
                <h3 className="section-heading">Need a portfolio or landing page refresh?</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                <a className="btn-primary" href="mailto:saba@example.com">
                  Email Saba
                </a>
                <a className="btn-ghost" href="https://github.com" target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </div>
            </motion.section>
          </div>
        </div>

        <aside className="portfolio-sidebar order-2 lg:order-1 lg:sticky lg:top-8 lg:h-[calc(100vh-4rem)] lg:w-[300px] lg:flex-none">
          <div className="sidebar-card">
            <div className="sidebar-avatar">
              <div className="sidebar-avatar-glow" />
              <div className="sidebar-avatar-art" aria-hidden="true">
                SW
              </div>
            </div>

            <div className="mt-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-[var(--text-muted)]">
                Frontend portfolio
              </p>
              <h1 className="mt-3 text-3xl font-semibold leading-none text-[var(--heading)]">
                Saba
                <br />
                Walker
              </h1>
              <p className="mt-4 max-w-[18rem] text-sm leading-7 text-[var(--text-soft)]">
                Product-focused frontend developer building landing pages, portfolio sites,
                forms, and reusable UI sections.
              </p>
            </div>

            <div className="sidebar-meta">
              <div>
                <span>Based in</span>
                <strong>Tehran, Iran</strong>
              </div>
              <div>
                <span>Availability</span>
                <strong>Freelance, contract</strong>
              </div>
            </div>

            <button
              className="btn-primary mt-6 w-full"
              onClick={() =>
                scrollToSection("contact", (headerRef.current?.offsetHeight ?? 0) + 24)
              }
            >
              Let&apos;s work together
            </button>
          </div>
        </aside>
      </div>
    </main>
  );
}
