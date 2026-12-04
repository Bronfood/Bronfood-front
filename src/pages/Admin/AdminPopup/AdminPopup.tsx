import { ReactNode } from 'react';
import styles from './AdminPopup.module.scss';
import Button from '../../../components/ButtonIconSquare/ButtonIconSquare';
import { useEsc } from '../../../utils/hooks/useEsc/useEsc';

type AdminPopupProps = {
    close?: () => void;
    isConfirmationPopupOpen?: boolean;
    children?: ReactNode;
};

const AdminPopup = ({ close, isConfirmationPopupOpen, children }: AdminPopupProps) => {
    useEsc(() => {
        if (!isConfirmationPopupOpen && close) {
            close();
        }
    }, [isConfirmationPopupOpen, close]);

    return (
        <div className={styles['admin-popup']}>
            {close && (
                <div className={`${styles['admin-popup_button']} ${styles['admin-popup_button_close']}`}>
                    <Button type="button" onClick={close} icon="close" />
                </div>
            )}
            {children}
        </div>
    );
};

export default AdminPopup;
