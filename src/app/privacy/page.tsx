import styles from './page.module.css';

export const metadata = {
    title: 'Privacy Policy - Vivid Trims',
};

export default function PrivacyPage() {
    return (
        <div className={styles.container}>
            <h1>Privacy Policy</h1>
            <div className={styles.content}>
                <p>Last updated: December 28, 2025</p>

                <h2>1. Introduction</h2>
                <p>Welcome to Vivid Trims. We respect your privacy and are committed to protecting your personal data.</p>

                <h2>2. Data We Collect</h2>
                <p>We may collect personal identification information (Name, email address, phone number, etc.) when you fill out our contact forms.</p>

                <h2>3. How We Use Your Data</h2>
                <p>We use your data to provide our services, process your orders, and communicate with you.</p>

                <h2>4. Contact Us</h2>
                <p>If you have any questions about this Privacy Policy, please contact us at info@vividtrims.com.</p>
            </div>
        </div>
    );
}
