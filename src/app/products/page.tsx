'use client';

import { useState } from 'react';
import ProductCard from '@/components/ProductCard/ProductCard';
import styles from './page.module.css';

const PRODUCTS = [
    { id: '1', name: 'Neon Green Button', category: 'Buttons', image: '/img/neon-green-button.avif', description: 'Vibrant neon green buttons for modern apparel.' },
    { id: '2', name: 'Gold Embroidered Lace', category: 'Laces', image: '/img/gold-embroidered-lace.avif', description: 'Intricate gold lace for premium designs.' },
    { id: '3', name: 'Crystal Beads', category: 'Embellishments', image: '/img/crystal-beads.avif', description: 'Sparkling crystal beads for evening wear.' },
    { id: '4', name: 'Heavy Duty Metal Zipper', category: 'Zippers', image: '/img/heavy-duty-metal-zipper.avif', description: 'Durable metal zippers for jackets and bags.' },
    { id: '5', name: 'Satin Ribbon - Red', category: 'Ribbons', image: '/img/satin-ribbon-red.avif', description: 'Smooth satin ribbon in bold red.' },
    { id: '6', name: 'Custom Logo Patch', category: 'Custom Designs', image: '/img/custom-logo-patch.avif', description: 'Tailor-made patches with your brand logo.' },
    { id: '7', name: 'Wooden Buttons', category: 'Buttons', image: '/img/wooden-buttons.avif', description: 'Eco-friendly wooden buttons.' },
    { id: '8', name: 'Sequined Trim', category: 'Embellishments', image: '/img/sequined-trim.avif', description: 'Flashy sequined trims for party costumes.' },
];

const CATEGORIES = ['All', 'Buttons', 'Laces', 'Embellishments', 'Zippers', 'Ribbons', 'Custom Designs'];

export default function ProductsPage() {
    const [filter, setFilter] = useState('All');

    const filteredProducts = filter === 'All'
        ? PRODUCTS
        : PRODUCTS.filter(p => p.category === filter);

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1>Our Collection</h1>
                <p>Explore our wide range of high-quality, vibrant garment accessories.</p>
            </header>

            <div className={styles.filterBar}>
                {CATEGORIES.map(cat => (
                    <button
                        key={cat}
                        className={`${styles.filterBtn} ${filter === cat ? styles.active : ''}`}
                        onClick={() => setFilter(cat)}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <div className={styles.grid}>
                {filteredProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
}
