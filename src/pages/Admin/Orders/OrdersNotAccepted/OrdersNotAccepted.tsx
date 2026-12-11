import { Dispatch, SetStateAction, useMemo } from 'react';
import AccordionList from '../AccordionList/AccordionList';
import { OrderStatus } from '../Orders';
import { useInfiniteAdminOrders } from '../../../../utils/hooks/useAdminOrders/useAdminOrders';
import Preloader from '../../../../components/Preloader/Preloader';
import { InfiniteScroll } from '../../../../components/InfiniteScroll/InfiniteScroll';

function OrdersNotAccepted({ setOrderStatus }: { setOrderStatus: Dispatch<SetStateAction<OrderStatus>> }) {
    const createdQuery = useInfiniteAdminOrders('created', 4);
    const paidQuery = useInfiniteAdminOrders('paid', 4);

    const hasNextPage = !!createdQuery.hasNextPage || !!paidQuery.hasNextPage;
    const isFetchingNextPage = createdQuery.isFetchingNextPage || paidQuery.isFetchingNextPage;

    const fetchNextPage = () => {
        if (createdQuery.hasNextPage) createdQuery.fetchNextPage();
        if (paidQuery.hasNextPage) paidQuery.fetchNextPage();
    };

    const adminOrders = useMemo(() => {
        const createdOrders = createdQuery.data?.pages.flatMap((p) => p.data) || [];
        const paidOrders = paidQuery.data?.pages.flatMap((p) => p.data) || [];

        return [...createdOrders, ...paidOrders].sort((a, b) => b.id - a.id);
    }, [createdQuery.data, paidQuery.data]);

    if (createdQuery.isPending || paidQuery.isPending) return <Preloader />;

    return (
        <>
            <AccordionList data={adminOrders} isArchive={false} setOrderStatus={setOrderStatus} />
            <InfiniteScroll hasNextPage={hasNextPage} isFetchingNextPage={isFetchingNextPage} fetchNextPage={fetchNextPage} />
        </>
    );
}

export default OrdersNotAccepted;
