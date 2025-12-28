import styles from './Intro.module.css';

export default function Intro() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <div className={styles.content}>
                    <h2>Welcome to Vivid Trims</h2>
                    <p className={styles.lead}>
                        Based in Bangladesh, we specialize in delivering premium, vibrant trims to elevate garments and decor, combining quality with creativity.
                    </p>
                    <p>
                        At Vivid Trims, we believe that accessories are the soul of fashion. Our mission is to provide designers and manufacturers with high-quality, colorful, and unique trims that add character to every piece. From intricate laces to durable buttons and zippers, our products are crafted with precision and passion.
                    </p>
                </div>
            </div>
        </section>
    );
}
