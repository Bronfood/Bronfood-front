import { useTranslation } from 'react-i18next';
import Button from '../../../../../components/Button/Button';
import styles from './AccordionDetails.module.scss';
import { AdminOrder, ChoiceInAdminOrder, DeliveryData, MealInAdminOrder } from '../../../../../utils/api/adminService/adminService';
import { Dispatch, SetStateAction } from 'react';
import { OrderStatus } from '../../Orders';
import { useAdminOrdersMutations } from '../../../../../utils/hooks/useAdminOrders/useAdminOrders';

function Meal({ meal, count, choices }: { meal: MealInAdminOrder; count: number; choices: ChoiceInAdminOrder[] }) {
    return (
        <li className={styles.meal}>
            <div className={styles.meal__info}>
                <span className={styles.meal__name}>{meal.name}</span>
                {count > 1 ? <span className={styles.meal__count}>{` x${count}`}</span> : null}
                <span className={styles.meal__price}>{`${meal.price} ₸`}</span>
            </div>
            <ul className={styles.meal__features}>
                {choices &&
                    choices.map((choice, index) => {
                        return (
                            <li key={`${choice.name}-${index}`} className={styles.meal__features_item}>
                                <p className={styles.meal__features_info}>
                                    <span>{choice.name}</span>
                                    <span>{`${choice.price} ₸`}</span>
                                </p>
                            </li>
                        );
                    })}
            </ul>
        </li>
    );
}

function PaymentToggle({ isChecked, onChange, disabled }: { isChecked: boolean; onChange: () => void; disabled?: boolean }) {
    return (
        <button type="button" role="switch" aria-checked={isChecked} className={styles.slider} onClick={onChange} disabled={disabled}>
            <span className={`${styles.slider__handle} ${isChecked ? styles.slider__handle_active : ''}`} />
        </button>
    );
}

function OrderCancelButton({ id, setOrderStatus }: { id: number; setOrderStatus: Dispatch<SetStateAction<OrderStatus>> }) {
    const handleCancelClick = () => {
        setOrderStatus({
            id,
            status: 'cancel',
            confirmQuestion: 'cancelOrder',
            isConfirmationPopupOpen: true,
        });
    };

    return <button className={styles.details__delete} onClick={handleCancelClick} />;
}

function OrderDeliveryDetails({ delivery }: { delivery: DeliveryData }) {
    const { t } = useTranslation();
    return (
        <div className={styles.delivery}>
            <p className={styles.delivery__address}>
                <span className={styles.delivery__address_title}>{t('pages.admin.address')}:</span>
                <span className={styles.delivery__address_text}>{`ул. ${delivery.street}, д. ${delivery.house}, кв. ${delivery.apartment}`}</span>
            </p>
            {delivery.note && <p className={styles.delivery__note}>{delivery.note}</p>}
        </div>
    );
}

function OrderNotAcceptedDetails({ id, setOrderStatus }: { id: number; setOrderStatus: Dispatch<SetStateAction<OrderStatus>> }) {
    const { t } = useTranslation();
    const handleAcceptClick = () => {
        setOrderStatus({
            id,
            status: 'accepted',
            confirmQuestion: 'acceptOrder',
            isConfirmationPopupOpen: true,
        });
    };
    return <Button onClick={handleAcceptClick}>{t('pages.admin.accept')}</Button>;
}

function OrderCookingDetails({ id, setOrderStatus }: { id: number; setOrderStatus: Dispatch<SetStateAction<OrderStatus>> }) {
    const { t } = useTranslation();
    const handleReadyClick = () => {
        setOrderStatus({
            id,
            status: 'ready',
            confirmQuestion: 'isOrderReady',
            isConfirmationPopupOpen: true,
        });
    };

    return <Button onClick={handleReadyClick}>{t('pages.admin.orderReady')}</Button>;
}

function OrderReadyDetails({ id, setOrderStatus }: { id: number; setOrderStatus: Dispatch<SetStateAction<OrderStatus>> }) {
    const { t } = useTranslation();
    const handleClick = () => {
        setOrderStatus({
            id,
            status: 'completed',
            confirmQuestion: 'issueOrder',
            isConfirmationPopupOpen: true,
        });
    };
    return <Button onClick={handleClick}>{t('pages.admin.complete')}</Button>;
}

function OrderArchiveDetails({ issuedAt }: { issuedAt: Date | '' }) {
    const { t } = useTranslation();
    const hours = issuedAt instanceof Date ? issuedAt.getHours() : 0;
    const minutes = issuedAt instanceof Date ? issuedAt.getMinutes() : 0;
    const time = issuedAt !== '' ? ` ${hours}:${minutes < 10 ? `0${minutes}` : minutes}` : '';
    return (
        <div className={styles.details__archive}>
            <p className={styles.details__archive_text}>
                {t('pages.admin.issuedTime')}
                <span className={styles.details__archive_time}>{time}</span>
            </p>
            <div className={styles.details__archive_icon}></div>
        </div>
    );
}

function AccordionDetails({ order, setOrderStatus, isOpen, isPaid }: { order: AdminOrder; setOrderStatus: Dispatch<SetStateAction<OrderStatus>>; isOpen: boolean; isPaid: boolean }) {
    const { t } = useTranslation();
    const { id, meals, status, source, issuedAt, delivery } = order;

    const { changeAdminOrderPaid } = useAdminOrdersMutations();

    const handlePaidToggle = () => {
        changeAdminOrderPaid.mutate({
            id,
            isPaid: !isPaid,
        });
    };

    return (
        <div className={styles.details}>
            {isOpen && (
                <>
                    <ul className={styles.details__meals}>
                        {meals.map((meal, index) => (
                            <Meal key={`${meal.meal.name}-${index}`} meal={meal.meal} count={meal.count} choices={meal.choices} />
                        ))}
                    </ul>
                    {delivery && (
                        <>
                            <hr className={styles.details__divider} />
                            <OrderDeliveryDetails delivery={delivery} />{' '}
                        </>
                    )}
                </>
            )}

            <hr className={styles.details__divider} />
            {status !== 'archive' &&
                (source === 'system' ? (
                    <div className={styles.details__marketplace}>
                        <span className={styles.details__marketplace_icon} />
                        <span className={styles.details__marketplace_text}>{t('pages.admin.paidByMarketplace')}</span>
                    </div>
                ) : (
                    <div className={styles.details__summary}>
                        <div className={styles.details__payment}>
                            <span className={styles.details__payment_text}>{isPaid ? t('pages.admin.paid') : t('pages.admin.notPaid')}</span>
                            <PaymentToggle isChecked={isPaid} onChange={handlePaidToggle} disabled={changeAdminOrderPaid.isPending} />
                        </div>
                        <OrderCancelButton id={id} setOrderStatus={setOrderStatus} />
                    </div>
                ))}

            {isOpen && <div className={styles.details__actions}>{status === 'paid' || status === 'created' ? isPaid && <OrderNotAcceptedDetails id={id} setOrderStatus={setOrderStatus} /> : status === 'accepted' ? <OrderCookingDetails id={id} setOrderStatus={setOrderStatus} /> : status === 'ready' ? <OrderReadyDetails id={id} setOrderStatus={setOrderStatus} /> : status === 'archive' ? <OrderArchiveDetails issuedAt={issuedAt} /> : null}</div>}
        </div>
    );
}

export default AccordionDetails;
