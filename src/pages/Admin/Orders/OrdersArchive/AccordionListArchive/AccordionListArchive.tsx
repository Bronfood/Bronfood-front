import styles from './AccordionListArchive.module.scss';
import AccordionArchive from './AccordionArchive/AccordionArchive';
import { useTranslation } from 'react-i18next';
import { AdminOrder } from '../../../../../utils/api/adminService/adminService';

export function AccordionListArchive({ dates, content }: { dates: string[]; content: AdminOrder[] }) {
    return (
        <ul className={`${styles['accordion-list-archive']} bronfood-scrollbar`}>
            {dates.map((date, index) => {
                const orders = content.filter((order) => {
                    const d = order.issuedAt;
                    if (d instanceof Date) {
                        const day = d.getDate() > 9 ? `${d.getDate()}` : `0${d.getDate()}`;
                        const month = d.getMonth() + 1 > 9 ? `${d.getMonth() + 1}` : `0${d.getMonth() + 1}`;
                        const year = `${d.getFullYear()}`;

                        return date === `${day}.${month}.${year}`;
                    } else return false;
                });

                if (orders.length === 0) return null;

                return <AccordionArchive key={`${date}-${index}`} content={date} orders={orders} />;
            })}
        </ul>
    );
}

export function AccordionListArchiveEmpty() {
    const { t } = useTranslation();
    return <h2 className={styles['accordion-list-empty']}>{t('pages.admin.noOrdersArchive')}</h2>;
}
