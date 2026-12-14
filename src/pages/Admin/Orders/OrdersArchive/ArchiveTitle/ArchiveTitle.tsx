import { useEffect, useState } from 'react';
import styles from './ArchiveTitle.module.scss';

function ArchiveTitle({ title, close }: { title: string; close: () => void }) {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className={`${styles['title']} ${isScrolled ? styles['title_scrolled'] : ''}`}>
            <h1 className={`${styles['title__text']} ${isScrolled ? styles['title__text_scrolled'] : ''}`}>{title}</h1>
            <div className={`${styles['title__close']} ${isScrolled ? styles['title__close_scrolled'] : ''}`} onClick={close} />
        </div>
    );
}

export default ArchiveTitle;
