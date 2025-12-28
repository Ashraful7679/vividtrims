import Image from 'next/image';
import Link from 'next/link';
import Button from '../Button/Button';
import styles from './ProductCard.module.css';

interface ProductProps {
    id: string;
    name: string;
    category: string;
    image: string;
    description: string;
}

export default function ProductCard({ product }: { product: ProductProps }) {
    return (
        <div className={styles.card}>
            <div className={styles.imageWrapper}>
                <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className={styles.image}
                    sizes="(max-width: 768px) 100vw, 33vw"
                />
                <span className={styles.category}>{product.category}</span>
            </div>
            <div className={styles.content}>
                <h3 className={styles.title}>{product.name}</h3>
                <p className={styles.description}>{product.description}</p>
                <Link href={`/products/${product.id}`} className={styles.linkButton}>
                    <Button variant="outline" size="sm" className={styles.button}>View Details</Button>
                </Link>
            </div>
        </div>
    );
}
