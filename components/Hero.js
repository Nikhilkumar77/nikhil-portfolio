import styles from '../styles/components/Hero.module.scss';

export default function Hero() {
  const scrollToAbout = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className={styles.hero}>
      <div className={styles.grid} />
      <div className={`${styles.orb} ${styles.orb1}`} />
      <div className={`${styles.orb} ${styles.orb2}`} />

      <div className={`container ${styles.inner}`}>
        <div className={styles.content}>
          <p className={styles.greeting}>Hello, I'm</p>
          <h1 className={styles.name}>Nikhil Kumar</h1>

          <div className={styles.titleRow}>
            <span className={styles.titleText}>Java Developer</span>
            <span className={styles.badge}>Spring Boot</span>
            <span className={styles.badge}>Full Stack</span>
          </div>

          <p className={styles.desc}>
            Motivated backend developer passionate about building reliable,
            scalable systems with Java &amp; Spring Boot. I love solving complex
            problems and turning ideas into clean, production-ready code.
          </p>

          <div className={styles.buttons}>
            <button
              className={styles.btnPrimary}
              onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View Projects →
            </button>
            <button
              className={styles.btnSecondary}
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Get in Touch
            </button>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className={styles.btnResume}
            >
              📄 Resume
            </a>
          </div>

          <div className={styles.socialLinks}>
            <a
              href="mailto:nikhilkumar.pr6@gmail.com"
              className={styles.socialLink}
              title="Email"
            >
              ✉
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className={styles.socialLink}
              title="GitHub"
            >
              ⌥
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className={styles.socialLink}
              title="LinkedIn"
            >
              in
            </a>
          </div>
        </div>

        {/* Terminal card */}
        <div className={styles.terminal}>
          <div className={styles.terminalBar}>
            <div className={styles.dot} />
            <div className={styles.dot} />
            <div className={styles.dot} />
            <span className={styles.termTitle}>nikhil.json</span>
          </div>
          <div className={styles.terminalBody}>
            <div className={styles.termLine}>
              <span className={styles.prompt}>›</span>
              <span className={styles.cmd}>const</span>
              {' developer = \u007B'}
            </div>
            <div className={styles.termLine}>
              &nbsp;&nbsp;<span className={styles.key}>name</span>: <span className={styles.val}>"Nikhil Kumar"</span>,
            </div>
            <div className={styles.termLine}>
              &nbsp;&nbsp;<span className={styles.key}>role</span>: <span className={styles.val}>"Java Developer"</span>,
            </div>
            <div className={styles.termLine}>
              &nbsp;&nbsp;<span className={styles.key}>location</span>: <span className={styles.val}>"India"</span>,
            </div>
            <div className={styles.termLine}>
              &nbsp;&nbsp;<span className={styles.key}>stack</span>: [
            </div>
            <div className={styles.termLine}>
              &nbsp;&nbsp;&nbsp;&nbsp;<span className={styles.val}>"Spring Boot"</span>,
            </div>
            <div className={styles.termLine}>
              &nbsp;&nbsp;&nbsp;&nbsp;<span className={styles.val}>"React"</span>,
              <span className={styles.val}>"MySQL"</span>
            </div>
            <div className={styles.termLine}>
              &nbsp;&nbsp;],
            </div>
            <div className={styles.termLine}>
              &nbsp;&nbsp;<span className={styles.key}>dsa</span>: <span className={styles.val}>"300+ solved"</span>,
            </div>
            <div className={styles.termLine}>
              &nbsp;&nbsp;<span className={styles.key}>openToWork</span>: <span className={styles.cmd}>true</span>
            </div>
            <div className={styles.termLine}>\u007D</div>
            <div className={styles.termLine}>
              <span className={styles.prompt}>›</span>
              <span className={styles.cursor} />
            </div>
          </div>
        </div>
      </div>

      <div className={styles.scrollIndicator} onClick={scrollToAbout}>
        <span>Scroll</span>
        <div className={styles.scrollLine} />
      </div>
    </section>
  );
}