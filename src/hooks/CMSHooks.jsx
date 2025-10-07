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
    queryKey: ["historyData", page, pageSize],
    queryFn: async () => {
      const res = await axiosSecure.get(
        `/dashboard-data/history?page=${page}&per_page=${pageSize}`
      );
      return res.data;
    },
    keepPreviousData: true, // ✅ smooth pagination experience
    staleTime: 5 * 60 * 1000, // ✅ cache for 5 mins
    retry: 1,
  });
};

export const useSingleHistoryDataHook = (id) => {
    const axiosSecure = useAxiosSecure();
    return useQuery({
        queryKey: ['singleHistoryData', id],
        queryFn: async () => {
            const res = await axiosSecure.get(`/loans/${id}`);
            return res?.data?.data;
        }
    })
}


export const useLoadManagementDataHook = () => {
    const axiosSecure = useAxiosSecure();
    return useQuery({
        queryKey: ['loadManagementData'],
        queryFn: async () => {
            const res = await axiosSecure.get('/dashboard-data/loan-management-tool');
            return res?.data?.data;
        }
    })
}

export const useFAQHook = () => {
    const axiosPublic = useAxiosPublic();
    return useQuery({
        queryKey: ['faqData'],
        queryFn: async () => {
            const res = await axiosPublic.get('/cms/home-page/faq-section');
            return res?.data?.data?.contents;
        }
    })
}


export const useProfileHook = () => {
    const axiosSecure = useAxiosSecure();
    return useQuery({
        queryKey: ['profileData'],
        queryFn: async () => {
            const res = await axiosSecure.get('/me');
            return res?.data?.data
        }
    })
}