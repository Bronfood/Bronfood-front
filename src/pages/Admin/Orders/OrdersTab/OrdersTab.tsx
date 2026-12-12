import { useTranslation } from 'react-i18next';
import styles from './OrdersTab.module.scss';
import { TabNames } from '../Orders';

type OrdersTabProps = {
    name: TabNames;
    tab: TabNames;
    selectTab: (tab: TabNames) => void;
    count?: number;
};

function OrdersTab({ name, tab, selectTab, count }: OrdersTabProps) {
    const { t } = useTranslation();
    const handleChange = () => {
        selectTab(name);
    };
    const isActive = tab === name;

    return (
        <label className={`${styles['orders-tab']} ${isActive ? styles['orders-tab_active'] : ''}`}>
            <input className={styles['orders-tab_input']} type="checkbox" defaultChecked={false} onChange={handleChange} />
            <span className={styles['orders-tab_text']}>{t(`pages.admin.${name}`)}</span>
            {count && count > 0 && <span className={styles['orders-tab_count']}>{count}</span>}
        </label>
    );
}

export default OrdersTab;
