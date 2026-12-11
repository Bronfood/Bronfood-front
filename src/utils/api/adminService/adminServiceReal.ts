import { formatDateToString } from '../../serviceFuncs/formatDateToString';
import { handleFetch } from '../../serviceFuncs/handleFetch';
import { Category } from '../categoryService/categoryService';
import { AdminNewOrder, AdminNewOrderPayload, AdminOrder, AdminOrderFromApi, AdminOrdersResponse, AdminOrderStatus, AdminService, Schedule } from './adminService';

export class AdminServiceReal implements AdminService {
    async getAdminOrders(status: AdminOrderStatus, limit: number = 4, offset: number = 0): Promise<AdminOrdersResponse> {
        const result = await handleFetch(`api/restaurants/admin/orders/?status=${status}&limit=${limit}&offset=${offset}`);

        type RawAdminOrdersBody = {
            results: AdminOrderFromApi[];
            count: number;
        };
        const raw = result.data as RawAdminOrdersBody;
        const adminOrdersFromApi: AdminOrderFromApi[] = raw.results;
        const totalCount: number = raw.count;
        const returnResult: AdminOrder[] = adminOrdersFromApi.map((item) => {
            const meals = item.meals.map((oldMeal) => {
                const { meal, ...rest } = oldMeal;
                const newMeal = {
                    ...rest,
                    meal: {
                        id: meal.id,
                        name: meal.name,
                        price: meal.price,
                        waitingTime: meal.waiting_time,
                    },
                };
                return newMeal;
            });
            const issuedAt = item.issued_at ? new Date(item.issued_at) : '';
            const result: AdminOrder = {
                ...item,
                userName: item.user_name,
                orderCode: item.order_code,
                waitingTime: item.waiting_time,
                scheduledFor: item.scheduled_for,
                meals,
                issuedAt,
            };
            Reflect.deleteProperty(result, 'user_name');
            Reflect.deleteProperty(result, 'order_code');
            Reflect.deleteProperty(result, 'waiting_time');
            Reflect.deleteProperty(result, 'scheduled_for');
            Reflect.deleteProperty(result, 'issued_at');
            return result;
        });
        return { data: returnResult, count: totalCount };
    }

    async changeAdminOrderStatus(id: number, status: AdminOrderStatus): Promise<void> {
        return handleFetch(`api/restaurants/admin/orders/${id}/${status}/`, { method: 'PATCH' });
    }

    async createAdminOrder(payload: AdminNewOrderPayload): Promise<{ data: AdminNewOrder }> {
        return handleFetch('api/restaurants/admin/orders/', { method: 'POST', data: payload });
    }

    async changeAdminOrderPaid(id: number, isPaid: boolean): Promise<{ data: AdminNewOrder }> {
        return handleFetch(`api/restaurants/admin/orders/${id}/paid/`, {
            method: 'PATCH',
            data: { is_paid: isPaid },
        });
    }

    async getAdminSchedules(start: Date, end: Date): Promise<{ data: Schedule[] }> {
        const startDate = formatDateToString(start);
        const endDate = formatDateToString(end);
        return handleFetch(`api/restaurants/admin/schedules/?start_date=${startDate}&end_date=${endDate}`);
    }

    async addSchedule(date: Date | undefined, openTime: string | null, closeTime: string | null): Promise<{ data: Schedule }> {
        const formattedDate = date && formatDateToString(date);
        return handleFetch('api/restaurants/admin/schedules/', { method: 'POST', data: { day: formattedDate, open_time: openTime, close_time: closeTime } });
    }

    async deleteSchedule(id: number): Promise<{ data: Schedule }> {
        return handleFetch(`api/restaurants/admin/schedules/${id}/`, { method: 'DELETE' });
    }

    async getAdminCategories(restaurantId: number): Promise<{ data: Category[] }> {
        return handleFetch(`api/restaurants/${restaurantId}/admin/categories/`);
    }
}
