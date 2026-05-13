import styles from '../styles/Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <div className={styles.socialLinks}>
          <a href="https://github.com/salimjsalim" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
            GitHub
          </a>
          <a href="https://linkedin.com/in/salimjsalim" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
            LinkedIn
          </a>
          <a href="https://salimjsalim.dev" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
            Portfolio
          </a>
        </div>
        <p className={styles.copy}>
          &copy; {new Date().getFullYear()} Salim Jamal Salim. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
