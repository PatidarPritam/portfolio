"use client";
import { useTheme } from '../context/ThemeContext';
import styles from './BackgroundEffects.module.css';

export default function BackgroundEffects() {
    const { theme } = useTheme();

    return (
        <div className={`${styles.wrapper} ${theme === 'light' ? styles.light : ''}`}>
            <div className={`${styles.blob} ${styles.blob1}`}></div>
            <div className={`${styles.blob} ${styles.blob2}`}></div>
            <div className={`${styles.blob} ${styles.blob3}`}></div>
        </div>
    );
}
