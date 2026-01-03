"use client";
import { useScrollReveal } from "../hooks/useScrollReveal";
import styles from "./About.module.css";

export default function About() {
    useScrollReveal();

    return (
        <section id="about" className={`section ${styles.about}`}>
            <div className={`container ${styles.container}`}>
                <h2 className={`section-title reveal`}>About Me</h2>
                <div className={`${styles.content} reveal`}>
                    <p>
                        I am a motivated <strong>Full Stack Developer</strong> with 18 months of hands-on experience
                        in backend and frontend development. I build scalable REST APIs, implement complex backend
                        logic, and develop responsive, user-friendly interfaces.
                    </p>
                    <p>
                        I specialize in the <strong>MERN stack</strong> (MongoDB, Express, React, Node.js) along
                        with PostgreSQL and MySQL. My focus is always on writing clean, maintainable, and
                        production-ready code.
                    </p>
                    <div className={styles.stats}>
                        <div className={styles.statItem}>
                            <span className={styles.statNumber}>1.5+</span>
                            <span className={styles.statLabel}>Years Experience</span>
                        </div>
                        <div className={styles.statItem}>
                            <span className={styles.statNumber}>3+</span>
                            <span className={styles.statLabel}>Projects Completed</span>
                        </div>
                        <div className={styles.statItem}>
                            <span className={styles.statNumber}>5+</span>
                            <span className={styles.statLabel}>Technologies</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
