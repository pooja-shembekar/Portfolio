import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const skills = {
  Frontend: ["HTML", "CSS", "JavaScript", "React.js", "GSAP", "Responsive Design"],
  Backend: ["Node.js", "Express.js", "REST APIs"],
  Database: ["MongoDB", "MySQL"],
  Languages: ["Python", "JavaScript"],
  Tools: ["Git", "GitHub", "VS Code"],
};

const projects = [
  {
    number: "01",
    title: "AURA",
    category: "Fashion Website",
    description:
      "A modern and responsive fashion website designed to showcase trendy clothing and provide a smooth, engaging shopping experience.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/pooja-shembekar/Aura",
    accent: "fashion",
  },
  {
    number: "02",
    title: "TASK MANAGER",
    category: "Productivity Web App",
    description:
      "A responsive task management application that allows users to create, manage, update and delete tasks efficiently.",
    tech: ["HTML", "CSS", "JavaScript", "DOM", "Local Storage"],
    github: "https://github.com/pooja-shembekar/Task-Manager",
    accent: "task",
  },
];

function App() {
  const cursorRef = useRef(null);
  const cursorDotRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const cursor = cursorRef.current;
    const dot = cursorDotRef.current;

    const moveCursor = (event) => {
      gsap.to(cursor, {
        x: event.clientX,
        y: event.clientY,
        duration: 0.35,
        ease: "power3.out",
      });

      gsap.to(dot, {
        x: event.clientX,
        y: event.clientY,
        duration: 0.08,
      });
    };

    window.addEventListener("mousemove", moveCursor);

    const intro = gsap.timeline({
      defaults: {
        ease: "power4.out",
      },
    });

    intro
      .to(".hero-eyebrow", {
        opacity: 1,
        y: 0,
        duration: 0.7,
      })
      .to(
        ".hero-name-line",
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.12,
        },
        "-=.35"
      )
      .to(
        ".hero-role",
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
        },
        "-=.5"
      )
      .to(
        ".hero-description",
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
        },
        "-=.45"
      )
      .to(
        ".hero-buttons",
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
        },
        "-=.4"
      );

    gsap.to(".hero-circle", {
      rotate: 360,
      duration: 30,
      repeat: -1,
      ease: "none",
    });

    gsap.to(".hero-orb", {
      y: -20,
      x: 12,
      duration: 4,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    gsap.utils.toArray(".reveal").forEach((element) => {
      gsap.fromTo(
        element,
        {
          opacity: 0,
          y: 60,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 82%",
            once: true,
          },
        }
      );
    });

    gsap.utils.toArray(".skill-item").forEach((element, index) => {
      gsap.fromTo(
        element,
        {
          opacity: 0,
          y: 30,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          delay: index * 0.04,
          scrollTrigger: {
            trigger: ".skills-list",
            start: "top 78%",
            once: true,
          },
        }
      );
    });

    gsap.to(".scroll-progress", {
      width: "100%",
      ease: "none",
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.2,
      },
    });

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div ref={cursorRef} className="cursor" />
      <div ref={cursorDotRef} className="cursor-dot" />
      <div className="scroll-progress" />

      <header className="navbar">
        <a href="#home" className="logo">
          PS<span>.</span>
        </a>

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a href="#education" onClick={closeMenu}>Education</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>

        <a
          className="resume-button"
          href="/Pooja_Madhukar_Shembekar_Resume.pdf"
          target="_blank"
          rel="noreferrer"
        >
          Resume <span>↗</span>
        </a>

        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>
      </header>

      <main>
        {/* HERO */}
        <section className="hero" id="home">
          <div className="hero-background" />
          <div className="hero-orb" />

          <div className="hero-circle">
            <span>REACT · JAVASCRIPT · GSAP · NODE · MONGODB ·</span>
          </div>

          <div className="hero-content">
            <p className="hero-eyebrow">
              <span /> COMPUTER SCIENCE GRADUATE · 2026
            </p>

            <h1 className="hero-name">
              <span className="hero-name-mask">
                <span className="hero-name-line">POOJA</span>
              </span>

              <span className="hero-name-mask">
                <span className="hero-name-line accent-name">
                  MADHUKAR
                </span>
              </span>

              <span className="hero-name-mask">
                <span className="hero-name-line">SHEMBEKAR</span>
              </span>
            </h1>

            <div className="hero-role">
              <span>01</span>
              FULL-STACK WEB DEVELOPER
            </div>

            <p className="hero-description">
              I build responsive, user-friendly and modern web applications
              using JavaScript, React and the modern web ecosystem.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-button">
                Explore my work <span>↗</span>
              </a>

              <a href="#contact" className="secondary-button">
                Let's connect <span>↓</span>
              </a>
            </div>
          </div>

          <div className="hero-bottom">
            <span>BASED IN INDIA</span>
            <span>SCROLL TO EXPLORE ↓</span>
          </div>
        </section>

        {/* ABOUT */}
        <section className="section" id="about">
          <SectionHeader number="01" title="ABOUT ME" />

          <div className="about-layout reveal">
            <div>
              <p className="section-eyebrow">A LITTLE ABOUT ME</p>

              <h2>
                Learning.
                <br />
                Building.
                <br />
                <em>Growing.</em>
              </h2>
            </div>

            <div className="about-content">
              <p className="large-text">
                Hi, I’m Pooja, a Computer Science graduate passionate about
                learning new technologies and building practical solutions.
              </p>

              <p>
                I’m a quick learner and adaptable developer who enjoys turning
                ideas into clean, responsive and useful digital experiences.
                I’m currently focused on growing as a Full-Stack Web Developer
                and starting my professional journey.
              </p>

              <div className="about-stats">
                <div>
                  <strong>2026</strong>
                  <span>Graduation</span>
                </div>

                <div>
                  <strong>BE</strong>
                  <span>Computer Science</span>
                </div>

                <div>
                  <strong>02</strong>
                  <span>Projects</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section className="section skills-section" id="skills">
          <SectionHeader number="02" title="SKILLS" />

          <div className="section-intro reveal">
            <div>
              <p className="section-eyebrow">MY TOOLKIT</p>
              <h2>
                Technologies I
                <br />
                <em>work with.</em>
              </h2>
            </div>

            <p>
              A growing technical toolkit focused on full-stack web
              development and modern frontend experiences.
            </p>
          </div>

          <div className="skills-list">
            {Object.entries(skills).map(([category, items], index) => (
              <div className="skill-item" key={category}>
                <span className="skill-index">
                  0{index + 1}
                </span>

                <h3>{category}</h3>

                <div className="skill-tags">
                  {items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section className="section projects-section" id="projects">
          <SectionHeader number="03" title="PROJECTS" />

          <div className="section-intro reveal">
            <div>
              <p className="section-eyebrow">SELECTED WORK</p>

              <h2>
                Things I've
                <br />
                <em>built.</em>
              </h2>
            </div>

            <p>
              Practical projects where I applied frontend development,
              JavaScript logic, responsive design and user experience
              principles.
            </p>
          </div>

          <div className="projects-list">
            {projects.map((project) => (
              <ProjectCard key={project.number} project={project} />
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section className="section" id="experience">
          <SectionHeader number="04" title="EXPERIENCE" />

          <div className="experience-layout reveal">
            <div>
              <p className="section-eyebrow">CURRENT STATUS</p>

              <h2>
                Ready for my
                <br />
                <em>first opportunity.</em>
              </h2>
            </div>

            <div className="experience-card">
              <span className="experience-date">
                2026 · PRESENT
              </span>

              <h3>Fresher / Entry-Level Developer</h3>

              <p>
                I’m looking for an opportunity where I can apply my web
                development skills, learn from experienced professionals and
                contribute to real-world projects.
              </p>

              <div className="available">
                <span /> OPEN TO OPPORTUNITIES
              </div>
            </div>
          </div>
        </section>

        {/* EDUCATION */}
        <section className="section" id="education">
          <SectionHeader number="05" title="EDUCATION" />

          <div className="education-card reveal">
            <div className="education-year">
              2022
              <span>—</span>
              2026
            </div>

            <div className="education-main">
              <p className="section-eyebrow">
                BACHELOR OF ENGINEERING
              </p>

              <h2>
                Computer Science
                <br />
                & Engineering
              </h2>

              <p>
                Prof Ram Meghe College of Engineering and Management
              </p>
            </div>

            <div className="education-university">
              <span>UNIVERSITY</span>
              <strong>SGB Amravati University</strong>
            </div>
          </div>
        </section>

        {/* HIGHLIGHTS */}
        <section className="section" id="achievements">
          <SectionHeader number="06" title="HIGHLIGHTS" />

          <div className="highlights-grid reveal">
            <Highlight
              number="01"
              title="Project Driven"
              text="Building practical web applications and turning concepts into working products."
            />

            <Highlight
              number="02"
              title="Always Learning"
              text="Continuously exploring JavaScript, React, backend development and modern web animation."
            />

            <Highlight
              number="03"
              title="Growth Focused"
              text="Looking for my first professional opportunity to learn, contribute and grow."
            />
          </div>
        </section>

        {/* CONTACT */}
        <section className="section contact-section" id="contact">
          <SectionHeader number="07" title="CONTACT" />

          <div className="contact-content reveal">
            <p className="section-eyebrow">
              HAVE AN OPPORTUNITY?
            </p>

            <h2>
              Let's build
              <br />
              <em>something useful.</em>
            </h2>

            <a
              href="mailto:pooja.m.shembekar@gmail.com"
              className="contact-email"
            >
              pooja.m.shembekar@gmail.com
              <span>↗</span>
            </a>

            <div className="contact-links">
              <span>+91 72191 92368</span>

              <a
                href="https://github.com/pooja-shembekar"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>

              <a
                href="https://www.linkedin.com/in/pooja-shembekar-7a180821b/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>

              <a
                href="/Pooja_Madhukar_Shembekar_Resume.pdf"
                target="_blank"
                rel="noreferrer"
              >
                Resume ↗
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <span>© 2026 Pooja Madhukar Shembekar</span>

        <span>
          REACT · JAVASCRIPT · GSAP
        </span>

        <a href="#home">
          BACK TO TOP ↑
        </a>
      </footer>
    </>
  );
}

function SectionHeader({ number, title }) {
  return (
    <div className="section-number">
      <span>{number}</span>
      <b>/</b>
      {title}
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="project-card reveal">
      <div className={`project-preview ${project.accent}`}>
        <div className="preview-top">
          <span>{project.number}</span>
          <span>{project.category}</span>
        </div>

        <div className="preview-center">
          <span>PROJECT</span>
          <h3>{project.title}</h3>
          <p>VIEW PROJECT ↗</p>
        </div>

        <div className="preview-decoration" />
      </div>

      <div className="project-details">
        <div className="project-heading">
          <span>{project.number} / {project.category}</span>
          <h3>{project.title}</h3>
        </div>

        <div className="project-description">
          <p>{project.description}</p>

          <div className="project-bottom">
            <div className="project-tech">
              {project.tech.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

function Highlight({ number, title, text }) {
  return (
    <article>
      <span>{number}</span>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}

export default App;