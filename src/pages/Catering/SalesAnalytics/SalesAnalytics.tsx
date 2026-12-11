import { useTranslation } from 'react-i18next';
import ScrollAwareTitle from '../../../components/ScrollAwareTitle/ScrollAwareTitle';
import SalesAnalyticsLayout from './SalesAnalyticsLayout/SalesAnalyticsLayout';
import { useGetAnalytics } from '../../../utils/hooks/useAnalytics/useAnalytics';
import AnalyticsFilters from './AnalyticsFilters/AnalyticsFilters';
import { useEffect, useState } from 'react';
import { useGetCaterings } from '../../../utils/hooks/useCatering/useCatering';
import { formatDateToString } from '../../../utils/serviceFuncs/formatDateToString';
import StatCards from './StatCards/StatCards';
import SalesSources from './SalesSources/SalesSources';

const SalesAnalytics = () => {
    const { t } = useTranslation();
    const [restaurantId, setRestaurantId] = useState<number>(0);
    const [date, setDate] = useState<Date>(new Date('2026-03-21'));

    const { data: cateringsData, isLoading: cateringsLoading } = useGetCaterings();
    const apiDateString = formatDateToString(date);

    const { data: analyticsResponse, isPending: analyticsLoading } = useGetAnalytics(restaurantId, apiDateString, 'day');

    const analytics = analyticsResponse?.data;
    const restaurants = cateringsData?.data;

    useEffect(() => {
        if (restaurants && restaurants.length > 0 && !restaurantId) {
            setRestaurantId(restaurants[0].id);
        }
    }, [restaurants, restaurantId]);

    const dateLabelString = date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' });

    return (
        <>
            <ScrollAwareTitle title={t('pages.analytics.analyticsSales')} />
            <SalesAnalyticsLayout isPending={cateringsLoading || analyticsLoading} isEmpty={!analytics}>
                <AnalyticsFilters restaurants={restaurants || []} selectedRestaurantId={restaurantId} onRestaurantChange={setRestaurantId} date={date} onDateChange={setDate} dateLabel={dateLabelString} />

                {analytics ? (
                    <>
                        <StatCards
                            stats={[
                                { title: 'Выручка', value: analytics.revenue.toLocaleString('ru-RU'), currency: '₸', change: analytics.revenueChange },
                                { title: 'Заказы', value: analytics.ordersCount, change: analytics.ordersChange },
                            ]}
                        />
                        <SalesSources sources={analytics.sources} manualPercent={analytics.manualPercent} platformPercent={analytics.platformPercent} />
                    </>
                ) : (
                    <div style={{ textAlign: 'center', marginTop: '40px', color: '#999' }}>Нет данных за выбранный период</div>
                )}
            </SalesAnalyticsLayout>
        </>
    );
};

export default SalesAnalytics;
