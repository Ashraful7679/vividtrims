import Image from 'next/image';
import Button from '@/components/Button/Button';
import styles from './page.module.css';

// Mock data service - typically this would come from a database or API
const PRODUCTS = [
    { id: '1', name: 'Neon Green Button', category: 'Buttons', image: '/img/neon-green-button.avif', description: 'Vibrant neon green buttons for modern apparel. Perfect for sportswear and kidswear.', price: '$12/gross', material: 'Plastic', size: '15mm' },
    { id: '2', name: 'Gold Embroidered Lace', category: 'Laces', image: '/img/gold-embroidered-lace.avif', description: 'Intricate gold lace for premium designs. Adds a touch of royalty to any garment.', price: '$5/yard', material: 'Polyester', size: '2 inch width' },
    { id: '3', name: 'Crystal Beads', category: 'Embellishments', image: '/img/crystal-beads.avif', description: 'Sparkling crystal beads for evening wear. High quality cut glass for maximum shine.', price: '$20/pack', material: 'Glass', size: 'Mix' },
    { id: '4', name: 'Heavy Duty Metal Zipper', category: 'Zippers', image: '/img/heavy-duty-metal-zipper.avif', description: 'Durable metal zippers for jackets and bags. Tested for over 10,000 cycles.', price: '$1.50/pc', material: 'Brass', size: '30cm' },
    { id: '5', name: 'Satin Ribbon - Red', category: 'Ribbons', image: '/img/satin-ribbon-red.avif', description: 'Smooth satin ribbon in bold red. Ideal for gift wrapping, decoration, and garment trims.', price: '$8/roll', material: 'Satin', size: '1 inch width' },
    { id: '6', name: 'Custom Logo Patch', category: 'Custom Designs', image: '/img/custom-logo-patch.avif', description: 'Tailor-made patches with your brand logo. Send us your design and we bring it to life.', price: 'Custom Quote', material: 'Woven', size: 'Variable' },
    { id: '7', name: 'Wooden Buttons', category: 'Buttons', image: '/img/wooden-buttons.avif', description: 'Eco-friendly wooden buttons. A sustainable choice for organic clothing lines.', price: '$10/gross', material: 'Wood', size: '20mm' },
    { id: '8', name: 'Sequined Trim', category: 'Embellishments', image: '/img/sequined-trim.avif', description: 'Flashy sequined trims for party costumes. Available in multiple colorways.', price: '$6/yard', material: 'Sequin/Mesh', size: '3 inch width' },
];

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const product = PRODUCTS.find(p => p.id === id);
    return {
        title: product ? `${product.name} - Vivid Trims` : 'Product Not Found',
        description: product?.description || 'View product details',
    };
}

export default async function ProductDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const product = PRODUCTS.find(p => p.id === id);

    if (!product) {
        return (
            <div className={styles.notFound}>
                <h1>Product Not Found</h1>
                <p>Return to <a href="/products">Products</a></p>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            <a href="/products" className={styles.backLink}>&larr; Back to Products</a>

            <div className={styles.content}>
                <div className={styles.imageWrapper}>
                    <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className={styles.image}
                        priority
                    />
                </div>

                <div className={styles.details}>
                    <span className={styles.category}>{product.category}</span>
                    <h1 className={styles.title}>{product.name}</h1>
                    <p className={styles.price}>{product.price}</p>

                    <div className={styles.infoBlock}>
                        <h3>Description</h3>
                        <p>{product.description}</p>
                    </div>

                    <div className={styles.specs}>
                        <div className={styles.specItem}>
                            <strong>Material:</strong> {product.material}
                        </div>
                        <div className={styles.specItem}>
                            <strong>Size:</strong> {product.size}
                        </div>
                    </div>

                    <div className={styles.actions}>
                        <a href="/contact">
                            <Button variant="primary" size="lg">Request Quote</Button>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
