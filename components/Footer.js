import styles from '../styles/components/Footer.module.scss';

export default function Footer() {
  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.logo}>NK<span>.</span></div>

        <p className={styles.copy}>
          Built with <span>Next.js</span> &amp; passion by Nikhil Kumar
        </p>

        <div className={styles.links}>
          {['#about', '#skills', '#projects', '#contact'].map((href) => (
            <button key={href} className={styles.link} onClick={() => scrollTo(href)}>
              {href.replace('#', '')}
            </button>
          ))}
        </div>
      </div>
    </footer>
  );
}
