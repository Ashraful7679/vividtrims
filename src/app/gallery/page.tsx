
import Image from 'next/image';
import styles from './page.module.css';

const GALLERY_ITEMS = [
    { id: 1, src: '/img/buttons.png', caption: 'Autumn Collection 2025' },
    { id: 2, src: '/img/laces.avif', caption: 'Neon Accents in Sports Wear' },
    { id: 3, src: '/img/embellishments.png', caption: 'Bridal Embellishments' },
    { id: 4, src: '/img/photo-1745091950522-52e3751e2b20.avif', caption: 'Fashion Week Showcase' },
    { id: 5, src: '/img/buttons.avif', caption: 'Client Project: Denim Customization' },
    { id: 6, src: '/img/laces.avif', caption: 'Sustainable Trim Concepts' },
];

export const metadata = {
    title: 'Gallery - Vivid Trims',
    description: 'See our trims in action. A showcase of vibrant garment accessories.',
};

export default function GalleryPage() {
    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1>Design Inspirations</h1>
                <p>Witness how our vibrant trims transform garments.</p>
            </header>

            <div className={styles.grid}>
                {GALLERY_ITEMS.map((item) => (
                    <div key={item.id} className={styles.item}>
                        <div className={styles.imageWrapper}>
                            <Image
                                src={item.src}
                                alt={item.caption}
                                fill
                                className={styles.image}
                                sizes="(max-width: 768px) 100vw, 33vw"
                            />
                        </div>
                        <div className={styles.captionOverlay}>
                            <p>{item.caption}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
