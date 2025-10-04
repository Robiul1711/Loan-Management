import { useQuery } from "@tanstack/react-query";
import useAxiosPublic from "./useAxiosPublic"
import useAxiosSecure from "./useAxiosSecure";

export const useDashboardHook = () => {
    const axiosSecure = useAxiosSecure();
    return useQuery({
        queryKey: ['dashboardData'],
        queryFn: async () => {
            const res = await axiosSecure.get('/dashboard-data/home');
            return res?.data?.data;
        },
        staleTime: 1000 * 60 * 5,
        retry: 1
    })
}

export const useHistoryDataHook = (page = 1, pageSize = 10) => {
    const axiosSecure = useAxiosSecure();
    return useQuery({
        queryKey: ['historyData', page, pageSize],
        queryFn: async () => {
            const res = await axiosSecure.get(`/dashboard-data/history?page=${page}&per_page=${pageSize}`);
            return res?.data;
        },
        staleTime: 1000 * 60 * 5,
        retry: 1
    })
}