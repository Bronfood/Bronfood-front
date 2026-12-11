import { useQuery } from '@tanstack/react-query';
import { analyticsService, AnalyticsPeriod } from '../../api/analyticsService/analyticsService';

export const useGetAnalytics = (restaurantId: number, date: string, period: AnalyticsPeriod) => {
    return useQuery({
        queryKey: ['analytics', restaurantId, date, period],
        queryFn: () => analyticsService.getAnalytics(restaurantId, date, period),
        enabled: !!restaurantId,
    });
};
