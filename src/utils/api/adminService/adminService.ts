import { MealInBasket } from '../basketService/basketService';
import { Category } from '../categoryService/categoryService';
import { Choice, Meal } from '../restaurantsService/restaurantsService';
import { AdminServiceReal } from './adminServiceReal';

export type ChoiceInAdminOrder = Omit<Choice, 'default' | 'feature_name' | 'chosen'>;
export type MealInAdminOrder = Omit<Meal, 'description' | 'photo' | 'type' | 'hasFeatures' | 'category'>;
export type Fulfillment = 'delivery' | 'pickup' | 'dine_in';
export type CookMethod = 'now' | 'preOrder';
export type PreOrderType = 'inTime' | 'certainTime';
export type DurationUnit = 'min' | 'hour';
export type MealInOrder = Omit<MealInBasket, 'meal' | 'choices'> & {
    meal: MealInAdminOrder;
    choices: ChoiceInAdminOrder[];
};
export type NewOrderTimeData = {
    inTime: string;
    inTimeUnit: DurationUnit;
    certainTime: string;
    deliveryDurationUnit: DurationUnit;
};
export type DeliveryData = {
    /**
     * delivery street
     */
    street: string;
    /**
     * delivery house
     */
    house: string;
    /**
     * delivery apartment
     */
    apartment: string;
    /**
     * delivery note
     */
    note?: string;
};
export type AdminOrderStatus = 'created' | 'paid' | 'accepted' | 'ready' | 'cancel' | 'completed' | 'archive' | 'scheduled' | '';
export type AdminOrder = {
    /**
     * order's id
     */
    id: number;
    /**
     * user's name
     */
    userName: string;
    /**
     * order's code
     */
    orderCode: string;
    /**
     * meals in order
     */
    meals: MealInOrder[];
    /**
     * time order was accepted
     */
    acceptedAt: Date | '';
    /**
     * time order was ready for pick-up
     */
    readyAt: Date | '';
    /**
     * time order was picked up by user
     */
    issuedAt: Date | '';
    /**
     * time order was canceled by admin
     */
    cancelledAt: Date | '';
    /**
     * admin order fulfillment
     */
    fulfillment: Fulfillment;
    /**
     * admin order source
     */
    source: string;
    /**
     * admin order source
     */
    scheduledFor: string;
    /**
     * admin order delivery
     */
    delivery?: DeliveryData;
    /**
     * order's current status
     */
    status: AdminOrderStatus;
    /**
     * time required for order to be ready
     */
    waitingTime: number;
};
export type MealInAdminOrderFromApi = Omit<MealInAdminOrder, 'waitingTime'> & { waiting_time: number };
export type MealInOrderFromApi = Omit<MealInOrder, 'meal'> & {
    meal: MealInAdminOrderFromApi;
};
export type AdminOrderFromApi = Omit<AdminOrder, 'waitingTime' | 'meals' | 'userName' | 'orderCode' | 'scheduledFor' | 'issuedAt'> & { waiting_time: number; user_name: string; order_code: string; meals: MealInOrderFromApi[]; scheduled_for: string; issued_at: string };

export type Schedule = {
    id: number;
    date: string;
    open_time: string | null;
    close_time: string | null;
    source: string;
};

export type AdminNewOrderPayload = {
    /**
     * new order payload client id
     */
    client_id?: number;
    /**
     * new order payload fulfillment
     */
    fulfillment: Fulfillment;
    /**
     * new order payload paided
     */
    is_paid: boolean;
    /**
     * new order payload scheduled for
     */
    scheduled_for?: string;
    /**
     * new order payload delivery duration
     */
    delivery_duration?: string | null;
    /**
     * new order payload delivery data
     */
    delivery?: DeliveryData;
};

export type AdminOrdersResponse = {
    data: AdminOrder[];
    count: number;
};

export type AdminNewOrderClientData = Omit<AdminNewOrderPayload, 'is_paid'> & {
    /**
     * new order client name
     */
    user_name?: string;
    /**
     * new order client phone
     */
    user_phone?: string;
};

export type AdminNewOrder = {
    /**
     * new order id
     */
    id: number;
    /**
     * new order client name
     */
    user_name?: string;
    /**
     * new order client phone
     */
    user_phone?: string;
    /**
     * new order code
     */
    order_code: string;
    /**
     * new order meals
     */
    meals: MealInBasket[];
    /**
     * new order currency
     */
    currency: string;
    /**
     * new order status
     */
    status: string;
    /**
     * new order waiting time
     */
    waiting_time: string;
    /**
     * new order cancellation reason
     */
    cancellation_reason: string | null;
    /**
     * new order accepted at
     */
    accepted_at: string;
    /**
     * new order ready at
     */
    ready_at: string;
    /**
     * new order closed at
     */
    closed_at: string;
    /**
     * new order issued at
     */
    issued_at: string;
    /**
     * new order cancelled at
     */
    cancelled_at: string;
    /**
     * new order paid at
     */
    paid_at: string;
    /**
     * new order scheduled for
     */
    scheduled_for?: string;
    /**
     * new order fulfillment
     */
    fulfillment: Fulfillment;
    /**
     * new order delivery duration
     */
    delivery_duration: string | null;
    /**
     * new order source
     */
    source: string;
    /**
     * new order created by
     */
    created_by: string;
};

export interface AdminService {
    getAdminOrders: (status: AdminOrderStatus, limit?: number, offset?: number) => Promise<AdminOrdersResponse>;
    changeAdminOrderStatus: (id: number, status: AdminOrderStatus) => Promise<void>;
    createAdminOrder: (payload: AdminNewOrderPayload) => Promise<{ data: AdminNewOrder }>;
    changeAdminOrderPaid: (id: number, isPaid: boolean) => Promise<{ data: AdminNewOrder }>;

    getAdminSchedules: (start: Date, end: Date) => Promise<{ data: Schedule[] }>;
    addSchedule: (date: Date | undefined, openTime: string | null, closeTime: string | null) => Promise<{ data: Schedule }>;
    deleteSchedule: (id: number) => Promise<{ data: Schedule }>;

    getAdminCategories: (restaurantId: number) => Promise<{ data: Category[] }>;
}

export const adminService = new AdminServiceReal();
