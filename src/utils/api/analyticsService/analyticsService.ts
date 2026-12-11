import { Meal } from '../restaurantsService/restaurantsService';
import { AnalyticsServiceMock } from './analyticsServiceMock';
export type AnalyticsPeriod = 'day' | 'period';
export type AnalyticsSourceType = 'manual' | 'system';
export type AnalyticsFulfillmentType = 'pickup' | 'delivery' | 'dine_in';

export type AnalyticsChartPoint = {
    label: string;
    value: number;
};

export type AnalyticsFulfillment = {
    id: number;
    type: AnalyticsFulfillmentType;
    quantity: number;
    amount: number;
};

export type AnalyticsSource = {
    id: number;
    type: AnalyticsSourceType;
    percent: number;
    amount: number;
    fulfillments: AnalyticsFulfillment[];
};

export type AnalyticsMeal = {
    meal: Meal;
    quantity: number;
    percent: number;
};

export type AnalyticsData = {
    revenue: number;
    revenueChange?: number;
    ordersCount: number;
    ordersChange?: number;
    manualPercent: number;
    platformPercent: number;
    sources: AnalyticsSource[];
    topProducts: AnalyticsMeal[];
};

export interface AnalyticsService {
    getAnalytics: (restaurantId: number, date: string, period: AnalyticsPeriod) => Promise<{ data: AnalyticsData | null }>;
}

export const analyticsService = new AnalyticsServiceMock();
