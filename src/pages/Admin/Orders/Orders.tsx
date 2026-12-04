import { useState } from 'react';
import AdminPopup from '../AdminPopup/AdminPopup';
import OrdersTabs from './OrdersTabs/OrdersTabs';
import OrdersNotAccepted from './OrdersNotAccepted/OrdersNotAccepted';
import OrdersBeingPrepared from './OrdersBeingPrepared/OrdersBeingPrepared';
import { useAdminOrdersMutations, useGetAdminOrders } from '../../../utils/hooks/useAdminOrders/useAdminOrders';
import AdminConfirmation from '../AdminConfirmation/AdminConfirmation';
import { AdminOrdersResponse, AdminOrderStatus } from '../../../utils/api/adminService/adminService';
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

const extractCount = (response: AdminOrdersResponse | undefined): number => {
    return response?.count ?? 0;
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

    const { data: createdData } = useGetAdminOrders('created', 1);
    const { data: paidData } = useGetAdminOrders('paid', 1);
    const { data: acceptedData } = useGetAdminOrders('accepted', 1);
    const { data: readyData } = useGetAdminOrders('ready', 1);
    const { data: scheduledData } = useGetAdminOrders('scheduled', 1);

    const counts: Record<TabNames, number> = {
        new: extractCount(createdData) + extractCount(paidData),
        inProgress: extractCount(acceptedData),
        ready: extractCount(readyData),
        preorder: extractCount(scheduledData),
    };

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
            <OrdersTabs tabNames={tabNames} tab={tab} selectTab={selectTab} counts={counts} />
            {orderStatus.isConfirmationPopupOpen && <AdminConfirmation close={() => setOrderStatus({ ...orderStatus, isConfirmationPopupOpen: false })} question={orderStatus.confirmQuestion} onSubmit={onSubmit} isLoading={changeAdminOrderStatus.isPending} />}
        </>
    );
}

export default Orders;
