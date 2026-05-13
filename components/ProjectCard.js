import styles from '../styles/Projects.module.css';

export default function ProjectCard({ title, description, stack, github, live, icon }) {
  return (
    <div className={styles.projectCard}>
      <div className={styles.projectImageContainer}>
        <div className={styles.projectImagePlaceholder}>
          {icon || '📁'}
        </div>
      </div>
      <div className={styles.projectBody}>
        <h3 className={styles.projectTitle}>{title}</h3>
        <p className={styles.projectDescription}>{description}</p>
        <div className={styles.projectStack}>
          {stack.map((tech) => (
            <span key={tech} className={styles.stackTag}>{tech}</span>
          ))}
        </div>
        <div className={styles.projectLinks}>
          {github && (
            <a href={github} target="_blank" rel="noopener noreferrer" className={styles.projectLink}>
              GitHub →
            </a>
          )}
          {live && (
            <a href={live} target="_blank" rel="noopener noreferrer" className={styles.projectLink}>
              Live Demo →
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
