import { apiClient } from "../config/apiClient";

// export const fetchPaymentHistoryAPI = (): Promise<any> =>
//     apiClients<any>('/paymentHistory/', 'GET').then(response => response.payment_history);

export const fetchPaymentHistoryAPI = (
    page?: number,
    pageSize?: number,
    user_id?: any,
    user_name?: any,
    subscription_plan_id?: any,
    // payment_date?: any,
    start_date?: any,
    end_date?: any,
    payment_status?: any,

): Promise<any> => {

    const params = {
        ...(page !== undefined && { page }),
        ...(pageSize !== undefined && { page_size: pageSize }),
        ...(user_id && { user_id: user_id }),
        ...(user_name && { user_name: user_name }),
        ...(subscription_plan_id && { subscription_plan_id: subscription_plan_id }),
        ...(start_date && { start_date: start_date }),
        ...(end_date && { end_date: end_date }),
        ...(payment_status && { payment_status: payment_status }),

    }

    const queryString = new URLSearchParams(params as Record<string, string>).toString();
    return apiClient<any>(`/paymentHistory/${queryString ? `?${queryString}` : ''}`, 'GET')
}


export const fetchRevenueAPI = (
    month?: any,
): Promise<any> => {

    const params = {
        ...(month && { month: month }),
    };

    const queryString = new URLSearchParams(params as Record<string, string>).toString();
    return apiClient<any>(`/paymentHistory/monthly/revenue${queryString ? `?${queryString}` : ''}`, 'GET');
}




