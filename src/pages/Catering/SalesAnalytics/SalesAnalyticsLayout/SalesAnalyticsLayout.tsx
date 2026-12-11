import { ReactNode } from 'react';
import styles from './SalesAnalyticsLayout.module.scss';
import Preloader from '../../../../components/Preloader/Preloader';

type SalesAnalyticsLayoutProps = {
    isPending: boolean;
    isEmpty: boolean;
    children: ReactNode;
};

const SalesAnalyticsLayout = ({ isPending, isEmpty, children }: SalesAnalyticsLayoutProps) => {
    return (
        <div className={styles.wrapper}>
            {isPending ? (
                <Preloader />
            ) : isEmpty ? (
                <div className={styles.empty}>
                    <h3 className={styles.empty__text}>Статистика появится после первых заказов.</h3>
                </div>
            ) : (
                <div className={styles.layout}>{children}</div>
            )}
        </div>
    );
};

export default SalesAnalyticsLayout;
