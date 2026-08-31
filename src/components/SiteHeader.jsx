import styles from './SiteHeader.module.css';

const LINKS = [
  { href: '#tuning-book', label: 'The tuning book' },
  { href: '#how', label: 'How a bell is made' },
  { href: '#commissioning', label: 'Commissioning' },
];

export default function SiteHeader() {
  return (
    <header className={styles.header}>
      <a className={styles.skip} href="#main">
        Skip to content
      </a>
      <span className={styles.wordmark}>Harnett &amp; Roe</span>
      <nav className={styles.nav} aria-label="Sections">
        {LINKS.map(({ href, label }) => (
          <a key={href} className={styles.navLink} href={href}>
            {label}
          </a>
        ))}
      </nav>
      <a className={styles.contact} href="#commissioning">
        Write to the foundry
      </a>
    </header>
  );
}
