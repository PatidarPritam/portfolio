"use client";
import Link from "next/link";
import { useScrollReveal } from "../hooks/useScrollReveal";
import styles from "./Hero.module.css";

export default function Hero() {
    useScrollReveal();

    return (
        <section className={styles.hero}>
            <div className={`container ${styles.container}`}>
                <div className={styles.content}>
                    <div className={`${styles.badge} reveal`}>
                        <span>Available for Work</span>
                    </div>
                    <h1 className={`${styles.title} reveal`}>
                        Crafting <span className="gradient-text-primary">Digital Masterpieces</span>
                        <br />
                        with Code.
                    </h1>
                    <p className={`${styles.description} reveal`}>
                        I&apos;m Pritam Patidar, a Full Stack Developer transforming complex logic into
                        seamless, high-performance web experiences.
                    </p>
                    <div className={`${styles.actions} reveal`}>
                        <Link href="#projects" className="btn btn-primary">
                            Explore Work
                        </Link>
                        <Link href="#contact" className={`${styles.btnSecondary} btn`}>
                            Contact Me
                        </Link>
                    </div>
                </div>
            </div>

            <div className={styles.scrollIndicator}>
                <div className={styles.mouse}>
                    <div className={styles.wheel}></div>
                </div>
            </div>
        </section>
    );
}
