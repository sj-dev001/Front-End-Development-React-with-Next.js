import { useState } from 'react';
import Head from 'next/head';
import styles from '../styles/Contact.module.css';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus({ type: 'error', text: 'Please fill in all fields.' });
      return;
    }
    setStatus({ type: 'success', text: 'Thank you for your message! I will get back to you soon.' });
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <>
      <Head>
        <title>Contact | Salim Jamal Salim</title>
        <meta name="description" content="Get in touch with Salim Jamal Salim" />
      </Head>

      <section className={styles.contact}>
        <h2 className={styles.sectionTitle}>Get In Touch</h2>
        <div className={styles.contactContent}>
          <p className={styles.contactIntro}>
            I am always open to discussing new opportunities, collaborations, or just having a chat.
            Feel free to reach out through any of the channels below.
          </p>

          <div className={styles.contactMethods}>
            <div className={styles.contactItem}>
              <div className={styles.contactIcon}>📧</div>
              <div className={styles.contactInfo}>
                <h4>Email</h4>
                <a href="mailto:salimjsalim@outlook.com">salimjsalim@outlook.com</a>
              </div>
            </div>

            <div className={styles.contactItem}>
              <div className={styles.contactIcon}>📱</div>
              <div className={styles.contactInfo}>
                <h4>Phone</h4>
                <p>0857638693</p>
              </div>
            </div>

            <div className={styles.contactItem}>
              <div className={styles.contactIcon}>📍</div>
              <div className={styles.contactInfo}>
                <h4>Location</h4>
                <p>Dublin, Ireland</p>
              </div>
            </div>

            <div className={styles.contactItem}>
              <div className={styles.contactIcon}>🔗</div>
              <div className={styles.contactInfo}>
                <h4>Social</h4>
                <p>
                  <a href="https://linkedin.com/in/salimjsalim" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                  {' | '}
                  <a href="https://github.com/salimjsalim" target="_blank" rel="noopener noreferrer">GitHub</a>
                  {' | '}
                  <a href="https://salimjsalim.dev" target="_blank" rel="noopener noreferrer">Portfolio</a>
                </p>
              </div>
            </div>
          </div>

          <form className={styles.contactForm} onSubmit={handleSubmit}>
            <div className={styles.formGroup}>
              <label htmlFor="name" className={styles.label}>Name</label>
              <input
                type="text"
                id="name"
                name="name"
                className={styles.input}
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="email" className={styles.label}>Email</label>
              <input
                type="email"
                id="email"
                name="email"
                className={styles.input}
                value={formData.email}
                onChange={handleChange}
                placeholder="Your email"
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="message" className={styles.label}>Message</label>
              <textarea
                id="message"
                name="message"
                className={styles.textarea}
                value={formData.message}
                onChange={handleChange}
                placeholder="Your message"
              />
            </div>

            <button type="submit" className={styles.submitBtn}>Send Message</button>

            {status && (
              <div className={`${styles.formStatus} ${status.type === 'success' ? styles.formStatusSuccess : styles.formStatusError}`}>
                {status.text}
              </div>
            )}
          </form>
        </div>
      </section>
    </>
  );
}
