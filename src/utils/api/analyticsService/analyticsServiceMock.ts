import { AnalyticsPeriod, AnalyticsService, AnalyticsData } from './analyticsService';
import { dayMockData, periodMockData } from './MockAnalyticsService';

export class AnalyticsServiceMock implements AnalyticsService {
    async getAnalytics(restaurantId: number, _date: string, period: AnalyticsPeriod): Promise<{ data: AnalyticsData | null }> {
        await new Promise((resolve) => setTimeout(resolve, 400));

        if (!restaurantId) {
            return { data: null };
        }

        if (period === 'day') {
            return { data: dayMockData };
        }

        return { data: periodMockData };
    }
}
