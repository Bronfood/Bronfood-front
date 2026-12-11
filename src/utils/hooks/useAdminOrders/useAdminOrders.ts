import { useState } from 'react';
import { useQuery, useMutation, useQueryClient, useInfiniteQuery } from '@tanstack/react-query';
import { AdminNewOrderPayload, AdminOrdersResponse, AdminOrderStatus, adminService } from '../../api/adminService/adminService';

export const useGetAdminOrders = (status: AdminOrderStatus, limit: number = 4, offset: number = 0) => {
    return useQuery({
        queryKey: ['adminOrders', status, { limit, offset }],
        queryFn: () => adminService.getAdminOrders(status, limit, offset),
    });
};

export const useInfiniteAdminOrders = (status: AdminOrderStatus, limit: number) => {
    return useInfiniteQuery<AdminOrdersResponse, Error>({
        queryKey: ['adminOrders', status, limit],
        queryFn: ({ pageParam = 0 }) => adminService.getAdminOrders(status, limit, pageParam as number),
        initialPageParam: 0,
        getNextPageParam: (lastPage, allPages) => {
            const loadedCount = allPages.reduce((sum, page) => sum + page.data.length, 0);
            if (loadedCount < lastPage.count) {
                return loadedCount;
            }
            return undefined;
        },
    });
};

export const useAdminOrdersMutations = () => {
    const [errorMessage, setErrorMessage] = useState('');
    const queryClient = useQueryClient();
    const changeAdminOrderStatus = useMutation({
        mutationFn: ({ id, status }: { id: number; status: AdminOrderStatus }) => adminService.changeAdminOrderStatus(id, status),
        onSuccess: () =>
            queryClient.refetchQueries({
                queryKey: ['adminOrders'],
                type: 'active',
            }),
        onError: (error) => {
            setErrorMessage(error.message);
        },
    });

    const changeAdminOrderPaid = useMutation({
        mutationFn: ({ id, isPaid }: { id: number; isPaid: boolean }) => adminService.changeAdminOrderPaid(id, isPaid),
        onSuccess: () =>
            queryClient.refetchQueries({
                queryKey: ['adminOrders'],
                type: 'active',
            }),
        onError: (error) => {
            setErrorMessage(error.message);
        },
    });
    return {
        changeAdminOrderStatus,
        changeAdminOrderPaid,
        errorMessage,
    };
};

export const useCreateAdminOrder = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ payload }: { payload: AdminNewOrderPayload }) => adminService.createAdminOrder(payload),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['adminOrders'] }),
    });
};
