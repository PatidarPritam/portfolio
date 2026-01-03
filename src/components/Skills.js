"use client";
import { useScrollReveal } from "../hooks/useScrollReveal";
import styles from "./Skills.module.css";

const skillCategories = [
    {
        title: "Backend Power",
        skills: ["Node.js", "Express.js", "MongoDB", "PostgreSQL", "MySQL", "REST Architecture"],
    },
    {
        title: "Frontend Magic",
        skills: ["React.js", "Next.js", "JavaScript (ES6+)", "Tailwind/CSS", "Material UI"],
    },
    {
        title: "DevOps & Tools",
        skills: ["Git & GitHub", "Postman", "VS Code", "Vercel", "Linux"],
    },
];

export default function Skills() {
    useScrollReveal();

    return (
        <section id="skills" className={`section ${styles.skills}`}>
            <div className={`container ${styles.container}`}>
                <h2 className="section-title reveal">Technical Arsenal</h2>
                <div className={styles.grid}>
                    {skillCategories.map((category, index) => (
                        <div
                            key={index}
                            className={`${styles.category} reveal`}
                            style={{ transitionDelay: `${index * 100}ms` }}
                        >
                            <h3 className={styles.categoryTitle}>{category.title}</h3>
                            <div className={styles.skillList}>
                                {category.skills.map((skill, i) => (
                                    <div key={i} className={styles.skillItem}>
                                        {skill}
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
