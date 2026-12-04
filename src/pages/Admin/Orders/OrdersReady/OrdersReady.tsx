import { Dispatch, SetStateAction } from 'react';
import { AdminOrder } from '../../../../utils/api/adminService/adminService';
import AccordionList from '../AccordionList/AccordionList';
import { OrderStatus } from '../Orders';
import Preloader from '../../../../components/Preloader/Preloader';
import { InfiniteScroll } from '../../../../components/InfiniteScroll/InfiniteScroll';
import { useInfiniteAdminOrders } from '../../../../utils/hooks/useAdminOrders/useAdminOrders';

function OrdersReady({ setOrderStatus }: { setOrderStatus: Dispatch<SetStateAction<OrderStatus>> }) {
    const { data, isPending, hasNextPage, fetchNextPage, isFetchingNextPage } = useInfiniteAdminOrders('ready', 4);
    const adminOrders: AdminOrder[] = data?.pages.flatMap((page) => page.data) || [];

    if (isPending) return <Preloader />;

    return (
        <>
            <AccordionList data={adminOrders} isArchive={false} setOrderStatus={setOrderStatus} />
            <InfiniteScroll hasNextPage={!!hasNextPage} isFetchingNextPage={isFetchingNextPage} fetchNextPage={fetchNextPage} />
        </>
    );
}

export default OrdersReady;
