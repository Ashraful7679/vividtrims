import Image from 'next/image';
import styles from './page.module.css';

export const metadata = {
    title: 'About Us - Vivid Trims',
    description: 'Learn about Vivid Trims, our mission, vision, and passion for vibrant garment accessories.',
};

export default function AboutPage() {
    return (
        <div className={styles.container}>
            {/* Header section */}
            <section className={styles.introSection}>
                <h1>About Vivid Trims</h1>
                <p className={styles.tagline}>Adding Vibrancy and Uniqueness to Fashion Since 2025</p>
            </section>

            {/* Overview and Philosophy */}
            <section className={styles.contentSection}>
                <div className={styles.grid}>
                    <div className={styles.textBlock}>
                        <h2>Who We Are</h2>
                        <p>
                            Based in the heart of Bangladesh&apos;s garment industry, Vivid Trims is a premier manufacturer of high-quality garment accessories.
                            We specialize in creating trims that are not just functional but transformative. We understand that the right button, lace, or zipper can elevate
                            a simple garment into a masterpiece.
                        </p>
                    </div>
                    <div className={styles.imageBlock}>
                        <Image
                            src="/img/buttons.avif"
                            alt="Vivid Trims Factory"
                            width={600}
                            height={400}
                            className={styles.image}
                        />
                    </div>
                </div>

                <div className={`${styles.grid} ${styles.reverse}`}>
                    <div className={styles.textBlock}>
                        <h2>Our Design Philosophy</h2>
                        <p>
                            <strong>Vibrancy is our signature.</strong> We believe in the power of color. Our design process focuses on creating accessories that pop.
                            From neon-bright buttons to deep, rich metallic finishes, our palette is designed to inspire. We don&apos;t just follow trends; we help create them
                            by offering designers accessories that push boundaries.
                        </p>
                    </div>
                    <div className={styles.imageBlock}>
                        <Image
                            src="/img/laces.avif"
                            alt="Design Process"
                            width={600}
                            height={400}
                            className={styles.image}
                        />
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className={styles.missionSection}>
                <div className={styles.card}>
                    <h3>Our Mission</h3>
                    <p>
                        To supply the global fashion industry with innovative, high-quality, and sustainable decorative trims that empower designers to bring their most colorful visions to life.
                    </p>
                </div>
                <div className={styles.card}>
                    <h3>Our Vision</h3>
                    <p>
                        To be the world&apos;s leading partner for fashion brands seeking creativity and excellence in garment detailing.
                    </p>
                </div>
            </section >
        </div >
    );
}
