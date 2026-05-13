import Head from 'next/head';
import styles from '../styles/About.module.css';

const experience = [
  {
    role: 'Cloud Support Engineer',
    company: 'Generation Ireland & UK',
    date: 'Aug 2025 – Nov 2025',
    description:
      'Intensive hands-on training in cloud engineering, DevOps, and infrastructure support. Provisioned and managed AWS infrastructure with Terraform, automated tasks with Python/Bash, implemented CI/CD pipelines with Docker/Kubernetes, and performed root cause analysis on cloud environments.',
  },
  {
    role: 'Technical Support Engineer',
    company: 'Wriggle Learning',
    date: 'March 2026 – Present',
    description:
      'Monitor and troubleshoot support tickets across Windows, ChromeOS, and iOS. Perform system setup, configuration, and deployment for end-user devices. Manage device administration and ensure timely resolution of incidents.',
  },
  {
    role: 'Software Developer',
    company: 'Rebune International Home Appliance Company',
    date: 'Jan 2023 – Aug 2024',
    description:
      'Developed and maintained dynamic web applications with React.js. Built an e-commerce platform generating over 1M KES in first quarter sales. Leveraged AWS Lambda for serverless functions, automated deployments with GitHub Actions, and enhanced security with Cloudflare.',
  },
  {
    role: 'Digital Specialist',
    company: 'Innovus Group – Technology Consulting Company',
    date: 'Sep 2022 – Jun 2023',
    description:
      'Delivered responsive static and dynamic websites using JavaScript, React.js, and WordPress. Managed hosting environments including DNS, SSL, backups. Configured CI/CD pipelines and integrated APIs.',
  },
];

const education = [
  {
    degree: 'MSc in Computer Science (Software Engineering)',
    institution: 'Woolf University, Malta',
    date: 'Graduation: August 2026',
    details:
      'Software development life cycle models, reusable design patterns, testing methodologies. DevOps tools: Git, Kubernetes, Docker, Prometheus, Jenkins, SonarQube.',
  },
  {
    degree: 'Professional Diploma in Digital Marketing',
    institution: 'Digital Marketing Institute, Dublin',
    date: 'Graduated January 2025',
    details:
      'Online and offline digital marketing strategies, buyer-digital-journey, agile thinking, strategy, and presentations.',
  },
  {
    degree: 'Honors in Business Information Technology',
    institution: 'Jomo Kenyatta University of Agriculture & Technology, Kenya',
    date: 'Graduated December 2023',
    details:
      'Combined computing expertise with business strategy, focusing on innovation and aligning IT with organizational goals.',
  },
];

export default function About() {
  return (
    <>
      <Head>
        <title>About | Salim Jamal Salim</title>
        <meta name="description" content="About Salim Jamal Salim - Cloud & Application Support Engineer" />
      </Head>

      <section className={styles.about}>
        <div className={styles.aboutContent}>
          <h2 className={styles.sectionTitle}>About Me</h2>
          <div className={styles.aboutGrid}>
            <div className={styles.profileSection}>
              <div className={styles.profileImage}>
                <div style={{
                  width: '100%',
                  paddingBottom: '100%',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #1a1a2e, #0f3460)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                  fontSize: '4rem',
                  fontWeight: 700,
                }}>
                  S
                </div>
              </div>
              <h3 className={styles.profileName}>Salim Jamal Salim</h3>
              <p className={styles.profileLocation}>Dublin, Ireland</p>
            </div>

            <div className={styles.statementSection}>
              <h3>Personal Statement</h3>
              <p className={styles.statementText}>
                I am a passionate Cloud and Application Support Engineer with hands-on experience in
                building and supporting scalable, cloud-native solutions. Skilled in AWS, Linux, Python,
                Docker, Kubernetes, and CI/CD pipeline automation, with a strong background in Fullstack
                CMS, Static and Dynamic Website development and focus on reliability and efficiency.
                Adept at applying modern DevOps practices to streamline deployments, enhance system
                performance, and ensure seamless user experiences. I am seeking an opportunity to
                contribute my technical expertise, problem-solving and fullstack mindset to a
                forward-thinking team driving innovation in the cloud space.
              </p>

              <div className={styles.detailsGrid}>
                <div className={styles.detailCard}>
                  <h4>📍 Location</h4>
                  <p>Dublin, Ireland</p>
                </div>
                <div className={styles.detailCard}>
                  <h4>📧 Email</h4>
                  <p>salimjsalim@outlook.com</p>
                </div>
                <div className={styles.detailCard}>
                  <h4>📱 Phone</h4>
                  <p>0857638693</p>
                </div>
                <div className={styles.detailCard}>
                  <h4>🌐 Links</h4>
                  <p>
                    <a href="https://salimjsalim.dev" target="_blank" rel="noopener noreferrer">Portfolio</a>
                    {' | '}
                    <a href="https://linkedin.com/in/salimjsalim" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                    {' | '}
                    <a href="https://github.com/salimjsalim" target="_blank" rel="noopener noreferrer">GitHub</a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.experience} fullWidth`}>
        <h2 className={styles.sectionTitle}>Experience</h2>
        <div className={styles.timeline}>
          {experience.map((exp, i) => (
            <div key={i} className={styles.timelineItem}>
              <div className={styles.timelineDot}></div>
              <p className={styles.timelineDate}>{exp.date}</p>
              <h3 className={styles.timelineRole}>{exp.role}</h3>
              <p className={styles.timelineCompany}>{exp.company}</p>
              <p className={styles.timelineDesc}>{exp.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.education}>
        <h2 className={styles.sectionTitle}>Education &amp; Certifications</h2>
        <div className={styles.eduGrid}>
          {education.map((edu, i) => (
            <div key={i} className={styles.eduCard}>
              <h4>{edu.degree}</h4>
              <p className={styles.institution}>{edu.institution}</p>
              <p className={styles.date}>{edu.date}</p>
              <p>{edu.details}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
