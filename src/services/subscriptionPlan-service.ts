
import { apiClient } from "../config/apiClient";


// export const fetchSubscriptionPlanNameAPI = (): Promise<any> =>
//     apiClient<any>('/subscription_plans/plan-name', 'GET').then(response => response.subscription_plan_names);


export const fetchSubscriptionPlanAPI = (
    page?: number,
    pageSize?: number,
    subscription_plan_name?: any,
    subscription_plan_id?: any,
    is_active?: any,
): Promise<any> => {

    const params = {

        ...(page !== undefined && { page }),
        ...(pageSize !== undefined && { page_size: pageSize }),
        ...(subscription_plan_name && { subscription_plan_name: subscription_plan_name }),
        ...(subscription_plan_id && { subscription_plan_id: subscription_plan_id }),
        ...(typeof is_active === "boolean" && { is_active }),

    };

    const queryString = new URLSearchParams(params as Record<string, string>).toString();

    return apiClient<any>(`/subscription_plans/${queryString ? `?${queryString}` : ''}`, 'GET');
}



export const fetchSubscriptionPlanByIdAPI = (subscription_plan_id: any,): Promise<any> =>
    apiClient<any>(`/subscription_plans/${subscription_plan_id}`, 'GET').then(response => response.subscription_plan);

export const createSubscriptionPlanAPI = (data: any): Promise<any> =>
    apiClient<any>('/subscription_plans/', 'POST', data)

export const updateSubscriptionPlanAPI = (subscription_plan_id: any, data: any,): Promise<any> =>
    apiClient<any>(`/subscription_plans/${subscription_plan_id}/`, 'PUT', data)

export const deleteSubscriptionPlanAPI = (subscription_plan_id: any): Promise<any> =>
    apiClient<any>(`/subscription_plans/${subscription_plan_id}/`, 'DELETE')





