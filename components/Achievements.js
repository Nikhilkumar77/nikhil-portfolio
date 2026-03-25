import { useEffect, useRef } from 'react';
import styles from '../styles/components/Achievements.module.scss';

const achievements = [
  {
    icon: '🏆',
    title: 'UNSTOP 2023 Winter Hackathon Finalist',
    sub: 'Selected as a finalist from hundreds of participants nationwide.',
  },
  {
    icon: '🇮🇳',
    title: 'Smart India Hackathon (SIH) 2023',
    sub: 'Selected to represent the college at the national level.',
  },
  {
    icon: '💡',
    title: '300+ DSA Problems Solved',
    sub: 'Across LeetCode, GeeksforGeeks, Codeforces, and others.',
  },
];

const certifications = [
  {
    issuer: 'HackerRank',
    name: 'SQL Skill Certification',
    level: 'Basic — Verified proficiency in SQL querying & database operations.',
  },
  {
    issuer: 'W3Schools',
    name: 'DSA Certification',
    level: 'Intermediate — Data Structures & Algorithms concepts and implementations.',
  },
];

export default function Achievements() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('in-view')),
      { threshold: 0.1 }
    );
    const el = sectionRef.current;
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="achievements" className={styles.achievements}>
      <div className="container">
        <div ref={sectionRef} className="section-fade">
          <div className={styles.header}>
            <p className="section-tag">Recognition</p>
            <h2 className="section-title">
              Achievements &amp; <span>Certifications</span>
            </h2>
          </div>

          <div className={styles.grid}>
            <div>
              <p className={styles.sectionLabel}>🏅 Achievements</p>
              <div className={styles.achList}>
                {achievements.map((a, i) => (
                  <div key={i} className={styles.achCard}>
                    <span className={styles.achIcon}>{a.icon}</span>
                    <div className={styles.achContent}>
                      <div className={styles.achTitle}>{a.title}</div>
                      <div className={styles.achSub}>{a.sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className={styles.sectionLabel}>📜 Certifications</p>
              <div className={styles.certList}>
                {certifications.map((c, i) => (
                  <div key={i} className={styles.certCard}>
                    <div className={styles.certIssuer}>{c.issuer}</div>
                    <div className={styles.certName}>{c.name}</div>
                    <div className={styles.certLevel}>{c.level}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
