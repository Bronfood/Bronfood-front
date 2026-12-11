import styles from './StatCards.module.scss';

type StatCardProps = {
    title: string;
    value: string | number;
    currency?: string;
    change?: number;
};

const StatCard = ({ title, value, currency, change }: StatCardProps) => {
    const hasChange = change !== undefined && change !== null;
    const isPositive = hasChange && change > 0;

    return (
        <div className={styles.card}>
            <div className={styles.card__header}>
                <span className={styles.card__title}>{title}</span>
                {hasChange && (
                    <span className={`${styles.card__badge} ${isPositive ? styles.card__badge_green : styles.card__badge_red}`}>
                        <span className={styles.card__arrow}>{isPositive ? '↑' : '↓'}</span>
                        {isPositive ? '+' : ''}
                        {change}%
                    </span>
                )}
            </div>
            <div className={styles.card__value}>
                {value} {currency && <span className={styles.card__currency}>{currency}</span>}
            </div>
        </div>
    );
};

const StatCards = ({ stats }: { stats: StatCardProps[] }) => {
    return (
        <div className={styles.cards}>
            {stats.map((stat, index) => (
                <StatCard key={index} {...stat} />
            ))}
        </div>
    );
};

export default StatCards;
