import { useEffect, useRef } from 'react';
import styles from '../styles/components/About.module.scss';

const stats = [
  { number: '300+', label: 'DSA Problems Solved', color: styles.orange },
  { number: '2', label: 'Live Projects Built', color: styles.purple },
  { number: '1', label: 'Industry Internship', color: styles.green },
];

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
          }
        });
      },
      { threshold: 0.15 }
    );

    const el = sectionRef.current;
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className={styles.about}>
      <div className="container">
        <div ref={sectionRef} className={`${styles.grid} section-fade`}>
          <div className={styles.left}>
            <p className="section-tag">About Me</p>
            <h2 className="section-title">
              Building things that<br /><span>actually work</span>
            </h2>
            <p className={styles.text}>
              I'm a final-year <strong>BTech Computer Science</strong> student at Cochin University of Science and Technology with a passion for backend engineering and clean system design.
            </p>
            <p className={styles.text}>
              My core stack is <strong>Java + Spring Boot</strong>, and I love building robust RESTful APIs, working with relational databases, and solving algorithmic challenges. I also have hands-on experience with React and frontend development from my internship at Kites Software.
            </p>
            <p className={styles.text}>
              I enjoy competitive programming and have solved <strong>300+ DSA problems</strong> across LeetCode, GFG, and Codeforces. Always looking for opportunities to learn new technologies and collaborate on impactful projects.
            </p>

            <div className={styles.info}>
              <div className={styles.infoItem}>
                <div className={styles.label}>Education</div>
                <div className={styles.value}>BTech CS, CUSAT</div>
              </div>
              <div className={styles.infoItem}>
                <div className={styles.label}>Graduation</div>
                <div className={styles.value}>2025</div>
              </div>
              <div className={styles.infoItem}>
                <div className={styles.label}>Location</div>
                <div className={styles.value}>India</div>
              </div>
              <div className={styles.infoItem}>
                <div className={styles.label}>Email</div>
                <div className={styles.value}>nikhilkumar.pr6@gmail.com</div>
              </div>
            </div>
          </div>

          <div className={styles.stats}>
            {stats.map((stat, i) => (
              <div key={i} className={`${styles.statCard} ${stat.color}`}>
                <span className={styles.number}>{stat.number}</span>
                <span className={styles.numLabel}>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
