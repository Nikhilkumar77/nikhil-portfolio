import { useEffect, useRef } from 'react';
import styles from '../styles/components/Contact.module.scss';

const contactLinks = [
  {
    icon: '✉️',
    label: 'Email',
    value: 'nikhilkumar.pr6@gmail.com',
    href: 'mailto:nikhilkumar.pr6@gmail.com',
  },
  {
    icon: '📱',
    label: 'Phone',
    value: '+91-7488683969',
    href: 'tel:+917488683969',
  },
  {
    icon: '💼',
    label: 'LinkedIn',
    value: 'linkedin.com/in/nikhilkumar',
    href: 'https://linkedin.com',
  },
  {
    icon: '🐙',
    label: 'GitHub',
    value: 'github.com/nikhilkumar',
    href: 'https://github.com/Nikhilkumar77',
  },
];

export default function Contact() {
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
    <section id="contact" className={styles.contact}>
      <div className="container">
        <div ref={sectionRef} className={`${styles.inner} section-fade`}>
          <p className="section-tag" style={{ justifyContent: 'center' }}>Contact</p>
          <h2 className="section-title" style={{ marginBottom: '1rem' }}>
            Let's <span>Work Together</span>
          </h2>
          <p className={styles.subtitle}>
            I'm actively looking for new opportunities. Whether you have a job offer,
            a project idea, or just want to say hi — my inbox is always open!
          </p>

          <div className={styles.cards}>
            {contactLinks.map((link, i) => (
              <a
                key={i}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                className={styles.contactCard}
              >
                <div className={styles.cardIcon}>{link.icon}</div>
                <div className={styles.cardLabel}>{link.label}</div>
                <div className={styles.cardValue}>{link.value}</div>
              </a>
            ))}
          </div>

          <a href="mailto:nikhilkumar.pr6@gmail.com" className={styles.cta}>
            Say Hello →
          </a>
        </div>
      </div>
    </section>
  );
}
