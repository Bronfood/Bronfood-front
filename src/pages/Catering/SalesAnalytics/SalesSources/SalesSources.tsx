import { useState } from 'react';
import styles from './SalesSources.module.scss';
import { AnalyticsFulfillment, AnalyticsSource } from '../../../../utils/api/analyticsService/analyticsService';

type SalesSourcesProps = {
    sources: AnalyticsSource[];
    manualPercent: number;
    platformPercent: number;
};

const SalesProgressBar = ({ manualPercent, platformPercent }: { manualPercent: number; platformPercent: number }) => {
    return (
        <div className={styles.wrapper}>
            <div className={styles.progress}>
                <div className={styles.progress__manual} style={{ width: `${manualPercent}%` }} />
                <div className={styles.progress__platform} style={{ width: `${platformPercent}%` }} />
            </div>
        </div>
    );
};

const FulfillmentItem = ({ item }: { item: AnalyticsFulfillment }) => {
    return (
        <div className={styles.item__child}>
            <div className={styles.item__info}>
                <span className={styles.item__icon} data-type={item.type} />
                <span className={styles.item__name}>{item.type}</span>
                <span className={styles.item__count}>{item.quantity} заказа</span>
            </div>
            <div className={styles.item__amount}>{item.amount.toLocaleString('ru-RU')} ₸</div>
        </div>
    );
};

const SourceItem = ({ source, onOpen, isOpen }: { source: AnalyticsSource; onOpen: (id: number) => void; isOpen: boolean }) => {
    const hasChildren = source.fulfillments && source.fulfillments.length > 0;

    return (
        <div className={styles.item}>
            <button className={styles.item__header} onClick={() => hasChildren && onOpen(source.id)} style={{ cursor: hasChildren ? 'pointer' : 'default' }}>
                <div className={styles.item__info}>
                    <span className={styles.item__icon} data-type={source.type} />
                    <span className={styles.item__name}>{source.type}</span>
                </div>
                <div className={styles.item__amount}>
                    {source.amount.toLocaleString('ru-RU')} ₸{hasChildren && <span className={`${styles.item__arrow} ${isOpen ? styles.item__arrow_open : ''}`} />}
                </div>
            </button>

            {hasChildren && (
                <div className={`${styles.item__details} ${isOpen ? styles.item__details_open : ''}`}>
                    <div className={styles.item__detailsInner}>
                        {source.fulfillments.map((fulfillment) => (
                            <FulfillmentItem key={fulfillment.id} item={fulfillment} />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

const SalesSources = ({ sources, manualPercent, platformPercent }: SalesSourcesProps) => {
    const [openId, setOpenId] = useState<number | null>(null);

    const handleToggle = (id: number) => {
        setOpenId((prev) => (prev === id ? null : id));
    };

    return (
        <div className={styles.container}>
            <SalesProgressBar manualPercent={manualPercent} platformPercent={platformPercent} />
            <div className={styles.list}>
                {sources.map((source) => {
                    return <SourceItem key={source.id} source={source} onOpen={handleToggle} isOpen={openId === source.id} />;
                })}
            </div>
        </div>
    );
};

export default SalesSources;
