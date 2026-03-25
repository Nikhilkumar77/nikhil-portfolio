import { useState, useEffect } from 'react';
import styles from '../styles/components/Navbar.module.scss';

const navLinks = [
  { label: 'About',        href: '#about' },
  { label: 'Skills',       href: '#skills' },
  { label: 'Experience',   href: '#experience' },
  { label: 'Projects',     href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
];

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const [isDark,   setIsDark]     = useState(true);

  // Apply theme class to body
  useEffect(() => {
    document.body.classList.toggle('light', !isDark);
  }, [isDark]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = (href) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.logo} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          NK<span>.</span>
        </div>

        <nav className={`${styles.nav} ${menuOpen ? styles.open : ''}`}>
          {navLinks.map((link) => (
            <button key={link.href} className={styles.link} onClick={() => handleNav(link.href)}>
              {link.label}
            </button>
          ))}
          <button className={styles.cta} onClick={() => handleNav('#contact')}>
            Contact
          </button>

          {/* Theme toggle */}
          <button
            className={styles.themeToggle}
            onClick={() => setIsDark(!isDark)}
            title="Toggle theme"
          >
            {isDark ? '☀️' : '🌙'}
          </button>
        </nav>

        <div
          className={`${styles.hamburger} ${menuOpen ? styles.open : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span /><span /><span />
        </div>
      </div>
    </header>
  );
}