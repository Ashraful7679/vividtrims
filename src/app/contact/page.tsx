import ContactForm from '@/components/ContactForm/ContactForm';
import styles from './page.module.css';

export const metadata = {
    title: 'Contact Us - Vivid Trims',
    description: 'Get in touch with Vivid Trims for your garment accessory needs.',
};

export default function ContactPage() {
    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1>Contact Us</h1>
                <p>We&apos;d love to hear from you. Reach out for quotes, designs, or general inquiries.</p>
            </header>

            <div className={styles.content}>
                <div className={styles.info}>
                    <div className={styles.infoBlock}>
                        <h2>Visit Us</h2>
                        <p>174 Arambagh, Motijheel
                            <br />Dhaka, Bangladesh- 1000</p>
                    </div>
                    <div className={styles.infoBlock}>
                        <h2>Email Us</h2>
                        <p><a href="mailto:info@vividtrims.com">info@vividtrims.com</a></p>
                    </div>
                    <div className={styles.infoBlock}>
                        <h2>Call Us</h2>
                        <p><a href="tel:+8801716208096">01716-208096</a></p>
                    </div>

                    <div className={styles.mapContainer}>
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3652.4508284288777!2d90.41684797589667!3d23.731297689508416!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b85ba100aa05%3A0x7a724be120b9f0b!2s174%20Arambagh%20Lane%20Number%201%2C%20Dhaka%201000!5e0!3m2!1sen!2sbd!4v1766925055873!5m2!1sen!2sbd"
                            width="100%"
                            height="300"
                            style={{ border: 0, borderRadius: '8px' }}
                            allowFullScreen={true}
                            loading="lazy"
                        ></iframe>
                    </div>
                </div>

                <div className={styles.formWrapper}>
                    <ContactForm />
                </div>
            </div>
        </div>
    );
}
