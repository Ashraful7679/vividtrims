'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './Header.module.css';

export default function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const toggleMobileMenu = () => {
        setMobileMenuOpen(!mobileMenuOpen);
    };

    const closeMobileMenu = () => {
        setMobileMenuOpen(false);
    };

    return (
        <header className={styles.header}>
            <div className={styles.container}>
                <div className={styles.logo}>
                    <Link href="/" onClick={closeMobileMenu}>Vivid Trims</Link>
                </div>

                {/* Desktop Navigation */}
                <nav className={styles.nav}>
                    <Link href="/" className={styles.navLink}>Home</Link>
                    <Link href="/about" className={styles.navLink}>About</Link>
                    <Link href="/products" className={styles.navLink}>Products</Link>
                    <Link href="/gallery" className={styles.navLink}>Gallery</Link>
                    <Link href="/careers" className={styles.navLink}>Careers</Link>
                    <Link href="/contact" className={styles.navLink}>Contact</Link>
                </nav>

                {/* Mobile Hamburger Button */}
                <button
                    className={styles.hamburger}
                    onClick={toggleMobileMenu}
                    aria-label="Toggle menu"
                >
                    <span className={mobileMenuOpen ? styles.hamburgerOpen : ''}></span>
                    <span className={mobileMenuOpen ? styles.hamburgerOpen : ''}></span>
                    <span className={mobileMenuOpen ? styles.hamburgerOpen : ''}></span>
                </button>

                {/* Mobile Navigation Menu */}
                <nav className={`${styles.mobileNav} ${mobileMenuOpen ? styles.mobileNavOpen : ''}`}>
                    <Link href="/" className={styles.mobileNavLink} onClick={closeMobileMenu}>Home</Link>
                    <Link href="/about" className={styles.mobileNavLink} onClick={closeMobileMenu}>About</Link>
                    <Link href="/products" className={styles.mobileNavLink} onClick={closeMobileMenu}>Products</Link>
                    <Link href="/gallery" className={styles.mobileNavLink} onClick={closeMobileMenu}>Gallery</Link>
                    <Link href="/careers" className={styles.mobileNavLink} onClick={closeMobileMenu}>Careers</Link>
                    <Link href="/contact" className={styles.mobileNavLink} onClick={closeMobileMenu}>Contact</Link>
                </nav>

                {/* Mobile Menu Overlay */}
                {mobileMenuOpen && (
                    <div className={styles.overlay} onClick={closeMobileMenu}></div>
                )}
            </div>
        </header>
    );
}
