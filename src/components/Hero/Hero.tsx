import Button from '../Button/Button';
import styles from './Hero.module.css';

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className={styles.overlay}></div>
            <div className={styles.content}>
                <h1 className={styles.title}>
                    Vivid Trims – Enhancing Fashion with Vibrant Accessories
                </h1>
                <p className={styles.subtitle}>
                    Premium, colorful trims to elevate your garments and decor.
                </p>
                <div className={styles.actions}>
                    <a href="/products">
                        <Button variant="primary" size="lg">Our Products</Button>
                    </a>
                    <a href="/contact">
                        <Button variant="outline" size="lg" className={styles.contactBtn}>Contact Us</Button>
                    </a>
                </div>
            </div>
        </section>
    );
}
