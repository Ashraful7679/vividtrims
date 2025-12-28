import Button from '@/components/Button/Button';
import styles from './page.module.css';

const JOBS = [
    {
        id: 1,
        title: 'Production Manager',
        type: 'Full-time',
        location: 'Dhaka, Bangladesh',
        description: 'We are looking for an experienced Production Manager to oversee our manufacturing operations, ensuring quality and efficiency standards are met.'
    },
    {
        id: 2,
        title: 'Quality Control (QC) Manager',
        type: 'Full-time',
        location: 'Dhaka, Bangladesh',
        description: 'Ensure our vibrant trims meet the highest international standards. You will be responsible for inspecting materials and final products.'
    },
    {
        id: 3,
        title: 'HR Manager',
        type: 'Full-time',
        location: 'Dhaka, Bangladesh',
        description: 'Manage our most valuable asset - our people. Responsibilities include recruitment, employee relations, and maintaining a positive work culture.'
    }
];

export const metadata = {
    title: 'Careers - Vivid Trims',
    description: 'Join the Vivid Trims team. Current openings for Production, QC, and HR Managers.',
};

export default function CareersPage() {
    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1>Join Our Team</h1>
                <p>Be a part of a vibrant company shaping the future of fashion accessories.</p>
            </header>

            <div className={styles.list}>
                {JOBS.map(job => (
                    <div key={job.id} className={styles.card}>
                        <div className={styles.info}>
                            <h2>{job.title}</h2>
                            <div className={styles.meta}>
                                <span>{job.type}</span> &bull; <span>{job.location}</span>
                            </div>
                            <p className={styles.description}>{job.description}</p>
                        </div>
                        <div className={styles.action}>
                            <a href="mailto:careers@vividtrims.com">
                                <Button variant="secondary">Apply Now</Button>
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
