import { useState } from 'react';
import AdminPopup from '../AdminPopup/AdminPopup';
import OrdersTabs from './OrdersTabs/OrdersTabs';
import OrdersNotAccepted from './OrdersNotAccepted/OrdersNotAccepted';
import OrdersBeingPrepared from './OrdersBeingPrepared/OrdersBeingPrepared';
import { useAdminOrdersMutations } from '../../../utils/hooks/useAdminOrders/useAdminOrders';
import AdminConfirmation from '../AdminConfirmation/AdminConfirmation';
import { AdminOrderStatus } from '../../../utils/api/adminService/adminService';
import OrdersReady from './OrdersReady/OrdersReady';
import OrdersPreorder from './OrdersPreorder/OrdersPreorder';

export type TabNames = 'new' | 'inProgress' | 'ready' | 'preorder';

const tabNames: TabNames[] = ['new', 'inProgress', 'ready', 'preorder'];

export type OrderStatus = {
    id: number | null;
    status: AdminOrderStatus;
    confirmQuestion: string;
    isConfirmationPopupOpen: boolean;
};

function Orders() {
    const [tab, setTab] = useState<TabNames>('new');
    const [orderStatus, setOrderStatus] = useState<OrderStatus>({
        id: null,
        status: 'created',
        confirmQuestion: '',
        isConfirmationPopupOpen: false,
    });
    const { changeAdminOrderStatus } = useAdminOrdersMutations();
    const selectTab = (nextTab: TabNames) => setTab(nextTab);
    const onSubmit = async () => {
        await changeAdminOrderStatus.mutateAsync({ id: orderStatus.id as unknown as number, status: orderStatus.status });
        setOrderStatus({ ...orderStatus, isConfirmationPopupOpen: false });
    };

    return (
        <>
            <AdminPopup>
                {tab === 'new' && <OrdersNotAccepted setOrderStatus={setOrderStatus} />}
                {tab === 'inProgress' && <OrdersBeingPrepared setOrderStatus={setOrderStatus} />}
                {tab === 'ready' && <OrdersReady setOrderStatus={setOrderStatus} />}
                {tab === 'preorder' && <OrdersPreorder setOrderStatus={setOrderStatus} />}
            </AdminPopup>
            <OrdersTabs tabNames={tabNames} tab={tab} selectTab={selectTab} />
            {orderStatus.isConfirmationPopupOpen && <AdminConfirmation close={() => setOrderStatus({ ...orderStatus, isConfirmationPopupOpen: false })} question={orderStatus.confirmQuestion} onSubmit={onSubmit} isLoading={changeAdminOrderStatus.isPending} />}
        </>
    );
}

export default Orders;
