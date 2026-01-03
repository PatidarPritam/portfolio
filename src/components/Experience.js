"use client";
import { useScrollReveal } from "../hooks/useScrollReveal";
import styles from "./Experience.module.css";

const experiences = [
    {
        role: "Full Stack Developer",
        company: "DigiPrima Technologies",
        location: "Indore, MP",
        period: "18 Months Experience",
        description: [
            "Built and maintained backend services for a fantasy golf platform using Node.js and Express.js.",
            "Designed scalable REST APIs with filtering, sorting, and pagination logic.",
            "Implemented custom scoring and ranking algorithms for multi-round tournaments.",
            "Integrated MongoDB and MySQL based on business use cases, optimizing schema design.",
            "Developed responsive frontend interfaces using Next.js and Material UI."
        ]
    }
];

export default function Experience() {
    useScrollReveal();

    return (
        <section id="experience" className={`section ${styles.experience}`}>
            <div className={`container ${styles.container}`}>
                <h2 className="section-title reveal">Professional Journey</h2>
                <div className={styles.timeline}>
                    {experiences.map((exp, index) => (
                        <div key={index} className={`${styles.item} reveal`}>
                            <div className={styles.marker}></div>
                            <div className={styles.content}>
                                <div className={styles.header}>
                                    <h3 className={styles.role}>{exp.role}</h3>
                                    <div className={styles.meta}>
                                        <span className={styles.company}>{exp.company}</span>
                                        <span className={styles.dot}>•</span>
                                        <span className={styles.period}>{exp.period}</span>
                                    </div>
                                </div>
                                <ul className={styles.list}>
                                    {exp.description.map((item, i) => (
                                        <li key={i}>{item}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
