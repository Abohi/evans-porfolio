import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Download,
  Mail,
  MapPin,
  Menu,
  Phone,
  Send,
  LoaderCircle,
  X,
} from "lucide-react";
import portraitImage from "./assets/images/evans-hero.png";
import aboutPortrait from "./assets/images/evans-about.png";
import dartIcon from "./assets/icons/dart/dart.svg";
import kotlinIcon from "./assets/icons/kotlin/kotlin.svg";
import javaIcon from "./assets/icons/java/java.svg";
import pythonIcon from "./assets/icons/python/python.svg";
import moniebookImage from "./assets/images/projects/moniebook-register.jpeg";
import pouchiiImage from "./assets/images/projects/pouchii-schools.jpeg";
import vecappImage from "./assets/images/projects/vecapp.jpeg";
import timartImage from "./assets/images/projects/timart.jpeg";
import cpcompassImage from "./assets/images/projects/cpcompass.jpeg";
import askHannahImage from "./assets/images/projects/ask-hannah.jpeg";
import viewAllArrow from "./assets/icons/projects/view-all-arrow.svg";
import linkedinIcon from "./assets/icons/social/linkedin.svg";
import githubIcon from "./assets/icons/social/github.svg";

const navItems = ["Work", "Projects", "About", "Blog"];

const moniebookStores = {
  play: "https://play.google.com/store/apps/details?id=com.moniepoint.moniebook",
  app: "https://apps.apple.com/ng/app/moniebook-register/id6749378354",
};

const pouchiiStores = {
  play: "https://play.google.com/store/apps/details?id=com.pouchii.schools.app&hl=en&gl=NG",
  app: "https://apps.apple.com/ng/app/pouchii-schools/id6463789597",
};

const vecappStores = {
  play: "https://play.google.com/store/apps/details?id=com.vecapp.vecapp",
  app: "https://apps.apple.com/ng/app/vecapp/id1595165882",
};

const timartStores = {
  play: "https://play.google.com/store/apps/details?id=com.quicktelsolution.quick_manager",
  app: "https://apps.apple.com/ng/app/timart-business-app/id1553915442",
};

const cpcompassStores = {
  play: "https://play.google.com/store/apps/details?id=com.comerciopartners.compass.development",
  app: "https://apps.apple.com/ng/app/cpcompass/id1553691031",
};

const askHannahStores = {
  play: "https://apps.apple.com/ng/app/ask-hannah/id6462920778",
  app: "https://apps.apple.com/ng/app/ask-hannah/id6462920778",
};

function getProjectStoreUrl(stores: { play: string; app: string }) {
  if (typeof navigator === "undefined") return stores.play;
  return /iPad|iPhone|iPod|Macintosh/.test(navigator.userAgent)
    ? stores.app
    : stores.play;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [allProjectsOpen, setAllProjectsOpen] = useState(
    window.location.hash === "#projects",
  );
  const [isSending, setIsSending] = useState(false);
  const [formStatus, setFormStatus] = useState<"idle" | "success" | "error">(
    "idle",
  );

  const handleContactSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSending(true);
    setFormStatus("idle");

    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const subject = String(data.get("subject") ?? "");
    const message = String(data.get("message") ?? "");

    const mailSubject = encodeURIComponent(subject);
    const mailBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`,
    );

    await new Promise((resolve) => window.setTimeout(resolve, 700));
    window.location.href = `mailto:abohievanson@gmail.com?subject=${mailSubject}&body=${mailBody}`;

    setIsSending(false);
    setFormStatus("success");
    form.reset();
  };

  useEffect(() => {
    const syncProjectsRoute = () => {
      setAllProjectsOpen(window.location.hash === "#projects");
    };

    syncProjectsRoute();
    window.addEventListener("hashchange", syncProjectsRoute);
    return () => window.removeEventListener("hashchange", syncProjectsRoute);
  }, []);

  const openAllProjects = () => {
    window.location.hash = "projects";
  };

  const closeAllProjects = () => {
    window.history.pushState({}, "", window.location.pathname);
    setAllProjectsOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (allProjectsOpen) {
    return (
      <main className="all-projects-page">
        <div className="all-projects-container">
          <header className="all-projects-header">
            <button
              type="button"
              onClick={closeAllProjects}
              aria-label="Back to portfolio"
            >
              ← BACK
            </button>
            <h1>ALL PROJECTS</h1>
          </header>
          <div className="all-projects-grid">
            {[
              {
                title: "MonieBook Register",
                subtitle: "The Smart Casheir POS app",
                description:
                  "Turn your phone or tablet into a complete Point of Sale system with Moniebook Register.",
                image: moniebookImage,
                stores: moniebookStores,
                technologies: ["Dart", "Java", "Kotlin"],
              },
              {
                title: "Pouchii Schools",
                subtitle: "Digital wallet mobile app",
                description:
                  "Pouchii Schools is a digital wallet mobile app that provides a seamless way to manage your money.",
                image: pouchiiImage,
                stores: pouchiiStores,
                technologies: ["Dart"],
              },
              {
                title: "VecApp",
                subtitle: "Discipleship and church operations",
                description:
                  "VecApp is a unified system for purposeful discipleship, guest registration, congregation management and church operations.",
                image: vecappImage,
                stores: vecappStores,
                technologies: ["Dart"],
              },
              {
                title: "Timart App",
                subtitle: "Business management app",
                description:
                  "Timart is an all-in-one business management app for inventory, sales, staff and finances.",
                image: timartImage,
                stores: timartStores,
                technologies: ["Dart"],
              },
              {
                title: "CPCompass",
                subtitle: "Personal finance and budgeting",
                description:
                  "Managing your finances and planning a budget can be tough, but CPCompass makes it easy. Save towards goals such as education, housing and travel, with complete control over your investments.",
                image: cpcompassImage,
                stores: cpcompassStores,
                technologies: ["Dart", "Kotlin"],
              },
              {
                title: "Ask Hannah",
                subtitle: "AI-powered business chatbot",
                description:
                  "The chatbot is tailored to meet the needs of small and medium-sized enterprises. As an SME owner, navigating the dynamic business landscape can be overwhelming. askHannah empowers you with instant business solutions, expert marketing advice and data-driven insights personalized to your industry and goals.",
                image: askHannahImage,
                stores: askHannahStores,
                technologies: ["Dart", "Kotlin"],
              },
            ].map((project) => (
              <article className="all-project-card" key={project.title}>
                <button
                  className="all-project-image-button"
                  type="button"
                  onClick={() =>
                    window.open(
                      getProjectStoreUrl(project.stores),
                      "_blank",
                      "noopener,noreferrer",
                    )
                  }
                  aria-label={`Open ${project.title} app store page`}
                >
                  <img
                    src={project.image}
                    alt={`${project.title} app preview`}
                  />
                </button>
                <div className="all-project-copy">
                  <h2>{project.title}</h2>
                  <p className="all-project-subtitle">{project.subtitle}</p>
                  <p className="all-project-description">
                    {project.description}
                  </p>
                  <div className="all-project-tags">
                    {project.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>
                  <button
                    className="all-project-link"
                    type="button"
                    onClick={() =>
                      window.open(
                        getProjectStoreUrl(project.stores),
                        "_blank",
                        "noopener,noreferrer",
                      )
                    }
                  >
                    [SEE APP] <ArrowUpRight size={16} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
    );
  }

  return (
    <>
      <main className="hero-shell">
        <div className="glow glow-cyan" />
        <div className="glow glow-purple" />
        <div className="glow glow-green" />

        <div className="hero-container">
          <header className="nav-wrap">
            <nav className="navbar" aria-label="Primary navigation">
              <a className="brand" href="#top" aria-label="Evans Abohi home">
                <span className="brand-mark">
                  <span className="brand-e">E</span>
                  <span className="brand-a">A</span>
                </span>
                <span className="brand-name">EVANS ABOHI</span>
              </a>

              <div className="nav-links">
                {navItems.map((item, index) => (
                  <a
                    className={`nav-link${index === 0 ? " active" : ""}`}
                    href={`#${item.toLowerCase()}`}
                    key={item}
                  >
                    {item}
                  </a>
                ))}
              </div>

              <div className="nav-action-wrap">
                <a className="talk-btn" href="#contact">
                  Let’s talk <ArrowUpRight size={16} />
                </a>
              </div>

              <button
                className="mobile-menu-button"
                type="button"
                aria-label={
                  menuOpen ? "Close navigation menu" : "Open navigation menu"
                }
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((open) => !open)}
              >
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </nav>
          </header>

          <section className="hero-main" id="top">
            <div className="hero-copy">
              <div className="availability">
                <span className="status-dot" />
                AVAILABLE FOR OPPORTUNITIES
              </div>

              <h1>Hi, I'm Evans.</h1>
              <p className="hero-title">Senior Software Engineer</p>
              <p className="hero-specialty">
                Mobile Engineering · Backend Development · AI Engineering
              </p>
              <p className="hero-description">
                Building reliable software across mobile,
                <br />
                backend systems and emerging AI-powered
                <br />
                applications.
              </p>

              <div className="hero-actions">
                <button
                  className="primary-btn"
                  type="button"
                  onClick={openAllProjects}
                >
                  Projects <ArrowUpRight size={18} />
                </button>
                <a
                  className="secondary-btn"
                  href="/cv/Evans-Abohi-Software-Resume.pdf"
                  download
                >
                  Download CV <Download size={16} />
                </a>
              </div>
            </div>

            <aside className="portrait" aria-label="Evans Abohi portrait">
              <div className="portrait-card">
                <img
                  className="portrait-img"
                  src={portraitImage}
                  alt="Evans Abohi"
                />

                <div className="code-stack" aria-hidden="true">
                  <Code2 className="code-icon" size={24} />
                  <div className="code-words">
                    <span>BUILD.</span>
                    <span>SECURE</span>
                    <span>DEPLOY</span>
                  </div>
                </div>

                <a
                  className="download-icon"
                  href="/cv/Evans-Abohi-Software-Resume.pdf"
                  download
                  aria-label="Download Evans Abohi's CV"
                >
                  <Download size={18} />
                </a>

                <div className="portrait-caption">
                  <div className="availability">
                    <span className="status-dot" /> AVAILABLE
                  </div>
                  <p>Open to exciting opportunities</p>
                </div>
              </div>
            </aside>

            <div className="tech-strip" aria-label="Core technologies">
              <div className="tech-item">
                <img src={dartIcon} alt="" />
                <span>DART</span>
              </div>
              <div className="tech-item">
                <img src={kotlinIcon} alt="" />
                <span>KOTLIN</span>
              </div>
              <div className="tech-item">
                <img src={javaIcon} alt="" />
                <span>JAVA</span>
              </div>
              <div className="tech-item">
                <img src={pythonIcon} alt="" />
                <span>PYTHON</span>
              </div>
            </div>

            <a
              className="scroll-cue"
              href="#work"
              aria-label="Scroll to explore"
            >
              <span>SCROLL TO EXPLORE</span>
              <ArrowDown size={18} />
            </a>
          </section>
        </div>
      </main>

      <section className="featured-projects" id="work">
        <div className="featured-container">
          <header className="featured-heading">
            <h2>Featured Projects</h2>
            <p>
              A selection of projects that demonstrate my expertise in
              full-stack development and modern DevOps practices.
            </p>
          </header>

          <div className="project-grid">
            <article
              className="project-card"
              onClick={() =>
                window.open(
                  getProjectStoreUrl(moniebookStores),
                  "_blank",
                  "noopener,noreferrer",
                )
              }
            >
              <div className="project-copy">
                <h3>MonieBook Register</h3>
                <p className="project-subtitle">The Smart Casheir POS app</p>
                <p className="project-description">
                  Turn your phone or tablet into a complete Point of Sale (POS)
                  system with Moniebook Register, the cashier-facing companion
                  of moniebook POS software. Designed for small shops, growing
                  retailers, and large businesses, it helps you record sales,
                  manage payments, and serve customers faster.
                </p>
                <div className="project-tags" aria-label="Technologies">
                  <span>Dart</span>
                  <span>Java</span>
                  <span>Kotlin</span>
                </div>
                <a
                  className="project-link"
                  href={getProjectStoreUrl(moniebookStores)}
                  target="_blank"
                  rel="noreferrer"
                >
                  [SEE APP] <ArrowUpRight size={16} />
                </a>
              </div>
              <img
                className="project-image moniebook-image"
                src={moniebookImage}
                alt="MonieBook Register payment split screen"
              />
            </article>

            <article
              className="project-card"
              onClick={() =>
                window.open(
                  getProjectStoreUrl(pouchiiStores),
                  "_blank",
                  "noopener,noreferrer",
                )
              }
            >
              <div className="project-copy">
                <h3>Pouchii Schools</h3>
                <p className="project-subtitle">Digital wallet mobile app</p>
                <p className="project-description">
                  Pouchii schools is a digital wallet mobile app that provides
                  you with a seamless way to manage your money.
                </p>
                <div className="project-tags" aria-label="Technologies">
                  <span>Dart</span>
                  <span>Java</span>
                  <span>Kotlin</span>
                </div>
                <a
                  className="project-link"
                  href={getProjectStoreUrl(pouchiiStores)}
                  target="_blank"
                  rel="noreferrer"
                >
                  [SEE APP] <ArrowUpRight size={16} />
                </a>
              </div>
              <img
                className="project-image pouchii-image"
                src={pouchiiImage}
                alt="Pouchii Schools reliable finance app screen"
              />
            </article>
          </div>

          <button
            className="view-all-btn"
            type="button"
            onClick={openAllProjects}
          >
            VIEW ALL <img src={viewAllArrow} alt="" />
          </button>
        </div>
      </section>

      <section className="core-skills" id="skills">
        <div className="core-skills-container">
          <header className="core-skills-heading">
            <h2>CORE TECHNICAL SKILLS</h2>
            <p>
              Comprehensive expertise across modern development stack with focus
              on scalable mobile applications
            </p>
          </header>

          <div className="skills-canvas">
            <div className="skill-glow skill-glow-green" />
            <div className="skill-glow skill-glow-cyan" />

            <div className="skill-node node-language">
              <span className="node-index">01</span>
              <span className="node-status">
                <i /> ACTIVE
              </span>
              <h3>LANGUAGE</h3>
              <ul>
                <li>DART</li>
                <li>KOTLIN</li>
                <li>JAVA</li>
              </ul>
            </div>

            <div className="skill-node node-mobile">
              <span className="node-index">02</span>
              <span className="node-status">
                <i /> ACTIVE
              </span>
              <h3>MOBILE DEVELOPMENT</h3>
              <ul>
                <li>FLUTTER</li>
                <li>ANDROID SDK</li>
                <li>JETPACK COMPOSE</li>
              </ul>
            </div>

            <div className="skill-node node-backend">
              <span className="node-index">03</span>
              <span className="node-status">
                <i /> ACTIVE
              </span>
              <h3>BACKEND &amp; PERSISTANCE</h3>
              <ul>
                <li>SPRING BOOT</li>
                <li>JPA</li>
                <li>HIBERNATE (ORM)</li>
              </ul>
            </div>

            <div className="skill-node node-apis">
              <span className="node-index">05</span>
              <span className="node-status">
                <i /> ACTIVE
              </span>
              <h3>APIs &amp; DATA INTEGRATION</h3>
              <ul>
                <li>REST API INTEGRATION</li>
                <li>GRAPHQL</li>
                <li>DIO</li>
              </ul>
            </div>

            <div className="skill-node node-platform">
              <span className="node-index">06</span>
              <span className="node-status">
                <i /> ACTIVE
              </span>
              <h3>PLATFORM INTEGRATION</h3>
              <ul>
                <li>PAYMENT SDKs</li>
                <li>POS INTEGRATION</li>
                <li>METHOD CHANNEL</li>
              </ul>
            </div>

            <div className="skill-node node-testing">
              <span className="node-index">07</span>
              <span className="node-status">
                <i /> ACTIVE
              </span>
              <h3>TESTING</h3>
              <ul>
                <li>UNIT TESTING</li>
                <li>INTEGRATION TESTING</li>
                <li>MOCKK</li>
              </ul>
            </div>

            <svg
              className="skill-connectors"
              viewBox="0 0 1200 927"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <g className="connector-lines">
                {/* Figma frame coordinates */}
                <line x1="259" y1="102" x2="340" y2="102" />
                <line x1="600" y1="102" x2="705" y2="102" />

                <line x1="858" y1="167" x2="858" y2="251" />
                <line x1="858" y1="381" x2="858" y2="473" />
                <line x1="858" y1="603" x2="858" y2="693" />

                <line x1="263" y1="104" x2="328" y2="104" />
                <line x1="623" y1="97" x2="688" y2="97" />
                <line x1="858.096" y1="178.007" x2="858.096" y2="243.021" />
                <line x1="858.192" y1="390.015" x2="858.192" y2="455.029" />
                <line x1="860.438" y1="615.034" x2="860.438" y2="680.066" />

                <line x1="133" y1="181" x2="603" y2="549.595" />
              </g>
              <g className="connector-dots">
                <circle cx="279" cy="102" r="3" />
                <circle cx="320" cy="102" r="3" />
                <circle cx="620" cy="102" r="3" />
                <circle cx="685" cy="102" r="3" />
                <circle cx="858" cy="167" r="3" />
                <circle cx="858" cy="251" r="3" />
                <circle cx="858" cy="381" r="3" />
                <circle cx="858" cy="473" r="3" />
                <circle cx="858" cy="603" r="3" />
                <circle cx="858" cy="693" r="3" />
              </g>
            </svg>
          </div>
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="about-container">
          <header className="about-heading">
            <p className="about-eyebrow">BEYOND THE WORK</p>
            <h2>
              Building reliable software across mobile, backend systems and
              emerging AI-powered applications.
            </h2>
          </header>

          <div className="about-layout">
            <div className="about-visual">
              <div className="about-photo-glow" />
              <img
                className="about-photo"
                src={aboutPortrait}
                alt="Evans Sunny Abohi"
              />
              <div className="about-meta">
                <p>BASED IN</p>
                <strong>Nigeria</strong>
              </div>
              <div className="about-focus">
                <p>FOCUS</p>
                <strong>
                  Mobile Engineering · Backend Development · AI Engineering
                </strong>
              </div>

              <div className="about-photo-node" aria-hidden="true">
                <span />
              </div>
            </div>

            <article className="about-copy">
              <p>
                Evans Sunny Abohi, is a Senior Software Engineer with 8+ years
                of experience building production-grade software, primarily
                across Android and iOS.
              </p>
              <p>
                My core expertise is in Flutter, Dart, Kotlin and Java. I have
                worked across fintech, POS, payment systems, business management
                and enterprise applications, contributing to products with over
                50,000 combined downloads on Google Play and the Apple App
                Store.
              </p>
              <p>
                Throughout my career, I have worked on building and maintaining
                mobile applications across fintech, POS and enterprise
                environments. I have made architectural decisions using Clean
                Architecture and SOLID principles, implemented complex
                application workflows, integrated third-party APIs and payment
                SDKs, and written tests to improve application reliability. I
                have also collaborated with backend engineers on enterprise
                integrations, gaining practical exposure to technologies such as
                Spring Boot and Hibernate.
              </p>
              <p>
                I am currently expanding my backend engineering capabilities
                with Spring Boot, JPA and Hibernate, deepening my understanding
                of server-side development and enterprise systems.
              </p>
              <p>
                I enjoy solving complex engineering problems, understanding how
                systems work internally and building reliable software that
                delivers real business value.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-glow contact-glow-left" />
        <div className="contact-glow contact-glow-center" />
        <div className="contact-glow contact-glow-right" />

        <div className="contact-container">
          <header className="contact-heading">
            <h2>Let&apos;s Work Together</h2>
            <p>
              Ready to bring your next project to life? Let&apos;s discuss how
              my expertise in full-stack development
            </p>
          </header>

          <div className="contact-layout">
            <div className="contact-details">
              <a className="contact-card" href="mailto:abohievanson@gmail.com">
                <Mail size={22} aria-hidden="true" />
                <div>
                  <strong>Email</strong>
                  <span>abohievanson@gmail.com</span>
                </div>
              </a>
              <a className="contact-card" href="tel:+2348161230058">
                <Phone size={22} aria-hidden="true" />
                <div>
                  <strong>Phone</strong>
                  <span>08161230058</span>
                </div>
              </a>
              <div className="contact-card">
                <MapPin size={22} aria-hidden="true" />
                <div>
                  <strong>Location</strong>
                  <span>Lagos, Nigeria</span>
                </div>
              </div>

              <div className="social-links" aria-label="Social links">
                <span>Socials:</span>
                <a
                  href="https://www.linkedin.com/in/evans-abohi-41354a167/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  <img src={linkedinIcon} alt="" />
                </a>
                <a
                  href="https://github.com/abohi"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                >
                  <img src={githubIcon} alt="" />
                </a>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleContactSubmit}>
              <h3>Send Message</h3>
              <div className="contact-form-grid">
                <div className="contact-fields">
                  <div className="contact-name-row">
                    <label>
                      <span className="sr-only">Your Name</span>
                      <input name="name" placeholder="Your Name" required />
                    </label>
                    <label>
                      <span className="sr-only">Your Email</span>
                      <input
                        name="email"
                        type="email"
                        placeholder="Your Email"
                        required
                      />
                    </label>
                  </div>
                  <label>
                    <span className="sr-only">Subject</span>
                    <input name="subject" placeholder="Subject" required />
                  </label>
                  <label>
                    <span className="sr-only">Your Message</span>
                    <textarea
                      name="message"
                      placeholder="Your Message"
                      required
                    />
                  </label>
                </div>
                <button type="submit" disabled={isSending}>
                  {isSending ? (
                    <>
                      <LoaderCircle className="loading-spinner" size={17} />{" "}
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={17} /> Send Message
                    </>
                  )}
                </button>
                {formStatus === "success" && (
                  <p className="form-status success">
                    Your email app should open with the prepared message.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>

      {menuOpen && (
        <div className="mobile-nav-panel">
          {navItems.map((item) => (
            <a
              href={`#${item.toLowerCase()}`}
              key={item}
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}
          <a
            className="mobile-talk"
            href="#contact"
            onClick={() => setMenuOpen(false)}
          >
            Let’s talk
          </a>
        </div>
      )}
    </>
  );
}

export default App;
