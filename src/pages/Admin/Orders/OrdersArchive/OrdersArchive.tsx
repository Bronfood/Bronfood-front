import { uniq } from 'lodash';
import { AdminOrder } from '../../../../utils/api/adminService/adminService';
import { AccordionListArchive, AccordionListArchiveEmpty } from './AccordionListArchive/AccordionListArchive';
import { useInfiniteAdminOrders } from '../../../../utils/hooks/useAdminOrders/useAdminOrders';
import Preloader from '../../../../components/Preloader/Preloader';
import AdminPopup from '../../AdminPopup/AdminPopup';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { InfiniteScroll } from '../../../../components/InfiniteScroll/InfiniteScroll';
import ArchiveTitle from './ArchiveTitle/ArchiveTitle';

function OrdersArchive() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { data, isPending, hasNextPage, fetchNextPage, isFetchingNextPage } = useInfiniteAdminOrders('completed', 10);
    const totalCount = data?.pages[0]?.count ?? 0;
    const adminOrders: AdminOrder[] = data?.pages.flatMap((page) => page.data) || [];
    const dates = uniq(
        adminOrders
            .map((order) => order.issuedAt)
            .map((date) => {
                const d = date as Date;
                if (d instanceof Date) {
                    const day = d.getDate() > 9 ? `${d.getDate()}` : `0${d.getDate()}`;
                    const month = d.getMonth() + 1 > 9 ? `${d.getMonth() + 1}` : `0${d.getMonth() + 1}`;
                    const year = `${d.getFullYear()}`;

                    return `${day}.${month}.${year}`;
                } else return d;
            })
    );

    useEffect(() => {
        if (totalCount === 0) return;
        if (dates.length < 5 && hasNextPage && !isFetchingNextPage) {
            fetchNextPage();
        }
    }, [dates.length, hasNextPage, isFetchingNextPage, fetchNextPage, totalCount]);

    return isPending ? (
        <Preloader />
    ) : (
        <>
            <ArchiveTitle title={t('pages.admin.archive')} close={() => navigate('/manager')} />
            <AdminPopup>
                {totalCount > 0 ? (
                    <>
                        <AccordionListArchive dates={dates} content={adminOrders} />
                        <InfiniteScroll hasNextPage={!!hasNextPage} isFetchingNextPage={isFetchingNextPage} fetchNextPage={fetchNextPage} />
                    </>
                ) : (
                    <AccordionListArchiveEmpty />
                )}
            </AdminPopup>
        </>
    );
}

export default OrdersArchive;
