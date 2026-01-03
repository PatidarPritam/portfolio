"use client";
import { useScrollReveal } from "../hooks/useScrollReveal";
import styles from "./Contact.module.css";

export default function Contact() {
    useScrollReveal();

    return (
        <section id="contact" className={`section ${styles.contact}`}>
            <div className={`container ${styles.container}`}>
                <div className={`${styles.card} reveal`}>
                    <h2 className={styles.title}>Ready to Start a Project?</h2>
                    <p className={styles.text}>
                        I&apos;m currently open to full-time opportunities.
                        Let&apos;s build something amazing together.
                    </p>
                    <div className={styles.actions}>
                        <a href="mailto:pritampatidar29@gmail.com" className="btn btn-primary">
                            Send an Email
                        </a>
                        <a
                            href="https://www.linkedin.com/in/pritam-patidar-2565291b3/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`${styles.btnOutline} btn`}
                        >
                            LinkedIn
                        </a>
                        <a
                            href="https://github.com/PatidarPritam"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`${styles.btnOutline} btn`}
                        >
                            GitHub
                        </a>
                    </div>
                </div>

                <footer className={styles.footer}>
                    <div className={styles.socialLinks}>
                        <a href="https://www.linkedin.com/in/pritam-patidar-2565291b3/" target="_blank" rel="noopener noreferrer">
                            LinkedIn
                        </a>
                        <span>•</span>
                        <a href="https://github.com/PatidarPritam" target="_blank" rel="noopener noreferrer">
                            GitHub
                        </a>
                        <span>•</span>
                        <a href="mailto:pritampatidar29@gmail.com">
                            Email
                        </a>
                    </div>
                    <p>© {new Date().getFullYear()} Pritam Patidar.</p>
                </footer>
            </div>
        </section>
    );
}
