import { useEffect, useRef } from 'react';
import styles from '../styles/components/Projects.module.scss';

const projects = [
  {
    icon: '🗂️',
    name: 'CodeTrack',
    type: 'Full-Stack Developer Workspace',
    date: 'Jun 2024',
    desc: 'A multi-tenant developer workspace platform with a Spring Boot REST API backend, Kanban board interface, and role-based access control — built for teams to manage tasks with full data isolation between workspaces.',
    highlights: [
      'Multi-tenant Spring Boot REST API with PostgreSQL and Spring Data JPA, ensuring 100% data isolation between organizational workspaces.',
      'Spring Security + BCrypt authentication with role-based access control for all backend endpoints.',
      'Interactive Kanban board using the native HTML5 Drag-and-Drop API — no external libraries.',
      'Vanilla JS + Tailwind CSS frontend consuming the backend API via asynchronous fetch requests.',
    ],
    tech: ['Java', 'Spring Boot', 'PostgreSQL', 'Spring Security', 'Spring Data JPA', 'JavaScript', 'Tailwind CSS', 'HTML/CSS'],
    github: 'https://github.com',
  },
  {
    icon: '🧠',
    name: 'PrepMaster',
    type: 'Technical Interview Preparation Platform',
    date: 'March 2025',
    desc: 'A full-stack interview prep platform with JWT authentication, spaced repetition scheduling, and a terminal-inspired UI — helping developers systematically prepare for technical interviews using proven learning science.',
    highlights: [
      'Implemented the SM-2 spaced repetition algorithm in Java to auto-schedule question reviews based on user performance and dynamic ease factor adjustments.',
      'RESTful APIs with Spring Security and Hibernate ORM managing CRUD operations for 1000+ questions with PostgreSQL ENUM types and foreign key relationships.',
      'JWT-based authentication with role-based access control and real-time statistics dashboard.',
      'Responsive vanilla JS + HTML5/CSS3 UI with 3D CSS animations and interactive flashcards — 95%+ code coverage, zero external JS frameworks.',
    ],
    tech: ['Java 17', 'Spring Boot 3.2', 'PostgreSQL', 'Hibernate/JPA', 'Spring Security', 'JWT', 'JavaScript ES6+', 'HTML5/CSS3'],
    github: 'https://github.com',
  },
];

export default function Projects() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('in-view');
        });
      },
      { threshold: 0.1 }
    );
    const el = sectionRef.current;
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className={styles.projects}>
      <div className="container">
        <div ref={sectionRef} className="section-fade">
          <div className={styles.header}>
            <div>
              <p className="section-tag">Personal Projects</p>
              <h2 className="section-title">
                Things I've <span>Built</span>
              </h2>
            </div>
          </div>

          <div className={styles.grid}>
            {projects.map((project, i) => (
              <div key={i} className={styles.card}>
                <div className={styles.cardGlow} />
                <div className={styles.cardTop}>
                  <div className={styles.projectIcon}>{project.icon}</div>
                  <div className={styles.links}>
                    <a href={project.github} target="_blank" rel="noreferrer" className={styles.linkBtn} title="GitHub">
                      ⌥
                    </a>
                  </div>
                </div>

                <h3 className={styles.projectName}>{project.name}</h3>
                <p className={styles.projectType}>{project.type} · {project.date}</p>
                <p className={styles.desc}>{project.desc}</p>

                <ul className={styles.highlights}>
                  {project.highlights.map((h, j) => (
                    <li key={j}>{h}</li>
                  ))}
                </ul>

                <div className={styles.techStack}>
                  {project.tech.map((t) => (
                    <span key={t} className={styles.tech}>{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}