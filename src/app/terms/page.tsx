import styles from './page.module.css';

export const metadata = {
    title: 'Terms of Service - Vivid Trims',
};

export default function TermsPage() {
    return (
        <div className={styles.container}>
            <h1>Terms of Service</h1>
            <div className={styles.content}>
                <p>Last updated: December 28, 2025</p>

                <h2>1. Acceptance of Terms</h2>
                <p>By accessing this website, we assume you accept these terms and conditions. Do not continue to use Vivid Trims if you do not agree to take all of the terms and conditions stated on this page.</p>

                <h2>2. Products</h2>
                <p>All products are subject to availability. We reserve the right to discontinue any product at any time.</p>

                <h2>3. License</h2>
                <p>Unless otherwise stated, Vivid Trims and/or its licensors own the intellectual property rights for all material on Vivid Trims. All intellectual property rights are reserved.</p>
            </div>
        </div>
    );
}
