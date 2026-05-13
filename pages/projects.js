import Head from 'next/head';
import ProjectCard from '../components/ProjectCard';
import styles from '../styles/Projects.module.css';

const projects = [
  {
    title: 'E-Commerce Platform',
    description:
      'Full-featured e-commerce platform built with React.js, generating over 1M KES in sales within the first quarter of 2024. Integrated AWS Lambda serverless functions and Docker deployment.',
    stack: ['React.js', 'AWS Lambda', 'Docker', 'GitHub Actions', 'Cloudflare'],
    github: 'https://github.com/salimjsalim',
    live: 'https://salimjsalim.dev',
    icon: '🛒',
  },
  {
    title: 'Cloud Infrastructure Automation',
    description:
      'Automated provisioning and management of cloud infrastructure using Terraform and AWS services. Implemented CI/CD pipelines for containerized applications with Docker and Kubernetes.',
    stack: ['AWS', 'Terraform', 'Docker', 'Kubernetes', 'GitHub Actions'],
    github: 'https://github.com/salimjsalim',
    icon: '☁️',
  },
  {
    title: 'Serverless API with FastAPI',
    description:
      'Built and deployed RESTful and GraphQL APIs using FastAPI with serverless architecture on AWS Lambda. Integrated monitoring with Datadog and Grafana.',
    stack: ['FastAPI', 'AWS Lambda', 'GraphQL', 'Datadog', 'Grafana'],
    github: 'https://github.com/salimjsalim',
    icon: '⚡',
  },
  {
    title: 'CI/CD Pipeline Implementation',
    description:
      'Designed and configured automated CI/CD pipelines using GitHub Actions for build, test, and deployment of containerized applications with integrated testing and security scanning.',
    stack: ['GitHub Actions', 'Docker', 'Jest', 'JMeter', 'OWASP'],
    github: 'https://github.com/salimjsalim',
    icon: '🔄',
  },
  {
    title: 'Responsive Portfolio Website',
    description:
      'Built a responsive portfolio website using Next.js with server-side rendering, CSS modules styling, and optimized image handling. Deployed to a cloud hosting platform.',
    stack: ['Next.js', 'React', 'CSS Modules', 'Vercel'],
    github: 'https://github.com/salimjsalim',
    live: 'https://salimjsalim.dev',
    icon: '🌐',
  },
  {
    title: 'System Monitoring Dashboard',
    description:
      'Developed a monitoring dashboard for cloud infrastructure using Datadog and Grafana, providing real-time insights into system performance, reliability, and incident response.',
    stack: ['Datadog', 'Grafana', 'Python', 'AWS CloudWatch'],
    github: 'https://github.com/salimjsalim',
    icon: '📊',
  },
];

export default function Projects() {
  return (
    <>
      <Head>
        <title>Projects | Salim Jamal Salim</title>
        <meta name="description" content="Projects by Salim Jamal Salim - Cloud & Application Support Engineer" />
      </Head>

      <section className={styles.projects}>
        <h2 className={styles.sectionTitle}>My Projects</h2>
        <div className={styles.projectsGrid}>
          {projects.map((project, i) => (
            <ProjectCard key={i} {...project} />
          ))}
        </div>
      </section>

      <section className={styles.moreSection}>
        <p className={styles.moreText}>
          More projects available on{' '}
          <a href="https://github.com/salimjsalim" target="_blank" rel="noopener noreferrer" style={{ color: '#e94560', fontWeight: 600 }}>
            GitHub →
          </a>
        </p>
      </section>
    </>
  );
}
