import { apiClient } from "../config/apiClient";


export const fetchUsersAPI = (): Promise<any> =>
    apiClient<any>('/user_usase_list/', 'GET').then(response => response.user_usase_lists);

export const fetchUsersUsaseListByIdAPI = (user_id: any,): Promise<any> =>
    apiClient<any>(`/user_usase_list/${user_id}`, 'GET');

export const fetchUsersUsaseListBySubscriptionIdAPI = (subscription_plan_id: any,): Promise<any> =>
    apiClient<any>(`/user_usase_list/subscription/${subscription_plan_id}`, 'GET');

