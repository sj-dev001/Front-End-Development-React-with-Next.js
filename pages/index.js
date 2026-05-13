import Head from 'next/head';
import Link from 'next/link';
import styles from '../styles/Home.module.css';

const skillCategories = [
  {
    title: 'Languages & Databases',
    items: ['Java', 'JavaScript', 'Python', 'Bash', 'MySQL', 'PostgreSQL', 'DynamoDB', 'RDS', 'Aurora'],
  },
  {
    title: 'Cloud & DevOps',
    items: ['AWS (EC2, S3, Lambda, VPC)', 'Docker', 'Kubernetes', 'Terraform', 'CI/CD (GitHub Actions)', 'Linux/Windows'],
  },
  {
    title: 'Web Development & APIs',
    items: ['React.js', 'Next.js', 'FastAPI', 'RESTful APIs', 'GraphQL', 'WordPress'],
  },
  {
    title: 'Testing & Monitoring',
    items: ['Jest', 'Jasmine', 'Postman', 'JMeter', 'Datadog', 'Grafana', 'OWASP'],
  },
];

export default function Home() {
  return (
    <>
      <Head>
        <title>Salim Jamal Salim | Portfolio</title>
        <meta name="description" content="Cloud & Application Support Engineer | Fullstack Developer" />
      </Head>

      <section className={`${styles.hero} fullWidth`}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroName}>
            Hi, I&apos;m <span className={styles.heroAccent}>Salim Jamal Salim</span>
          </h1>
          <p className={styles.heroTitle}>Cloud &amp; Application Support Engineer</p>
          <p className={styles.heroDescription}>
            Passionate about building and supporting scalable, cloud-native solutions.
            Skilled in AWS, Linux, Python, Docker, Kubernetes, and fullstack development.
          </p>
          <div className={styles.heroLinks}>
            <Link href="/projects" className={`${styles.heroLink} ${styles.heroLinkPrimary}`}>
              View My Work
            </Link>
            <Link href="/contact" className={`${styles.heroLink} ${styles.heroLinkSecondary}`}>
              Get In Touch
            </Link>
          </div>
        </div>
      </section>

      <section className={`${styles.skills} fullWidth`}>
        <h2 className={styles.sectionTitle}>Key Skills</h2>
        <div className={styles.skillsGrid}>
          {skillCategories.map((cat) => (
            <div key={cat.title} className={styles.skillCard}>
              <h3 className={styles.skillTitle}>{cat.title}</h3>
              <ul className={styles.skillList}>
                {cat.items.map((item) => (
                  <li key={item} className={styles.skillItem}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
