import { Dispatch, SetStateAction, useState } from 'react';
import styles from './Accordion.module.scss';
import { AdminOrder } from '../../../../../utils/api/adminService/adminService';
import { OrderStatus } from '../../Orders';
import { useTranslation } from 'react-i18next';
import AccordionDetails from '../AccordionDetails/AccordionDetails';
import { formatTimeOnly } from '../../../../../utils/serviceFuncs/formatDateToString';

function Accordion({ content, isArchive, setOrderStatus }: { content: AdminOrder; isArchive: boolean; setOrderStatus: Dispatch<SetStateAction<OrderStatus>> }) {
    const { t } = useTranslation();
    const [isOpen, setIsOpen] = useState(false);
    const [isPaid, setIsPaid] = useState(content.status !== 'created');
    const summary = content.meals.map((meal) => meal.meal.name).join(', ');
    const totalPrice = content.meals.reduce((acc, current) => {
        return acc + current.count * current.meal.price;
    }, 0);

    return (
        <li className={`${styles.accordion} ${isOpen ? styles.accordion_active : ''}`}>
            <button type="button" className={styles.accordion__button} onClick={() => setIsOpen(!isOpen)}>
                <div className={styles.accordion__info}>
                    {content.orderCode ? <h3 className={`${styles.accordion__ordercode} ${isArchive ? styles.accordion__ordercode_archive : ''}`}>{`#${content.orderCode}`}</h3> : <span className={styles.accordion__nan}>{t('pages.admin.noOrderCode')}</span>}
                    {content.userName ? <h3 className={`${styles.accordion__username} ${isArchive ? styles.accordion__username_archive : ''}`}> {content.userName}</h3> : <span className={styles.accordion__guest}> {t('pages.admin.guest')}</span>}

                    <span className={styles.accordion__fulfillment}>
                        {content.status === 'scheduled' ? (
                            <>
                                {content.fulfillment === 'delivery' && <div className={`${styles.accordion__fulfillment_delivery} ${styles.accordion__fulfillment_icon}`} />}
                                {content.fulfillment === 'pickup' && <div className={`${styles.accordion__fulfillment_pickup} ${styles.accordion__fulfillment_icon}`} />}
                                {content.fulfillment === 'dine_in' && <div className={`${styles.accordion__fulfillment_dine_in} ${styles.accordion__fulfillment_icon}`} />}

                                <span>{content.scheduledFor ? formatTimeOnly(content.scheduledFor) : t(`pages.admin.${content.fulfillment}`)}</span>
                            </>
                        ) : (
                            <span>{t(`pages.admin.${content.fulfillment}`)}</span>
                        )}
                    </span>
                </div>
                <div className={styles.accordion__arrow}>
                    <span className={styles.accordion__price}>{`${totalPrice} ₸`}</span>
                    <span className={`${styles.accordion__chevron} ${isOpen ? styles.accordion__chevron_open : ''}`} />
                </div>
            </button>

            {!isOpen && <p className={styles.accordion__text}>{summary}</p>}

            <AccordionDetails order={content} setOrderStatus={setOrderStatus} isOpen={isOpen} isPaid={isPaid} setIsPaid={setIsPaid} />
        </li>
    );
}

export default Accordion;
