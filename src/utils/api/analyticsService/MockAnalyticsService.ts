import { AnalyticsData } from './analyticsService';

export const dayMockData: AnalyticsData = {
    revenue: 128400,
    ordersCount: 86,
    manualPercent: 60,
    platformPercent: 40,
    sources: [
        {
            id: 1,
            type: 'manual',
            percent: 60,
            amount: 77040,
            fulfillments: [
                { id: 1, type: 'pickup', quantity: 20, amount: 30816 },
                { id: 2, type: 'delivery', quantity: 18, amount: 30816 },
                { id: 3, type: 'dine_in', quantity: 12, amount: 15408 },
            ],
        },
        {
            id: 2,
            type: 'system',
            percent: 40,
            amount: 51360,
            fulfillments: [],
        },
    ],
    topProducts: [],
};

export const periodMockData: AnalyticsData = {
    revenue: 128400,
    revenueChange: 15.4,
    ordersCount: 86,
    ordersChange: -5.2,
    manualPercent: 60,
    platformPercent: 40,
    sources: [
        {
            id: 1,
            type: 'manual',
            percent: 60,
            amount: 77040,
            fulfillments: [
                { id: 1, type: 'pickup', quantity: 20, amount: 30816 },
                { id: 2, type: 'delivery', quantity: 18, amount: 30816 },
                { id: 3, type: 'dine_in', quantity: 12, amount: 15408 },
            ],
        },
        {
            id: 2,
            type: 'system',
            percent: 40,
            amount: 51360,
            fulfillments: [],
        },
    ],
    topProducts: [
        {
            meal: {
                id: 1,
                name: 'Донер куриный средний',
                description: 'Описание',
                photo: 'https://placehold.co/48x48/F5F5F5/EE9505?text=Img',
                price: 15000,
                waitingTime: 15,
                hasFeatures: false,
                category: null,
            },
            quantity: 40,
            percent: 11.7,
        },
        {
            meal: {
                id: 2,
                name: 'Пицца Пепперони',
                description: 'Описание',
                photo: 'https://placehold.co/48x48/F5F5F5/EE9505?text=Img',
                price: 12000,
                waitingTime: 20,
                hasFeatures: false,
                category: null,
            },
            quantity: 30,
            percent: 9.3,
        },
        {
            meal: {
                id: 3,
                name: 'Сет роллов Филадельфия',
                description: 'Описание',
                photo: 'https://placehold.co/48x48/F5F5F5/EE9505?text=Img',
                price: 10000,
                waitingTime: 25,
                hasFeatures: false,
                category: null,
            },
            quantity: 25,
            percent: 7.8,
        },
        {
            meal: {
                id: 4,
                name: 'Бургер Чизбургер',
                description: 'Описание',
                photo: 'https://placehold.co/48x48/F5F5F5/EE9505?text=Img',
                price: 8000,
                waitingTime: 10,
                hasFeatures: false,
                category: null,
            },
            quantity: 20,
            percent: 6.2,
        },
        {
            meal: {
                id: 5,
                name: 'Картофель фри',
                description: 'Описание',
                photo: 'https://placehold.co/48x48/F5F5F5/EE9505?text=Img',
                price: 6000,
                waitingTime: 5,
                hasFeatures: false,
                category: null,
            },
            quantity: 15,
            percent: 4.7,
        },
    ],
};
