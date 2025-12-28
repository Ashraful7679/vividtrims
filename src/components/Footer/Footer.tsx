import Link from 'next/link';
import styles from './Footer.module.css';
import { FaFacebook, FaInstagram, FaLinkedin } from 'react-icons/fa';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.column}>
                    <h3>Vivid Trims</h3>
                    <p>Delivering premium, vibrant trims to elevate garments and decor.</p>
                </div>
                <div className={styles.column}>
                    <h4>Quick Links</h4>
                    <Link href="/products">Products</Link>
                    <Link href="/about">About Us</Link>
                    <Link href="/careers">Careers</Link>
                    <Link href="/contact">Contact</Link>
                    <Link href="/privacy">Privacy Policy</Link>
                    <Link href="/terms">Terms of Service</Link>
                </div>
                <div className={styles.column}>
                    <h4>Newsletter</h4>
                    <form className={styles.newsletterForm}>
                        <input type="email" placeholder="Your email" />
                        <button type="button">Subscribe</button>
                    </form>
                    <div className={styles.socials}>
                        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                            <FaFacebook size={24} />
                        </a>
                        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                            <FaInstagram size={24} />
                        </a>
                        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                            <FaLinkedin size={24} />
                        </a>
                    </div>
                </div>
            </div>
            <div className={styles.copyright}>
                &copy; {new Date().getFullYear()} Vivid Trims All rights reserved.
            </div>
        </footer>
    );
}
