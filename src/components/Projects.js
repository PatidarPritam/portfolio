"use client";
import { useScrollReveal } from "../hooks/useScrollReveal";
import styles from "./Projects.module.css";

const projects = [
    {
        title: "PPS Fantasy Golf",
        description: "A high-stakes fantasy golf platform having real-time scoring logic and algorithmic leaderboards. Built for scale and speed.",
        tags: ["Node.js", "MongoDB", "Next.js"],
        size: "large", // Spans 2 cols
    },
    {
        title: "Turnkey Inventory",
        description: "Enterprise-grade inventory management for multi-national admin hierarchies.",
        tags: ["Express", "MySQL", "Rest API"],
        size: "medium",
    },
    {
        title: "Vehicle Tracking System",
        description: "Live GPS tracking engine with geofencing and complex route violation detection.",
        tags: ["PostgreSQL", "Google Maps", "Socket.io"],
        size: "medium",
    },
];

export default function Projects() {
    useScrollReveal();

    return (
        <section id="projects" className={styles.projects}>
            <div className={`container ${styles.container}`}>
                <h2 className={`section-title reveal`}>Selected Works</h2>
                <div className={styles.grid}>
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className={`${styles.card} ${styles[project.size]} reveal`}
                            style={{ transitionDelay: `${index * 100}ms` }}
                        >
                            <div className={styles.cardHeader}>
                                <h3 className={styles.title}>{project.title}</h3>
                                <div className={styles.arrow}>→</div>
                            </div>
                            <p className={styles.description}>{project.description}</p>
                            <div className={styles.tags}>
                                {project.tags.map((tag, i) => (
                                    <span key={i} className={styles.tag}>{tag}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
