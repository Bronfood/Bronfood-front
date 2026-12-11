import { Dispatch, SetStateAction, useMemo } from 'react';
import AccordionList from '../AccordionList/AccordionList';
import { OrderStatus } from '../Orders';
import { useInfiniteAdminOrders } from '../../../../utils/hooks/useAdminOrders/useAdminOrders';
import Preloader from '../../../../components/Preloader/Preloader';
import { InfiniteScroll } from '../../../../components/InfiniteScroll/InfiniteScroll';

function OrdersPreorder({ setOrderStatus }: { setOrderStatus: Dispatch<SetStateAction<OrderStatus>> }) {
    const { data, isPending, hasNextPage, fetchNextPage, isFetchingNextPage } = useInfiniteAdminOrders('scheduled', 4);
    const adminOrders = useMemo(() => {
        const orders = data?.pages.flatMap((page) => page.data) || [];
        return orders.sort((a, b) => new Date(a.scheduledFor).getTime() - new Date(b.scheduledFor).getTime());
    }, [data]);

    if (isPending) return <Preloader />;

    return (
        <>
            <AccordionList data={adminOrders} isArchive={false} setOrderStatus={setOrderStatus} />
            <InfiniteScroll hasNextPage={!!hasNextPage} isFetchingNextPage={isFetchingNextPage} fetchNextPage={fetchNextPage} />
        </>
    );
}

export default OrdersPreorder;
