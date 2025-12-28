import Link from 'next/link';
import Image from 'next/image';
import styles from './FeaturedCategories.module.css';

const categories = [
    {
        id: 'buttons',
        name: 'Buttons',
        image: '/img/buttons.png',
        description: 'Colorful, high-quality garment buttons.'
    },
    {
        id: 'laces',
        name: 'Laces',
        image: '/img/laces.avif',
        description: 'Decorative and durable laces for any design.'
    },
    {
        id: 'embellishments',
        name: 'Embellishments',
        image: '/img/embellishments.png',
        description: 'Sequin, beads, and trims to make it pop.'
    }
];

export default function FeaturedCategories() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <h2 className={styles.title}>Featured Products</h2>
                <div className={styles.grid}>
                    {categories.map((cat) => (
                        <Link href={`/products?category=${cat.id}`} key={cat.id} className={styles.card}>
                            <div className={styles.imageWrapper}>
                                <Image
                                    src={cat.image}
                                    alt={cat.name}
                                    fill
                                    className={styles.image}
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                />
                            </div>
                            <div className={styles.info}>
                                <h3>{cat.name}</h3>
                                <p>{cat.description}</p>
                                <span className={styles.link}>View Collection &rarr;</span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
