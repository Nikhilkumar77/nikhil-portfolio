import { useEffect, useRef } from 'react';
import styles from '../styles/components/Experience.module.scss';

const education = [
  {
    school: 'Cochin University of Science and Technology',
    degree: 'BTech Computer Science',
    meta: ['2021 – 2025', 'CGPA: 7.9'],
  },
  {
    school: 'Vidya Niketan, Patna',
    degree: '12th — CBSE Board',
    meta: ['2021', '72.6%'],
  },
  {
    school: 'Don Bosco Academy, Patna',
    degree: '10th — ICSE Board',
    meta: ['2017', '92.4%'],
  },
];

export default function Experience() {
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
    <section id="experience" className={styles.experience}>
      <div className="container">
        <div ref={sectionRef} className={`${styles.inner} section-fade`}>
          {/* Left — Education */}
          <div className={styles.sideContent}>
            <p className="section-tag">Education</p>
            <h2 className="section-title" style={{ marginBottom: '2rem' }}>
              Academic<br /><span>Background</span>
            </h2>
            {education.map((edu, i) => (
              <div key={i} className={styles.educationCard}>
                <div className={styles.school}>{edu.school}</div>
                <div className={styles.degree}>{edu.degree}</div>
                <div className={styles.eduMeta}>
                  {edu.meta.map((m, j) => <span key={j}>{m}</span>)}
                </div>
              </div>
            ))}
          </div>

          {/* Right — Work Experience */}
          <div>
            <p className="section-tag">Experience</p>
            <h2 className="section-title" style={{ marginBottom: '2.5rem' }}>
              Work<br /><span>Experience</span>
            </h2>

            <div className={styles.timelineWrap}>
              <div className={styles.timelineItem}>
                <div className={styles.dot}>🪁</div>
                <div className={styles.card}>
                  <div className={styles.cardTop}>
                    <span className={styles.company}>Kites Software</span>
                    <span className={styles.period}>May 2024 – Jun 2024</span>
                  </div>
                  <div className={styles.role}>Software Engineer Intern · Kochi</div>
                  <ul className={styles.bullets}>
                    <li>
                      Developed and maintained web applications using HTML, CSS, JavaScript, React, and Node.js.
                    </li>
                    <li>
                      Built and integrated RESTful APIs for seamless data exchange between frontend and backend systems.
                    </li>
                    <li>
                      Worked with MongoDB for efficient data storage and retrieval operations.
                    </li>
                    <li>
                      Collaborated with senior developers on debugging and performance optimization.
                    </li>
                  </ul>
                  <div className={styles.tags}>
                    {['React', 'Node.js', 'MongoDB', 'REST API', 'HTML/CSS'].map((t) => (
                      <span key={t} className={styles.tag}>{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
