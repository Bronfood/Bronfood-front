import { MouseEvent, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import styles from './AdminFooter.module.scss';
import { useEmptyAdminBasket, useGetAdminBasket } from '../../../utils/hooks/useAdminBasket/useAdminBasket';
import { useAdminOrderContext } from '../../../utils/hooks/useAdminOrders/useAdminOrderContext';
import { BASKET_STEP_PATH, CLIENT_STEP_PATH, MEAL_STEP_PATH, NEW_ORDER_PATH } from '../../../utils/consts';

function NewOrderLinks({ count, isClientDataValid }: { count: number; isClientDataValid: boolean }) {
    const { t } = useTranslation();
    const { pathname } = useLocation();

    const isClientActive = pathname === CLIENT_STEP_PATH;
    const isFoodActive = pathname === MEAL_STEP_PATH;
    const isBasketActive = pathname === BASKET_STEP_PATH;
    const isFoodDisabled = !isClientDataValid;
    const isBasketDisabled = count === 0 || !isClientDataValid;

    const preventIf = (disabled: boolean) => (e: MouseEvent) => {
        if (disabled) e.preventDefault();
    };
    const disabledLinkProps = (disabled: boolean) => (disabled ? { 'aria-disabled': true, tabIndex: -1 } : {});

    return (
        <>
            <Link to={CLIENT_STEP_PATH} title={t('pages.admin.aboutClient')} className={styles['admin-footer__element_container']}>
                <span className={`${styles['admin-footer__icon']} ${styles['admin-footer__client']}`} />
                <h3 className={`${styles['admin-footer__element_title']} ${isClientActive ? styles['admin-footer__element_title_active'] : ''}`}>{t('pages.admin.aboutClient')}</h3>
            </Link>
            <Link to={MEAL_STEP_PATH} title={t('pages.admin.order')} className={`${styles['admin-footer__element_container']} ${!isClientDataValid ? styles['admin-footer__element_container_disabled'] : ''}`} onClick={preventIf(isFoodDisabled)} {...disabledLinkProps(isFoodDisabled)}>
                <span className={`${styles['admin-footer__icon']} ${styles['admin-footer__food']} ${isFoodDisabled ? styles['admin-footer__food_disabled'] : ''}`} />
                <h3 className={`${styles['admin-footer__element_title']} ${!isClientDataValid ? styles['admin-footer__element_title_disabled'] : ''} ${isFoodActive ? styles['admin-footer__element_title_active'] : ''}`}>{t('pages.admin.order')}</h3>
            </Link>
            <Link to={BASKET_STEP_PATH} title={t('pages.admin.basket')} className={`${styles['admin-footer__element_container']} ${isBasketDisabled ? styles['admin-footer__element_container_disabled'] : ''}`} onClick={preventIf(isBasketDisabled)} {...disabledLinkProps(isBasketDisabled)}>
                <span className={`${styles['admin-footer__icon']} ${styles['admin-footer__basket']} ${isBasketDisabled ? styles['admin-footer__basket_empty'] : ''}`}>{count > 0 && <span className={`${styles['admin-footer__basket_count']} ${!isClientDataValid ? styles['admin-footer__basket_count_disabled'] : ''}`}>{count}</span>}</span>
                <h3 className={`${styles['admin-footer__element_title']} ${isBasketDisabled ? styles['admin-footer__element_title_disabled'] : ''} ${isBasketActive ? styles['admin-footer__element_title_active'] : ''}`}>{t('pages.admin.basket')}</h3>
            </Link>
        </>
    );
}

function AdminFooter() {
    const { t } = useTranslation();
    const { pathname } = useLocation();
    const { clientData, isClientDataValid } = useAdminOrderContext();
    const { data: basket, isLoading } = useGetAdminBasket();
    const { mutate: emptyBasket, isPending: isClearingBasket } = useEmptyAdminBasket();

    const isOrdersActive = pathname === '/manager/orders';
    const isStockActive = pathname === '/manager/stock';
    const isNewOrderActive = pathname.startsWith(NEW_ORDER_PATH);

    const count = basket?.data?.meals?.reduce((sum, m) => sum + m.count, 0) ?? 0;
    const hasClientChanges = !!clientData.user_name || !!clientData.user_phone || !!clientData.delivery?.street || !!clientData.delivery?.house;
    const hasDraft = !isClearingBasket && (count > 0 || hasClientChanges);
    const basketId = basket?.data?.id;
    const hasCheckedInitialBasket = useRef(false);

    useEffect(() => {
        if (isLoading || basket === undefined) return;
        if (hasCheckedInitialBasket.current) return;
        if (isNewOrderActive) {
            hasCheckedInitialBasket.current = true;
            return;
        }
        if (basketId && count > 0 && !hasClientChanges) {
            emptyBasket(basketId);
        }
        hasCheckedInitialBasket.current = true;
    }, [isLoading, basket, basketId, count, hasClientChanges, emptyBasket, isNewOrderActive]);

    return (
        <footer className={styles['admin-footer']}>
            <div className={`${styles['admin-footer__container']}`}>
                <Link to={isOrdersActive ? '/manager' : '/manager/orders'} title={t('pages.admin.main')} className={styles['admin-footer__element_container']}>
                    <button title={t('pages.admin.main')} className={`${styles['admin-footer__icon']} ${styles['admin-footer__orders']}`} />
                    <h3 className={`${styles['admin-footer__element_title']} ${isOrdersActive ? styles['admin-footer__element_title_active'] : ''}`}>{t('pages.admin.main')}</h3>
                </Link>
                {isNewOrderActive ? (
                    <NewOrderLinks count={count} isClientDataValid={isClientDataValid} />
                ) : (
                    <>
                        <Link to={NEW_ORDER_PATH} title={hasDraft ? t('pages.admin.continueOrder') : t('pages.admin.newOrder')} className={styles['admin-footer__element_container']}>
                            <button title={t('pages.admin.continueOrder')} className={`${styles['admin-footer__button-wrapper']} ${hasDraft ? styles['admin-footer__draft'] : styles['admin-footer__new-order']}`}>
                                <div className={`${styles['admin-footer__button-wrapper_icon']} ${hasDraft ? styles['admin-footer__draft_continue'] : styles['admin-footer__new-order_now']}`} />
                            </button>
                            <h3 className={`${styles['admin-footer__element_title']} ${styles['admin-footer__element_title_active']} ${hasDraft ? styles['admin-footer__element_title_draft'] : ''}`}>{hasDraft ? t('pages.admin.continueOrder') : t('pages.admin.newOrder')}</h3>
                        </Link>

                        <Link to={isStockActive ? '/manager' : '/manager/stock'} className={styles['admin-footer__element_container']}>
                            <button
                                title={t('pages.admin.stock')}
                                className={`
                            ${styles['admin-footer__icon']}
                            ${styles['admin-footer__stock']}
                        `}
                            />
                            <h3 className={`${styles['admin-footer__element_title']} ${isStockActive ? styles['admin-footer__element_title_active'] : ''}`}>{t('pages.admin.stock')}</h3>
                        </Link>
                    </>
                )}
            </div>
        </footer>
    );
}

export default AdminFooter;
