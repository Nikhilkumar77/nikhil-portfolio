import { useEffect, useRef } from 'react';
import styles from '../styles/components/Skills.module.scss';

const skillData = [
  {
    icon: '☕',
    title: 'Backend Development',
    color: 'cyan',
    skills: ['Java', 'Spring Boot', 'Spring MVC', 'Spring Security', 'REST APIs', 'Hibernate (JPA)'],
  },
  {
    icon: '🌐',
    title: 'Frontend Development',
    color: 'orange',
    skills: ['JavaScript', 'React.js', 'HTML5', 'CSS3', 'Bootstrap', 'Node.js'],
  },
  {
    icon: '🗄️',
    title: 'Databases & Storage',
    color: 'purple',
    skills: ['MySQL', 'MongoDB', 'Firebase', 'SQL (HackerRank Certified)'],
  },
  {
    icon: '⚙️',
    title: 'CS Fundamentals',
    color: 'green',
    skills: ['OOPs', 'DSA', 'DBMS', 'Operating Systems', 'Computer Networks', 'C++'],
  },
];

export default function Skills() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('in-view');
        });
      },
      { threshold: 0.1 }
    );
    const el = sectionRef.current;
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className={styles.skills}>
      <div className="container">
        <div ref={sectionRef} className="section-fade">
          <div className={styles.header}>
            <p className="section-tag">Technical Skills</p>
            <h2 className="section-title">
              My <span>Toolbox</span>
            </h2>
          </div>

          <div className={styles.categories}>
            {skillData.map((cat, i) => (
              <div key={i} className={styles.category}>
                <div className={styles.catHeader}>
                  <span className={styles.icon}>{cat.icon}</span>
                  <span className={styles.catTitle}>{cat.title}</span>
                </div>
                <div className={styles.skillList}>
                  {cat.skills.map((skill, j) => (
                    <span key={j} className={`${styles.skillTag} ${styles[cat.color]}`}>
                      {skill}
                    </span>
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
